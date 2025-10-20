"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BrainCircuit,
  Pill,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  {
    href: "/",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/symptom-analyzer",
    icon: BrainCircuit,
    label: "Symptom Analyzer",
  },
  {
    href: "/medicine-reminder",
    icon: Pill,
    label: "Medicine Reminder",
  },
  {
    href: "/health-tracker",
    icon: HeartPulse,
    label: "Health Tracker",
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-primary h-8 w-8" />
          <h2 className="text-xl font-bold font-headline text-primary-foreground group-data-[collapsible=icon]:hidden">
            G-One
          </h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
