import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { Printer } from './logger/Printer';
import { ConsoleLogger } from './logger/ConsoleLogger';
import { createHandler } from './handler';

const deps = {
    logLogger: new Printer(new ConsoleLogger('log')),
    errorLogger: new Printer(new ConsoleLogger('error')),
};

const mathHandler = createHandler(deps);

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    const operation = event.pathParameters?.operation ?? '';
    const num1 = Number(event.pathParameters?.num1);
    const num2 = Number(event.pathParameters?.num2);

    try {
        const result = await mathHandler({ operation, num1, num2 });
        return { statusCode: 200, body: JSON.stringify(result) };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        return { statusCode: 400, body: JSON.stringify({ error: message }) };
    }
};
