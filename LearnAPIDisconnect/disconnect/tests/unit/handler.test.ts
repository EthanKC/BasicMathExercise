import { createHandler } from "../../handler";
import {expect, describe, test, jest} from "@jest/globals";
import { Printer } from "../../logger/Printer";
import { ConsoleLogger } from "../../logger/ConsoleLogger";
import { randomUUID } from 'crypto';

describe('Unit test for disconnect handler.ts', function () {
    const deps = {
        logLogger: new Printer(new ConsoleLogger('log'))
    };

    const handler = createHandler(deps);

    test('Verifies handler logs expected messages to console', async () => {
        const event = randomUUID();
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});

        await handler(event);

        expect(spy).toHaveBeenCalledWith(event);
        spy.mockRestore();
    })
})