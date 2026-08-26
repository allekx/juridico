"use client";



import { NavProgressProvider } from "@/components/shared/navigation/nav-progress";

import { AppSidebar } from "@/components/layout/dashboard/app-sidebar";

import type { AuthUser } from "@/types/auth";



interface DashboardShellProps {

  user: AuthUser;

  header: React.ReactNode;

  children: React.ReactNode;

}



export function DashboardShell({ user, header, children }: DashboardShellProps) {

  return (

    <NavProgressProvider>

      <div className="flex min-h-screen bg-muted/20">

        <AppSidebar user={user} />



        <div className="flex min-w-0 flex-1 flex-col">

          {header}

          <main className="flex-1 p-4 lg:p-8">{children}</main>

        </div>

      </div>

    </NavProgressProvider>

  );

}


