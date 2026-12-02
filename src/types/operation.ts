import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<string, "OperationId">;

export interface OperationPerformance {
  start: number;
  end: number;
  duration: number;
}

export interface OperationDetails<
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

export interface ConcurrentOperationsDetails<
  TName extends string = string,
  TSuccess extends boolean = boolean,
  TInput extends JsonValue = JsonValue,
  TOutput extends JsonValue = JsonValue,
  TOperations extends [OperationDetails, ...OperationDetails[]] = [
    OperationDetails,
    ...OperationDetails[],
  ],
> extends OperationDetails<TName, TSuccess, TInput, TOutput> {
  operations: TOperations;
}

export type SequentialOperationsTuple = [
  OperationDetails | ConcurrentOperationsDetails,
  ...(OperationDetails | ConcurrentOperationsDetails)[],
];

export interface SequentialOperationsDetails<
  TName extends string,
  TSuccess extends boolean,
  TInput extends JsonValue,
  TOutput extends JsonValue,
  TOperations extends SequentialOperationsTuple,
> extends OperationDetails<TName, TSuccess, TInput, TOutput> {
  operations: TOperations;
}
