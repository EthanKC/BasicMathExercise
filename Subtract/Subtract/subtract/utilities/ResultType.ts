export type Result<T> = ErrorType | SuccessType<T>;
export type ErrorType = {
    error: Error;
    data?: undefined;
    failed: true;
};
export type SuccessType<T> = {
    error?: undefined;
    data: T;
    failed: false;
};
