import type { JsonValue, Tagged, ValueOf } from "type-fest";

import type { LOG_LEVEL_ENUM } from "@/constants";
import type {
  OperationId,
  SequentialOperationsDetails,
  SequentialOperationsTuple,
} from "@/types/operation";

export type LogId = Tagged<OperationId, "LogId">;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;

export interface LogContext<
  TWho extends string = string,
  TDidWhat extends string = string,
  TInWhere extends string = string,
  TAtWhen extends string | number = number,
> {
  who: TWho;
  didWhat: TDidWhat;
  inWhere?: TInWhere;
  atWhen: TAtWhen;
}

export interface Log<
  TLevel extends LogLevel,
  TContext extends LogContext,
  TName extends string,
  TSuccess extends boolean,
  TInput extends JsonValue,
  TOutput extends JsonValue,
  TOperations extends SequentialOperationsTuple,
> extends SequentialOperationsDetails<
  TName,
  TSuccess,
  TInput,
  TOutput,
  TOperations
> {
  id: LogId;
  level: TLevel;
  context: TContext;
}
