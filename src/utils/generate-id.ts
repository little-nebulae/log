import type { OperationId } from "@/types/operation";

export function generateOperationId() {
  return crypto.randomUUID() as OperationId;
}
