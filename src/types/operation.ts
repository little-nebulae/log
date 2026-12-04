import type { ExtractFrom } from "@little-nebulae/utility-types";
import type { Except, Tagged } from "type-fest";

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
  input: unknown;
  output: unknown;
  status: TStatus;
  perf?: OperationPerformance;
  children?:
    | { type: "single"; details: OperationDetails }
    | {
        type: "sequential" | "concurrent";
        details: OperationDetails[];
      };
}

export type UnshareableOperationDetails = ExtractFrom<
  keyof OperationDetails,
  "output" | "status" | "perf" | "children"
>;

export type ShareableOperationDetails = Partial<
  Except<OperationDetails, UnshareableOperationDetails>
>;
