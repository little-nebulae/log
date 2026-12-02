import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}

export interface OperationDetails {
  id: OperationId;
  name: string;
  source: string;
  success: boolean;
  input: JsonValue;
  output: JsonValue;
  perf?: OperationPerformance;
  children?: {
    type: "sequential" | "concurrent";
    list: OperationDetails[];
  };
}
