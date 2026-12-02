export const LOG_LEVEL_ENUM = {
  DEBUG: "debug",
  INFO: "info",
  WARN: "warn",
  ERROR: "error",
  FATAL: "fatal",
} as const;

export const DEFAULT_MINIMUM_LOG_LEVEL_ENUM = {
  DEVELOPMENT: LOG_LEVEL_ENUM.DEBUG,
  PRODUCTION: LOG_LEVEL_ENUM.WARN,
} as const;

export const DEFAULT_LOG_DIR_NAME_ENUM = {
  ROOT: "logs",
  MAIN: "main-thread",
  WORKER: "worker-threads",
} as const;
