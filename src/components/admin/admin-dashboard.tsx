"use client";

/**
 * HomeCarey — Admin Command Center (Task T7).
 *
 * Revenue · bookings · users: animated stat cards, the full operations
 * ledger (status editable per row), the user directory, and the whole-
 * project download card. Live: any booking made on any device refetches
 * stats + bookings and toasts the reference.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck2,
  CalendarClock,
  CalendarRange,
  Download,
  IndianRupee,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { useApp } from "@/components/app/app-context";
import { DashboardShell } from "@/components/app/dashboard-shell";
import { CountUp } from "@/components/admin/count-up";
import {
  ErrorCard,
  LiveChip,
  NewBadge,
  RefreshButton,
  formatDateKey,
  formatStamp,
  sortBookingsNewest,
  telHref,
} from "@/components/staff/booking-ui";
import { useStaffBookings } from "@/components/staff/use-staff-bookings";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import {
  BOOKING_STATUS_LABEL,
  type AdminStats,
  type AdminUserRow,
  type BookingStatus,
  type Role,
  type StaffBooking,
} from "@/lib/auth-types";
import { fetchAdminStats } from "@/lib/client-api";
import { formatInr } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import {
  NeumorphicMetricBar,
  NeumorphicProgressRing,
} from "@/components/ui/neumorphic-ring";

const STATUSES: BookingStatus[] = [
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
];

const ROLE_CHIP: Record<Role, string> = {
  CUSTOMER: "bg-[#E6EEF8] text-[#F5A623]",
  STAFF: "bg-[#E6EEF8] text-[#00A8E8]",
  ADMIN: "bg-[#E6EEF8] text-[#8E44AD]",
};

/* ═══════════════════════════════════════════════════════════════ */

