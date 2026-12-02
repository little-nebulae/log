import type { Tagged } from "type-fest";

import type { OperationId } from "@/types/operation";

export type LogId = Tagged<OperationId, "LogId">;
