import {
  Bot,
  Database,
  MessageSquare,
  DollarSign,
} from "lucide-react";

export const kpiData = [
  {
    title: "AI Requests",
    value: "12,560",
    trend: "+12.6%",
    trendType: "up",
    icon: Bot,
  },
  {
    title: "Knowledge Docs",
    value: "2,480",
    trend: "+86",
    trendType: "up",
    icon: Database,
  },
  {
    title: "Conversations",
    value: "3,126",
    trend: "+8.3%",
    trendType: "up",
    icon: MessageSquare,
  },
  {
    title: "Monthly Cost",
    value: "$326",
    trend: "-4.1%",
    trendType: "down",
    icon: DollarSign,
  },
];