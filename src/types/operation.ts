import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}

export interface Operation<
  TName extends string,
  TSuccess extends boolean,
  TInput extends JsonValue,
  TOutput extends JsonValue,
> {
  id: OperationId;
  name: TName;
  source: string;
  success: TSuccess;
  input: TInput;
  output: TOutput;
  perf: OperationPerformance;
}
