import type { Log } from "@/types/log";

export abstract class BaseLogger {
  abstract debug(log: Log, ...rest: unknown[]): void;
  abstract info(log: Log, ...rest: unknown[]): void;
  abstract warn(log: Log, ...rest: unknown[]): void;
  abstract error(log: Log, ...rest: unknown[]): void;
  abstract fatal(log: Log, ...rest: unknown[]): void;
}
