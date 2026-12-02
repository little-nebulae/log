import type { Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export type OperationPerformance = {
  start: number;
  end: number;
  duration: number;
};
