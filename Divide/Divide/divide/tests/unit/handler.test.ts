import { createHandler, MathOutput } from '../../handler';
import { expect, describe, test } from '@jest/globals';
import { Printer } from '../../logger/Printer';
import { ConsoleLogger } from '../../logger/ConsoleLogger';

describe('Unit test for divide handler.ts', function () {
    const deps = {
        logLogger: new Printer(new ConsoleLogger('log')),
        errorLogger: new Printer(new ConsoleLogger('error')),
    };

    const mathHandler = createHandler(deps);

    test('verifies handler correctly divides num1 and num2', async () => {
        const num1 = 10;
        const num2 = 5;
        let mathOutput: MathOutput = { num1: 0, num2: 0, result: 0 };

        try {
            mathOutput = await mathHandler({ num1, num2 });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(mathOutput.result).toEqual(2);
    });
    test('verifies correct error is thrown when num1 is not a number', async () => {
        const num1 = Number('x');
        const num2 = 5;

        await expect(mathHandler({ num1, num2 })).rejects.toThrow('Parameters must be numbers');
    });
    test('verifies correct error is thrown when num2 is not a number', async () => {
        const num1 = 10;
        const num2 = Number('x');

        await expect(mathHandler({ num1, num2 })).rejects.toThrow('Parameters must be numbers');
    });
    test('verifies correct error is thrown when num2 is 0', async () => {
        const num1 = 10;
        const num2 = Number(0);

        await expect(mathHandler({ num1, num2 })).rejects.toThrow('Cannot divide by 0');
    });
});