export function AdminDashboard() {
  const { user, reservedPulse } = useApp();
  const { toast } = useToast();
  const reduce = useReducedMotion();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUserRow[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    bookings,
    loading: bookingsLoading,
    error: bookingsError,
    pendingRef,
    flashRef,
    reload: reloadBookings,
    refresh: refreshBookings,
    patchStatus,
    flash,
  } = useStaffBookings({ immediate: false });

  /* Combined load: admin stats + the bookings ledger in parallel.
   * try/finally guarantees the loading flags always clear.                */
  const load = useCallback(
    async (manual: boolean) => {
      try {
        if (manual) setRefreshing(true);
        const [statsResult] = await Promise.all([
          fetchAdminStats(),
          manual ? refreshBookings() : reloadBookings(),
        ]);
        if (statsResult.ok) {
          setStats(statsResult.data.stats ?? null);
          setUsers(statsResult.data.users ?? []);
          setError(null);
        } else {
          setError(statsResult.data.error ?? "Could not load admin statistics.");
        }
      } finally {
        if (manual) setRefreshing(false);
        else setLoading(false);
      }
    },
    [refreshBookings, reloadBookings],
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  /* Live socket pulse: refetch stats + bookings, toast the reference. */
  useEffect(() => {
    if (reservedPulse.n === 0) return;
    const event = reservedPulse.event;
    if (event) {
      toast({
        title: `New booking — ${event.reference}`,
        description: `${formatInr(event.price)} · ${event.serviceName} · ${event.timeSlotLabel}`,
      });
      flash(event.reference);
    }
    void load(false);
  }, [reservedPulse, load, toast, flash]);

  const sortedBookings = useMemo(
    () => (bookings ? sortBookingsNewest(bookings) : []),
    [bookings],
  );
  const bootLoading = loading || bookingsLoading;
  const viewError = error ?? bookingsError ?? null;

  /** Patch a status, then silently resync so revenue stats stay true. */
  const handlePatch = useCallback(
    async (booking: StaffBooking, status: BookingStatus) => {
      await patchStatus(booking, status);
      void load(false);
    },
    [patchStatus, load],
  );

  if (!user) return null;

  return (
    <DashboardShell
      user={user}
      title="Admin Command Center"
      subtitle="Revenue · bookings · users"
    >
      {/* ── Toolbar ── */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <LiveChip label="Live sync" />
          {!bootLoading && stats ? (
            <p
              className="text-xs font-semibold text-off-blue"
              aria-live="polite"
            >
              {stats.totalBookings} bookings · {formatInr(stats.revenueInr)}{" "}
              revenue
            </p>
          ) : null}
        </div>
        <RefreshButton
          spinning={refreshing}
          onClick={() => void load(true)}
          label="Refresh the admin command center"
        />
      </div>

      {viewError && !bootLoading && !stats && !bookings ? (
        <ErrorCard
          title="Couldn't load the command center"
          message={viewError}
          onRetry={() => void load(true)}
        />
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {/* ── Stat cards ── */}
          {bootLoading ? (
            <StatsSkeleton />
          ) : stats ? (
            <>
              <StatsGrid stats={stats} reduce={reduce === true} />
              {bookings ? <OperationsTelemetry bookings={sortedBookings} /> : null}
            </>
          ) : (
            <ErrorCard
              title="Statistics unavailable"
              message={viewError ?? "Could not load admin statistics."}
              onRetry={() => void load(true)}
            />
          )}

          {/* ── Bookings ledger ── */}
          {bootLoading ? (
            <TableSkeleton rows={5} />
          ) : bookings ? (
            <BookingsTable
              bookings={sortedBookings}
              pendingRef={pendingRef}
              flashRef={flashRef}
              onPatch={(booking, status) => void handlePatch(booking, status)}
            />
          ) : (
            <ErrorCard
              title="Bookings unavailable"
              message={viewError ?? "Could not load the bookings ledger."}
              onRetry={() => void load(true)}
            />
          )}

          {/* ── Users directory ── */}
          {bootLoading || !users ? (
            <TableSkeleton rows={3} />
          ) : (
            <UsersTable users={users} />
          )}
        </div>
      )}
    </DashboardShell>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Stat cards — animated count-ups on puffy clay tiles               */
/* ════════════════════════════════════════════════════════════════ */

interface StatCardDef {
  label: string;
  icon: LucideIcon;
  tile: string;
  value: number;
  money?: boolean;
  sub?: string;
}

function StatsGrid({ stats, reduce }: { stats: AdminStats; reduce: boolean }) {
  const cards: StatCardDef[] = [
    {
      label: "Total bookings",
      icon: CalendarRange,
      tile: "neu-pressed bg-[#E6EEF8] text-[#4A6CF7]",
      value: stats.totalBookings,
    },
    {
      label: "Revenue",
      icon: IndianRupee,
      tile: "neu-pressed bg-[#E6EEF8] text-[#F5A623]",
      value: stats.revenueInr,
      money: true,
    },
    {
      label: "Customers",
      icon: Users,
      tile: "neu-pressed bg-[#E6EEF8] text-[#00A8E8]",
      value: stats.customers,
    },
    {
      label: "Today's jobs",
      icon: CalendarCheck2,
      tile: "neu-pressed bg-[#E6EEF8] text-[#8E44AD]",
      value: stats.todayBookings,
    },
    {
      label: "First-visit bookings",
      icon: Sparkles,
      tile: "neu-pressed bg-[#E6EEF8] text-[#E84393]",
      value: stats.firstVisitBookings,
      sub: "₹200 flat",
    },
    {
      label: "Upcoming",
      icon: CalendarClock,
      tile: "neu-pressed bg-[#E6EEF8] text-[#4A6CF7]",
      value: stats.upcomingBookings,
    },
  ];

  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
    >
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { delay: index * 0.06, duration: 0.45, ease: "easeOut" }
          }
          className="dash-stat p-4 sm:p-5"
        >
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-2xl shadow-soft",
              card.tile,
            )}
          >
            <card.icon className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
            <CountUp value={card.value} format={card.money ? formatInr : undefined} />
          </p>
          <p className="mt-0.5 text-xs font-bold text-off-blue">{card.label}</p>
          {card.sub ? (
            <p className="mt-0.5 text-[10px] font-semibold text-off-blue/80">
              {card.sub}
            </p>
          ) : null}
        </motion.div>
      ))}
    </section>
  );
}

function StatsSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="dash-stat p-4 sm:p-5">
          <Skeleton className="size-11 rounded-2xl" />
          <Skeleton className="mt-3 h-8 w-20 rounded-xl" />
          <Skeleton className="mt-2.5 h-3 w-24 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Bookings ledger — shadcn Table with per-row status Select         */
/* ════════════════════════════════════════════════════════════════ */

