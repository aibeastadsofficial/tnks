import type { SessionUser, Role, MyBooking, StaffBooking, AdminStats, AdminUserRow } from "@/lib/auth-types";
import { hashPassword, verifyPassword } from "@/lib/session";

export interface DemoAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  phone: string | null;
  passwordHash: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "demo-cust-priya",
    name: "Priya Sharma",
    email: "priya@homecarey.in",
    password: "Customer@123",
    role: "CUSTOMER",
    phone: "+91 98765 43210",
    passwordHash: hashPassword("Customer@123"),
  },
  {
    id: "demo-cust-rahul",
    name: "Rahul Verma",
    email: "rahul@homecarey.in",
    password: "Customer@123",
    role: "CUSTOMER",
    phone: "+91 91234 56780",
    passwordHash: hashPassword("Customer@123"),
  },
  {
    id: "demo-staff-sneha",
    name: "Sneha Kulkarni",
    email: "staff@homecarey.in",
    password: "Staff@123",
    role: "STAFF",
    phone: "+91 98220 12345",
    passwordHash: hashPassword("Staff@123"),
  },
  {
    id: "demo-admin-aarav",
    name: "Aarav Mehta",
    email: "admin@homecarey.in",
    password: "Admin@123",
    role: "ADMIN",
    phone: "+91 98110 54321",
    passwordHash: hashPassword("Admin@123"),
  },
];

export function findDemoAccount(email: string): DemoAccount | null {
  const normalized = email.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((acc) => acc.email.toLowerCase() === normalized) ?? null;
}

export function findDemoAccountById(id: string): DemoAccount | null {
  return DEMO_ACCOUNTS.find((acc) => acc.id === id) ?? null;
}

export function toDemoSessionUser(account: DemoAccount): SessionUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    phone: account.phone,
    role: account.role,
    createdAt: new Date().toISOString(),
  };
}

export const INITIAL_DEMO_BOOKINGS: StaffBooking[] = [
  {
    reference: "HC-DEMO1",
    serviceId: "hvac-climate-architecture",
    serviceName: "HVAC & Climate Architecture",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    timeSlot: "09:30",
    timeSlotLabel: "09:30 AM",
    price: 200,
    status: "confirmed",
    isFirstBooking: true,
    createdAt: new Date().toISOString(),
    customerName: "Rahul Verma",
    email: "rahul@homecarey.in",
    phone: "+91 91234 56780",
    postalCode: "560001",
    address: "Penthouse 4B, Kingfisher Towers, Bengaluru",
  },
  {
    reference: "HC-78921",
    serviceId: "fine-stone-care",
    serviceName: "Millwork & Fine Stone Restoration",
    date: new Date(Date.now() + 172800000).toISOString().split("T")[0],
    timeSlot: "14:00",
    timeSlotLabel: "02:00 PM",
    price: 300,
    status: "in_progress",
    isFirstBooking: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    customerName: "Kabir Singhania",
    email: "kabir.s@singhania.com",
    phone: "+91 98450 11223",
    postalCode: "560025",
    address: "Villa 12, Adarsh Palm Meadows, Bengaluru",
  },
  {
    reference: "HC-44019",
    serviceId: "wellness-air-water",
    serviceName: "White-Glove Estate Sanitization",
    date: new Date().toISOString().split("T")[0],
    timeSlot: "11:00",
    timeSlotLabel: "11:00 AM",
    price: 300,
    status: "confirmed",
    isFirstBooking: false,
    createdAt: new Date().toISOString(),
    customerName: "Ananya Birla",
    email: "ananya@birlaestate.in",
    phone: "+91 99001 88776",
    postalCode: "560034",
    address: "Estate 7, Koramangala 3rd Block, Bengaluru",
  },
];
