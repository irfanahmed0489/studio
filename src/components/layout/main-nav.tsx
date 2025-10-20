"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BrainCircuit,
  Pill,
  HeartPulse,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { Button } from "../ui/button";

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
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="rounded-lg bg-secondary p-4 text-center text-sm">
          <h3 className="font-semibold">Upgrade to Pro</h3>
          <p className="mb-3 mt-1 text-xs text-muted-foreground">
            Get unlimited analyses and priority support.
          </p>
          <Button size="sm" className="w-full">Upgrade</Button>
        </div>
      </SidebarFooter>
    </>
  );
}
