import type { BaseError, BaseErrorMeta } from "@little-nebulae/error";
import type { Failure, Success } from "@little-nebulae/result";

import type { OperationDetails } from "@/types/operation";

export interface DetailedSuccess<TData> extends Success<TData> {
  details: OperationDetails;
}
export interface DetailedFailure<
  TError extends BaseError<string, unknown, BaseErrorMeta>,
> extends Failure<TError> {
  details: OperationDetails;
}
