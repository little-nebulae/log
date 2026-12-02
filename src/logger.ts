import type { Log } from "@/types/log";

export abstract class BaseLogger {
  abstract info<TLog extends Log>(log: TLog, ...rest: unknown[]): void;
  abstract warn<TLog extends Log>(log: TLog, ...rest: unknown[]): void;
  abstract error<TLog extends Log>(log: TLog, ...rest: unknown[]): void;
  abstract fatal<TLog extends Log>(log: TLog, ...rest: unknown[]): void;
}
