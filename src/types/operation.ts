import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}

export interface Operation<
  TName extends string = string,
  TSuccess extends boolean = boolean,
  TInput extends JsonValue = JsonValue,
  TOutput extends JsonValue = JsonValue,
> {
  id: OperationId;
  name: TName;
  source: string;
  success: TSuccess;
  input: TInput;
  output: TOutput;
  perf: OperationPerformance;
}

export interface ConcurrentOperations<
  TName extends string = string,
  TSuccess extends boolean = boolean,
  TInput extends JsonValue = JsonValue,
  TOutput extends JsonValue = JsonValue,
  TOperations extends [Operation, ...Operation[]] = [Operation, ...Operation[]],
> extends Operation<TName, TSuccess, TInput, TOutput> {
  operations: TOperations;
}

export type SequentialOperationsTuple = [
  Operation | ConcurrentOperations,
  ...(Operation | ConcurrentOperations)[],
];

export interface SequentialOperations<
  TName extends string,
  TSuccess extends boolean,
  TInput extends JsonValue,
  TOutput extends JsonValue,
  TOperations extends SequentialOperationsTuple,
> extends Operation<TName, TSuccess, TInput, TOutput> {
  operations: TOperations;
}
