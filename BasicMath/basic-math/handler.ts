/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 *
 */

enum MathOperationsEnum {
    add = 'add',
    subtract = 'subtract',
    multiply = 'multiply',
    divide = 'divide',
}

function isMathOperation(value: string): value is MathOperationsEnum {
    return Object.values(MathOperationsEnum).includes(value as MathOperationsEnum);
}

export interface Deps {
    logLogger: {
        print: (message: string) => void;
    };
    errorLogger: {
        print: (message: string) => void;
    };
}

export interface MathInput {
    operation: string;
    num1: number;
    num2: number;
}

export interface MathOutput {
    operation: string;
    num1: number;
    num2: number;
    result: number;
}

export function createHandler({ logLogger, errorLogger }: Deps) {
    return async ({ operation, num1, num2 }: MathInput): Promise<MathOutput> => {
        logLogger.print('Start BasicMath');
        logLogger.print(`operation: ${operation}, num1: ${num1}, num2: ${num2}`);

        let result!: number;

        if (!operation || !isMathOperation(operation)) {
            errorLogger.print('Invalid operation');
            logLogger.print('End BasicMath');
            throw new Error('Invalid operation');
        }
        if (isNaN(num1) || isNaN(num2)) {
            errorLogger.print('Parameters must be numbers');
            logLogger.print('End BasicMath');
            throw new Error('Parameters must be numbers');
        }
        if (operation === MathOperationsEnum.divide && num2 === 0) {
            errorLogger.print('Cannot divide by 0');
            logLogger.print('End BasicMath');
            throw new Error('Cannot divide by 0');
        }

        if (operation === MathOperationsEnum.add) {
            result = num1 + num2;
        } else if (operation === MathOperationsEnum.subtract) {
            result = num1 - num2;
        } else if (operation === MathOperationsEnum.multiply) {
            result = num1 * num2;
        } else if (operation === MathOperationsEnum.divide) {
            result = num1 / num2;
        }

        logLogger.print(`result: ${result}`);
        logLogger.print('End BasicMath');
        return { operation, num1, num2, result };
    };
}
