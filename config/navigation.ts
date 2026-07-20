import {
  LayoutDashboard,
  MessageSquare,
  Database,
  Bot,
  BarChart3,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Conversation",
    href: "/conversation",
    icon: MessageSquare,
  },
  {
    title: "Knowledge",
    href: "/knowledge",
    icon: Database,
  },
  {
    title: "AI Agent",
    href: "/agent",
    icon: Bot,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];