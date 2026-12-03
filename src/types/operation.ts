import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}

export type OperationStatus = "succeeded" | "failed";

export interface OperationDetails<
  TStatus extends OperationStatus = OperationStatus,
> {
  id: OperationId;
  name: string;
  source: string;
  status: TStatus;
  input: JsonValue;
  output: JsonValue;
  perf?: OperationPerformance;
  children?: {
    type: "sequential" | "concurrent";
    list: OperationDetails[];
  };
}
