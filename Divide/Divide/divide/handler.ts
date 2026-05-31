import { Result } from './utilities/ResultType';

export interface Deps {
    logLogger: {
        print: (message: string) => void;
    };
    errorLogger: {
        print: (message: string) => void;
    };
}

export interface MathInput {
    num1: number;
    num2: number;
}

export interface MathOutput {
    num1: number;
    num2: number;
    result: number;
}

export function createHandler({ logLogger, errorLogger }: Deps) {
    return async ({ num1, num2 }: MathInput): Promise<Result<MathOutput>> => {
        logLogger.print('Start Divide');
        logLogger.print(`num1: ${num1}, num2: ${num2}`);

        try {
            if (isNaN(num1) || isNaN(num2)) {
                errorLogger.print(`Invalid Parameters - num1: ${num1}, num2: ${num2} - Parameters must be numbers`);
                logLogger.print('End Divide');
                return {
                    failed: true,
                    error: new Error(`Invalid Parameters - num1: ${num1}, num2: ${num2} - Parameters must be numbers`),
                };
            }

            if (num2 === 0) {
                errorLogger.print(`Invalid Parameters - num1: ${num1}, num2: ${num2} - Cannot divide by 0`);
                logLogger.print('End Divide');
                return {
                    failed: true,
                    error: new Error(`Invalid Parameters - num1: ${num1}, num2: ${num2} - Cannot divide by 0`),
                };
            }

            const result = num1 / num2;
            const data = { num1, num2, result };

            logLogger.print(`result: ${result}`);
            logLogger.print('End Divide');
            return { failed: false, data: data };
        } catch (err: any) {
            return { failed: true, error: new Error(err.message + err.stack) };
        }
    };
}