function BookingsTable({
  bookings,
  pendingRef,
  flashRef,
  onPatch,
}: {
  bookings: StaffBooking[];
  pendingRef: string | null;
  flashRef: string | null;
  onPatch: (booking: StaffBooking, status: BookingStatus) => void;
}) {
  return (
    <section
      aria-labelledby="admin-bookings-heading"
      className="clay-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-5 sm:px-6">
        <div>
          <p className="kicker text-off-blue">Operations ledger</p>
          <h2
            id="admin-bookings-heading"
            className="mt-1 font-display text-lg font-bold text-ink sm:text-xl"
          >
            All bookings
          </h2>
        </div>
        <span className="role-chip bg-[#E6EEF8] px-3 py-1.5 text-[11px] text-[#4A6CF7]">
          {bookings.length} total
        </span>
      </div>

      <div
        className="scrollbar-slim max-h-[560px] overflow-y-auto overflow-x-hidden"
        data-scrollable
      >
        <Table className="min-w-[880px]">
          <TableHeader>
            <TableRow className="border-line bg-panel-2/70 hover:bg-panel-2/70">
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Reference
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Service
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Customer
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Date
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Window
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Price
              </TableHead>
              <TableHead
                scope="col"
                className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
              >
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length === 0 ? (
              <TableRow className="border-line hover:bg-transparent">
                <TableCell
                  colSpan={7}
                  className="px-6 py-12 text-center text-sm text-off-blue"
                >
                  No bookings yet — the ledger is pristine.
                </TableCell>
              </TableRow>
            ) : (
              bookings.map((booking) => (
                <TableRow
                  key={booking.reference}
                  className="border-line hover:bg-panel-2/50"
                >
                  <TableCell className="px-4 py-3">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-2">
                        <span className="font-mono-hc text-xs font-semibold tracking-wide text-ink">
                          {booking.reference}
                        </span>
                        {flashRef === booking.reference ? <NewBadge /> : null}
                      </span>
                      {booking.isFirstBooking ? (
                        <span className="inr-tag inline-flex w-fit items-center gap-1 px-2 py-0.5 text-[10px] font-bold">
                          <Sparkles className="size-3" aria-hidden="true" />
                          First visit
                        </span>
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <span
                      className="block max-w-[210px] truncate text-sm font-semibold text-ink"
                      title={booking.serviceName}
                    >
                      {booking.serviceName}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <p className="text-sm font-semibold text-ink">
                      {booking.customerName}
                    </p>
                    <a
                      href={`mailto:${booking.email}`}
                      className="block max-w-[200px] truncate text-xs text-off-blue hover:text-brand hover:underline"
                    >
                      {booking.email}
                    </a>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm text-off-blue">
                    {formatDateKey(booking.date)}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm font-semibold text-ink">
                    {booking.timeSlotLabel}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <span className="inr-tag inline-flex px-2.5 py-1 font-mono-hc text-xs font-semibold text-ink">
                      {formatInr(booking.price)}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Select
                      value={booking.status}
                      onValueChange={(value) =>
                        onPatch(booking, value as BookingStatus)
                      }
                      disabled={pendingRef === booking.reference}
                    >
                      <SelectTrigger
                        aria-label={`Status for booking ${booking.reference}`}
                        className="h-11! w-[150px] text-xs font-bold text-ink"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUSES.map((status) => (
                          <SelectItem
                            key={status}
                            value={status}
                            className="rounded-xl py-2.5 text-sm font-semibold"
                          >
                            {BOOKING_STATUS_LABEL[status]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Users directory                                                   */
/* ════════════════════════════════════════════════════════════════ */

function UsersTable({ users }: { users: AdminUserRow[] }) {
  const customers = users.filter((u) => u.role === "CUSTOMER").length;
  return (
    <section
      aria-labelledby="admin-users-heading"
      className="clay-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-5 sm:px-6">
        <div>
          <p className="kicker text-off-blue">Directory</p>
          <h2
            id="admin-users-heading"
            className="mt-1 font-display text-lg font-bold text-ink sm:text-xl"
          >
            Registered users
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="role-chip bg-[#E6EEF8] px-3 py-1.5 text-[11px] text-[#F5A623]">
            {customers} customers
          </span>
          <span className="role-chip bg-[#E6EEF8] px-3 py-1.5 text-[11px] text-[#00A8E8]">
            {users.length} accounts
          </span>
        </div>
      </div>

      <div
        className="scrollbar-slim max-h-[420px] overflow-y-auto overflow-x-hidden"
        data-scrollable
      >
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow className="border-line bg-panel-2/70 hover:bg-panel-2/70">
              {["Name", "Email", "Phone", "Role", "Joined", "Bookings"].map(
                (heading) => (
                  <TableHead
                    key={heading}
                    scope="col"
                    className="px-4 py-3 text-[11px] font-bold tracking-wider text-off-blue uppercase"
                  >
                    {heading}
                  </TableHead>
                ),
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow className="border-line hover:bg-transparent">
                <TableCell
                  colSpan={6}
                  className="px-6 py-12 text-center text-sm text-off-blue"
                >
                  No registered users yet.
                </TableCell>
              </TableRow>
            ) : (
              users.map((row) => (
              <TableRow
                key={row.id}
                className="border-line bg-panel/50 hover:bg-panel/80"
              >
                <TableCell className="px-4 py-3 text-sm font-semibold text-ink">
                  {row.name}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <a
                    href={`mailto:${row.email}`}
                    className="block max-w-[220px] truncate text-sm text-off-blue hover:text-brand hover:underline"
                  >
                    {row.email}
                  </a>
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-off-blue">
                  {row.phone ? (
                    <a
                      href={telHref(row.phone)}
                      className="font-semibold hover:text-brand hover:underline"
                    >
                      {row.phone}
                    </a>
                  ) : (
                    <span aria-label="No phone on file">—</span>
                  )}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span
                    className={cn(
                      "role-chip inline-flex px-3 py-1.5 text-[11px]",
                      ROLE_CHIP[row.role],
                    )}
                  >
                    {row.role}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-off-blue">
                  {formatStamp(row.createdAt)}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                    {row.bookingsCount > 0 ? (
                      <CalendarCheck2
                        className="size-4 text-brand"
                        aria-hidden="true"
                      />
                    ) : null}
                    {row.bookingsCount}
                  </span>
                </TableCell>
              </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Whole-project download card                                       */
/* ════════════════════════════════════════════════════════════════ */

function DownloadCard() {
  return (
    <section
      aria-labelledby="admin-download-heading"
      className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
    >
      <div
        className="aurora-lavender pointer-events-none absolute -top-24 -right-20 size-64 rounded-full"
        aria-hidden="true"
      />
      <div
        className="aurora-peach pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="neu-pressed flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#E6EEF8] text-[#4A6CF7]">
            <Download className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="admin-download-heading"
              className="font-display text-lg font-bold text-ink sm:text-xl"
            >
              Download the whole HomeCarey project
            </h2>
            <p className="mt-1 max-w-md text-sm text-off-blue">
              Source code, mini-services, database schema, install guide
              (.zip)
            </p>
          </div>
        </div>
        <a
          href="/downloads/homecarey-project.zip"
          download
          aria-label="Download the HomeCarey project as a zip archive"
          className="btn-bp-solid inline-flex h-12 shrink-0 items-center gap-2.5 px-7 text-sm font-bold"
        >
          <Download className="size-4" aria-hidden="true" />
          Download .zip
        </a>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Loading skeletons for the tables                                  */
/* ════════════════════════════════════════════════════════════════ */

function TableSkeleton({ rows }: { rows: number }) {
  return (
    <div className="clay-card overflow-hidden" aria-hidden="true">
      <div className="space-y-3 border-b border-line px-5 py-5 sm:px-6">
        <Skeleton className="h-3 w-24 rounded-full" />
        <Skeleton className="h-5 w-36 rounded-full" />
      </div>
      <div className="space-y-4 p-5 sm:p-6">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton className="h-4 w-24 shrink-0 rounded-full" />
            <Skeleton className="h-4 flex-1 rounded-full" />
            <Skeleton className="h-4 w-20 shrink-0 rounded-full" />
            <Skeleton className="h-9 w-28 shrink-0 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

function OperationsTelemetry({ bookings }: { bookings: StaffBooking[] }) {
  const total = Math.max(1, bookings.length);
  const completed = bookings.filter((b) => b.status === "completed").length;
  const confirmed = bookings.filter((b) => b.status === "confirmed").length;
  const inProgress = bookings.filter((b) => b.status === "in_progress").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;
  const fulfillmentPct = Math.round((completed / total) * 100);

  return (
    <section
      aria-label="Operations progress telemetry"
      className="clay-card flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex items-center gap-4 sm:min-w-[240px]">
        <NeumorphicProgressRing
          value={fulfillmentPct}
          size={104}
          strokeWidth={9}
          label={`${fulfillmentPct}%`}
          sublabel="Fulfilled"
        />
        <div>
          <p className="kicker">Dispatch telemetry</p>
          <h2 className="mt-1 font-display text-lg font-bold text-[#5A6B82]">
            Service Completion
          </h2>
          <p className="mt-0.5 text-xs text-[#8FA0B5]">
            {completed} of {bookings.length} jobs completed
          </p>
        </div>
      </div>

      <div className="grid flex-1 gap-4 sm:grid-cols-3">
        <NeumorphicMetricBar
          label="Confirmed Queue"
          valueLabel={`${confirmed} (${Math.round((confirmed / total) * 100)}%)`}
          percent={(confirmed / total) * 100}
          tone="relax"
        />
        <NeumorphicMetricBar
          label="Active Field Work"
          valueLabel={`${inProgress} (${Math.round((inProgress / total) * 100)}%)`}
          percent={(inProgress / total) * 100}
          tone="strength"
        />
        <NeumorphicMetricBar
          label="Cancelled Slots"
          valueLabel={`${cancelled} (${Math.round((cancelled / total) * 100)}%)`}
          percent={(cancelled / total) * 100}
          tone="stretch"
        />
      </div>
    </section>
  );
}
