import type { Log } from "@/types/log";

export abstract class BaseLogger {
  abstract debug(log: Log<"debug">, ...rest: unknown[]): void;
  abstract info(log: Log<"info">, ...rest: unknown[]): void;
  abstract warn(log: Log<"warn">, ...rest: unknown[]): void;
  abstract error(log: Log<"error">, ...rest: unknown[]): void;
  abstract fatal(log: Log<"fatal">, ...rest: unknown[]): void;
}
