/* Shapes for the 52 week plan. Edited live from /admin, stored in Upstash Redis. */

export type TaskStatus = "todo" | "doing" | "done";

export interface PlanTask {
  id: string;
  text: string;
  status: TaskStatus;
  proof?: string;
}

export interface PlanWeek {
  week: number;
  start: string; // YYYY-MM-DD
  phase: string;
  theme: string;
  tasks: PlanTask[];
  notes?: string;
}

export interface Plan {
  title: string;
  intro: string;
  updatedAt: string;
  weeks: PlanWeek[];
}

export const STATUSES: TaskStatus[] = ["todo", "doing", "done"];
export const STATUS_LABEL: Record<TaskStatus, string> = { todo: "Not started", doing: "In progress", done: "Done" };
