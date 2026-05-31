import { APIGatewayProxyWebsocketEventV2, APIGatewayProxyResult } from 'aws-lambda';
import { Printer } from './logger/Printer';
import { ConsoleLogger } from './logger/ConsoleLogger';
import { createHandler } from "./handler";

type WebSocketConnectEvent = APIGatewayProxyWebsocketEventV2 & {
    headers?: Record<string, string>;
    multiValueHeaders?: Record<string, string[]>;
};

const deps = {
    logLogger: new Printer(new ConsoleLogger('log'))
};

const handler = createHandler(deps);

export const lambdaHandler = async (event: WebSocketConnectEvent): Promise<APIGatewayProxyResult> => {
    try {

        let origin = event.headers?.Origin ?? 'unknown';
        let requestTime = event.requestContext.requestTime;
        let requestID = event.requestContext.requestId;
        let connectionID = event.requestContext.connectionId;
        let apiID = event.requestContext.apiId;
        let eventInfo = { origin: origin, requestTime: requestTime, requestID: requestID, connectionID: connectionID, apiID: apiID }
        let eventString = JSON.stringify(eventInfo);

        await handler(eventString);
        return { statusCode: 200, body: JSON.stringify(event) };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        return { statusCode: 400, body: JSON.stringify({ error: message }) };
    }
};
