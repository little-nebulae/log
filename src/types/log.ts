import type { Except, Tagged, ValueOf } from "type-fest";

import type { LOG_LEVEL_ENUM } from "@/constants";
import type { OperationDetails, OperationId } from "@/types/operation";

export type LogId = Tagged<OperationId, "LogId">;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;

export interface LogContext {
  who: string;
  didWhat: string;
  inWhere?: string;
  atWhen: string | number;
}

export interface Log<TLevel extends LogLevel> extends Except<
  OperationDetails,
  "status"
> {
  id: LogId;
  level: TLevel;
  context: LogContext;
}
