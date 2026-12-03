import type { LogId } from "@/types/log";
import type { OperationId } from "@/types/operation";

export function generateOperationId() {
  return crypto.randomUUID() as OperationId;
}

export function generateLogId() {
  return crypto.randomUUID() as LogId;
}
