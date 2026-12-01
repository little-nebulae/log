import { z } from "zod";

import { LOG_LEVEL_ENUM } from "@/constants";

export const LogLevelSchema = z.enum(LOG_LEVEL_ENUM);
export type LogLevel = z.infer<typeof LogLevelSchema>;
