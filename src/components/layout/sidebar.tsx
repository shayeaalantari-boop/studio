'use client';
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Users, SlidersHorizontal, FileText, CircleDollarSign, BarChart, Settings, LogOut, Briefcase } from "lucide-react";

const menuItems = [
  { href: "/dashboard", label: "الرئيسية", icon: LayoutDashboard },
  { href: "/subscribers", label: "المشتركون", icon: Users },
  { href: "/meters", label: "العدادات", icon: SlidersHorizontal },
  { href: "/readings", label: "القراءات", icon: SlidersHorizontal },
  { href: "/invoices", label: "الفواتير", icon: FileText },
  { href: "/payments", label: "السداد", icon: CircleDollarSign },
  { href: "/reports", label: "التقارير", icon: BarChart },
  { href: "/employees", label: "الموظفون", icon: Briefcase },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar side="right" className="border-l">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-3 p-2">
            <Image src="https://picsum.photos/seed/logo/40/40" data-ai-hint="water drop" width={32} height={32} alt="Project Logo" className="rounded-md" />
            <h1 className="text-xl font-bold font-headline text-primary">نظام عقار للمياه</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                    <SidebarMenuButton
                        isActive={pathname.startsWith(item.href)}
                        tooltip={item.label}
                    >
                        <item.icon />
                        <span>{item.label}</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
         <SidebarMenu>
            <SidebarMenuItem>
                <Link href="/settings">
                    <SidebarMenuButton isActive={pathname.startsWith('/settings')}>
                        <Settings />
                        <span>الإعدادات</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton>
                    <LogOut />
                    <span>تسجيل الخروج</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
