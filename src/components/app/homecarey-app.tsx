"use client";

/**
 * HomeCarey — the single-page application shell.
 *
 * Everything lives on `/`: the marketing site, the auth portal and the three
 * role dashboards are VIEWS swapped client-side inside <AppProvider>.
 * Navigating between them never reloads the page — only the view you enter
 * refreshes its own data. The construction preloader plays once per day
 * (server reads the `hc_booted` cookie and passes `skipPreloader`).
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HardHat } from "lucide-react";

import {
  AppProvider,
  dashboardViewFor,
  useApp,
  type AppView,
} from "@/components/app/app-context";
import { CursorFX } from "@/components/app/cursor-fx";
import { AuthView } from "@/components/auth/auth-view";
import { CustomerDashboard } from "@/components/customer/customer-dashboard";
import { StaffDashboard } from "@/components/staff/staff-dashboard";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { Preloader } from "@/components/homecarey/preloader";
import { Navbar } from "@/components/homecarey/navbar";
import { Hero } from "@/components/homecarey/hero";
import { ServicesSection } from "@/components/homecarey/services-section";
import { HowItWorks } from "@/components/homecarey/how-it-works";
import { BookingSection } from "@/components/homecarey/booking-section";
import { TrustSection } from "@/components/homecarey/trust-section";
import { ConciergeSection } from "@/components/homecarey/concierge-section";
import { SiteFooter } from "@/components/homecarey/site-footer";
import { BookingDialog } from "@/components/homecarey/booking-dialog";
import type { ServiceRecord } from "@/lib/services-data";

export function HomeCareyApp({
  services,
  skipPreloader,
}: {
  services: ServiceRecord[];
  skipPreloader: boolean;
}) {
  const [introActive, setIntroActive] = useState(!skipPreloader);

  return (
    <AppProvider>
      <CursorFX />
      <Preloader
        skip={skipPreloader}
        onFinish={() => setIntroActive(false)}
      />
      <ViewRouter services={services} introActive={introActive} />
    </AppProvider>
  );
}

/** Dashboard views require the matching signed-in role; auth bounces to it. */
function useViewGuard() {
  const { view, user, userLoading, navigate } = useApp();

  useEffect(() => {
    if (userLoading) return;
    if (view === "auth" && user) {
      navigate(dashboardViewFor(user.role));
      return;
    }
    if (view === "customer" || view === "staff" || view === "admin") {
      if (!user) {
        navigate("auth");
      } else if (dashboardViewFor(user.role) !== view) {
        navigate(dashboardViewFor(user.role));
      }
    }
  }, [view, user, userLoading, navigate]);
}

function ViewRouter({
  services,
  introActive,
}: {
  services: ServiceRecord[];
  introActive: boolean;
}) {
  const { view, userLoading } = useApp();
  useViewGuard();

  /* While the session hydrates, hold non-site views on a soft clay boot
   * screen instead of flashing the sign-in form at an already-signed-in user. */
  if (userLoading && view !== "site") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-clay text-ink">
        <span className="glass-panel grid size-16 place-items-center rounded-3xl">
          <HardHat className="size-7 animate-bounce text-brand" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-off-blue">Opening your portal…</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={view}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <CurrentView view={view} services={services} introActive={introActive} />
      </motion.div>
    </AnimatePresence>
  );
}

function CurrentView({
  view,
  services,
  introActive,
}: {
  view: AppView;
  services: ServiceRecord[];
  introActive: boolean;
}) {
  switch (view) {
    case "auth":
      return <AuthView />;
    case "customer":
      return <CustomerDashboard services={services} />;
    case "staff":
      return <StaffDashboard />;
    case "admin":
      return <AdminDashboard />;
    case "site":
    default:
      return <SiteView services={services} introActive={introActive} />;
  }
}

/** The marketing site — exactly the landing page composition. */
function SiteView({
  services,
  introActive,
}: {
  services: ServiceRecord[];
  introActive: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#E6EEF8] text-[#5A6B82]">
      {!introActive && <Navbar />}
      <main className="flex-1">
        <Hero services={services} />
        <ServicesSection services={services} />
        <HowItWorks />
        <BookingSection services={services} />
        <TrustSection />
        <ConciergeSection />
      </main>
      <SiteFooter />
      <BookingDialog services={services} />
    </div>
  );
}
