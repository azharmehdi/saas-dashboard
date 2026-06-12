"use client";

import { useMemo } from "react";
import { getProjectMetrics } from "@/lib/metrics";
import type { Project } from "@/types/project";

export function useProjectMetrics(projects: Project[]) {
  return useMemo(() => getProjectMetrics(projects), [projects]);
}
