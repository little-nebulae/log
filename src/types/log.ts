import type { Tagged, ValueOf } from "type-fest";

import type { LOG_LEVEL_ENUM } from "@/constants";
import type { OperationId } from "@/types/operation";

export type LogId = Tagged<OperationId, "LogId">;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;
