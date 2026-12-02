import type { Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}
