import type { Success } from "@little-nebulae/result";

import type { OperationDetails } from "@/types/operation";

export interface DetailedSuccess<TData> extends Success<TData> {
  details: OperationDetails;
}
