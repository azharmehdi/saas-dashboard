import type { ActivityItem, Project } from "@/types/project";

export const projects: Project[] = [
  {
    budget: 142000,
    dueDate: "Jun 28, 2026",
    id: "launch-suite",
    name: "Client launch suite",
    owner: "Mina Patel",
    progress: 78,
    status: "On track",
    tags: ["Launch", "Customer"],
    team: ["Mina", "Jon", "Priya", "Sofia"],
    tasks: [
      {
        id: "launch-brief",
        priority: "High",
        status: "review",
        title: "Approve launch brief",
      },
      {
        id: "launch-checklist",
        priority: "Medium",
        status: "in-progress",
        title: "Finalize onboarding checklist",
      },
      {
        id: "launch-analytics",
        priority: "Low",
        status: "done",
        title: "Connect analytics events",
      },
    ],
  },
  {
    budget: 98000,
    dueDate: "Jul 10, 2026",
    id: "mobile-refresh",
    name: "Mobile workflow refresh",
    owner: "Theo Grant",
    progress: 52,
    status: "At risk",
    tags: ["Product", "Mobile"],
    team: ["Theo", "Riley", "Iman"],
    tasks: [
      {
        id: "mobile-prototype",
        priority: "High",
        status: "in-progress",
        title: "Review prototype flows",
      },
      {
        id: "mobile-research",
        priority: "Medium",
        status: "todo",
        title: "Summarize research notes",
      },
      {
        id: "mobile-copy",
        priority: "Low",
        status: "done",
        title: "Refresh empty-state copy",
      },
    ],
  },
  {
    budget: 76000,
    dueDate: "Jul 18, 2026",
    id: "finance-controls",
    name: "Finance controls audit",
    owner: "Avery Stone",
    progress: 34,
    status: "Blocked",
    tags: ["Finance", "Compliance"],
    team: ["Avery", "Nora"],
    tasks: [
      {
        id: "finance-vendors",
        priority: "High",
        status: "todo",
        title: "Collect vendor evidence",
      },
      {
        id: "finance-model",
        priority: "Medium",
        status: "review",
        title: "Validate forecast model",
      },
      {
        id: "finance-policy",
        priority: "Medium",
        status: "in-progress",
        title: "Update approval policy",
      },
    ],
  },
  {
    budget: 118000,
    dueDate: "Aug 2, 2026",
    id: "insights-hub",
    name: "Insights hub migration",
    owner: "Jon Bell",
    progress: 66,
    status: "On track",
    tags: ["Data", "Platform"],
    team: ["Jon", "Mina", "Riley"],
    tasks: [
      {
        id: "insights-schema",
        priority: "High",
        status: "done",
        title: "Map reporting schema",
      },
      {
        id: "insights-dashboard",
        priority: "Medium",
        status: "in-progress",
        title: "Build executive dashboard",
      },
      {
        id: "insights-permissions",
        priority: "Medium",
        status: "todo",
        title: "Audit permission groups",
      },
    ],
  },
];

export const activityItems: ActivityItem[] = [
  {
    id: "activity-1",
    project: "Client launch suite",
    time: "12 min ago",
    title: "Launch brief moved to review",
  },
  {
    id: "activity-2",
    project: "Mobile workflow refresh",
    time: "28 min ago",
    title: "Prototype owner updated",
  },
  {
    id: "activity-3",
    project: "Finance controls audit",
    time: "1 hr ago",
    title: "Vendor evidence request opened",
  },
  {
    id: "activity-4",
    project: "Insights hub migration",
    time: "2 hrs ago",
    title: "Reporting schema completed",
  },
];
