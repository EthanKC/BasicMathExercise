import { createHandler, MathOutput } from '../../handler';
import { expect, describe, test } from '@jest/globals';
import { Printer } from '../../logger/Printer';
import { ConsoleLogger } from '../../logger/ConsoleLogger';

describe('Unit test for BasicMath handler.tx', function () {
    const deps = {
        logLogger: new Printer(new ConsoleLogger('log')),
        errorLogger: new Printer(new ConsoleLogger('error')),
    };

    const mathHandler = createHandler(deps);

    test('verifies add operation correctly adds num1 and num2', async () => {
        const operation = 'add';
        const num1 = 10;
        const num2 = 5;
        let mathOutput: MathOutput = { operation: '', num1: 0, num2: 0, result: 0 };

        try {
            mathOutput = await mathHandler({ operation, num1, num2 });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(mathOutput.result).toEqual(15);
    });
    test('verifies subtract operation correctly subtracts num1 and num2', async () => {
        const operation = 'subtract';
        const num1 = 10;
        const num2 = 5;
        let mathOutput: MathOutput = { operation: '', num1: 0, num2: 0, result: 0 };

        try {
            mathOutput = await mathHandler({ operation, num1, num2 });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(mathOutput.result).toEqual(5);
    });
    test('verifies multiply operation correctly multiplies num1 and num2', async () => {
        const operation = 'multiply';
        const num1 = 10;
        const num2 = 5;
        let mathOutput: MathOutput = { operation: '', num1: 0, num2: 0, result: 0 };

        try {
            mathOutput = await mathHandler({ operation, num1, num2 });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(mathOutput.result).toEqual(50);
    });
    test('verifies divide operation correctly divides num1 and num2', async () => {
        const operation = 'divide';
        const num1 = 10;
        const num2 = 5;
        let mathOutput: MathOutput = { operation: '', num1: 0, num2: 0, result: 0 };

        try {
            mathOutput = await mathHandler({ operation, num1, num2 });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(mathOutput.result).toEqual(2);
    });
    test('verifies correct error is thrown when invalid operation entered', async () => {
        const operation = 'test';
        const num1 = 10;
        const num2 = 5;

        await expect(mathHandler({ operation, num1, num2 })).rejects.toThrow('Invalid operation');
    });
    test('verifies correct error is thrown when num1 is not a number', async () => {
        const operation = 'add';
        const num1 = Number('x');
        const num2 = 5;

        await expect(mathHandler({ operation, num1, num2 })).rejects.toThrow('Parameters must be numbers');
    });
    test('verifies correct error is thrown when num2 is not a number', async () => {
        const operation = 'add';
        const num1 = 10;
        const num2 = Number('x');

        await expect(mathHandler({ operation, num1, num2 })).rejects.toThrow('Parameters must be numbers');
    });
    test('verifies correct error is thrown when operation is divide and num2 is 0', async () => {
        const operation = 'divide';
        const num1 = 10;
        const num2 = 0;

        await expect(mathHandler({ operation, num1, num2 })).rejects.toThrow('Cannot divide by 0');
    });
});
