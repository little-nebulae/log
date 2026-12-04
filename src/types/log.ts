import type { ExcludeFrom } from "@little-nebulae/utility-types";
import type { Except, Tagged, ValueOf } from "type-fest";

import type { LOG_LEVEL_ENUM } from "@/constants";
import type {
  OperationDetails,
  UnshareableOperationDetails,
} from "@/types/operation";

export type LogId = Tagged<string, "LogId">;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;

export interface LogContext {
  who: string;
  didWhat: string;
  inWhere?: string;
  atWhen: string | number;
}

export interface LogDetails<TInput = unknown, TOutput = unknown> extends Except<
  OperationDetails<TInput, TOutput>,
  "id" | "status"
> {
  id: LogId;
  level: LogLevel;
  context: LogContext;
}

export type UnshareableLogDetails =
  | ExcludeFrom<UnshareableOperationDetails, "status">
  | "level";

export type ShareableLogDetails<TInput = unknown> = Partial<
  Except<LogDetails<TInput>, UnshareableLogDetails>
>;
