
import * as React from "react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import {
  LayoutDashboardIcon,
  UsersIcon,
  GraduationCapIcon,
  SchoolIcon,
  BookOpenIcon,
  CalendarCheckIcon,
  CalendarDaysIcon,
  ClipboardListIcon,
  AwardIcon,
  FolderIcon,
  ChartBarIcon,
  Settings2Icon,
  CircleHelpIcon,
  SearchIcon,
  BellIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  CommandIcon,
} from "lucide-react"

const data = {
  user: {
    name: "CRMS",
    email: "me@crms.com",
    avatar: "/avatars/shadcn.jpg",
  },

  // Main Navigation
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Students",
      url: "students",
      icon: <UsersIcon />,
    },
    {
      title: "Teachers",
      url: "teachers",
      icon: <GraduationCapIcon />,
    },
    {
      title: "Classes",
      url: "classes",
      icon: <SchoolIcon />,
    },
    {
      title: "Subjects",
      url: "subjects",
      icon: <BookOpenIcon />,
    },
    {
      title: "Attendance",
      url: "attendance",
      icon: <CalendarCheckIcon />,
    },
    {
      title: "Timetable",
      url: "timetable",
      icon: <CalendarDaysIcon />,
    },
    {
      title: "Examinations",
      url: "examinations",
      icon: <ClipboardListIcon />,
    },
    {
      title: "Results & Grades",
      url: "results",
      icon: <AwardIcon />,
    },
    {
      title: "Announcements",
      url: "announcements",
      icon: <BellIcon />,
    },
  ],

  // Documents
  documents: [
    {
      name: "Data Library",
      url: "/data-library",
      icon: <DatabaseIcon />,
    },
    {
      name: "Reports",
      url: "/reports",
      icon: <FileChartColumnIcon />,
    },
    {
      name: "Documents",
      url: "/documents",
      icon: <FileIcon />,
    },
  ],

  // Secondary Navigation
  navSecondary: [
    {
      title: "Settings",
      url: "/settings",
      icon: <Settings2Icon />,
    },
    {
      title: "Get Help",
      url: "/help",
      icon: <CircleHelpIcon />,
    },
    {
      title: "Search",
      url: "/search",
      icon: <SearchIcon />,
    },
  ],
}

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="/dashboard" />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">
                CRMS
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />

        <NavDocuments items={data.documents} />

        <NavSecondary
          items={data.navSecondary}
          className="mt-auto"
        />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
