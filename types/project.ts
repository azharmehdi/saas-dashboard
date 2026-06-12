export type ProjectStatus = "On track" | "At risk" | "Blocked";

export type TaskStatus = "todo" | "in-progress" | "review" | "done";

export type TaskPriority = "Low" | "Medium" | "High";

export type Task = {
  id: string;
  priority: TaskPriority;
  status: TaskStatus;
  title: string;
};

export type Project = {
  budget: number;
  dueDate: string;
  id: string;
  name: string;
  owner: string;
  progress: number;
  status: ProjectStatus;
  tags: string[];
  tasks: Task[];
  team: string[];
};

export type ActivityItem = {
  id: string;
  project: string;
  time: string;
  title: string;
};
