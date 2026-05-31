import { createHandler, EntryOutput } from '../../handler';
import { expect, describe, test } from '@jest/globals';
import { Printer } from '../../logger/Printer';
import { ConsoleLogger } from '../../logger/ConsoleLogger';
import { randomUUID } from 'crypto';

describe('Unit test for BasicMathEventGen handler.ts', function () {
    const deps = {
        logLogger: new Printer(new ConsoleLogger('log')),
        errorLogger: new Printer(new ConsoleLogger('error')),
    };

    const eventHandler = createHandler(deps);

    test('verifies handler returns a properly formatted entry', async () => {
        const action = 'test';
        const num1 = '10';
        const num2 = '5';
        const connectionId = randomUUID();
        const apiId = randomUUID();

        let output: EntryOutput = { EventBusName: '', Source: '', DetailType: '', Detail: '' };

        try {
            output = await eventHandler({ action, num1, num2, connectionId, apiId });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
        }
        expect(output).toEqual({
            EventBusName: 'LearningEventBus',
            Source: action,
            DetailType: `${action}FunctionCall`,
            Detail: JSON.stringify({
                connectionId: connectionId,
                apiId: apiId,
                data: {
                    num1: num1,
                    num2: num2,
                },
            }),
        });
    });
});
