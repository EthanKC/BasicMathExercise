import { APIGatewayProxyWebsocketEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { EventBridgeClient, PutEventsCommand, PutEventsRequestEntry } from '@aws-sdk/client-eventbridge';
import { Printer } from './logger/Printer';
import { ConsoleLogger } from './logger/ConsoleLogger';
import { createHandler } from './handler';
import { ApiGatewayManagementApiClient, PostToConnectionCommand } from '@aws-sdk/client-apigatewaymanagementapi';
import { createEntities } from './utilities/TransactionEntities';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

const logLogger = new Printer(new ConsoleLogger('log'));
const errorLogger = new Printer(new ConsoleLogger('error'));

const deps = {
    logLogger,
    errorLogger,
};

enum MathOperationsEnum {
    notSpecified = 'notSpecified',
    add = 'add',
    subtract = 'subtract',
    multiply = 'multiply',
    divide = 'divide',
}

interface WriteRequestRecordParams {
    requestId: string;
    action: string;
    data: { num1: string; num2: string };
    metadata: { apiId: string; connectionId: string };
    createdAt: number;
}

const eventBridgeClient = new EventBridgeClient({ region: process.env.AWS_REGION ?? 'us-east-2' });

const eventHandler = createHandler(deps);

const client = new DynamoDBClient({ region: process.env.AWS_REGION ?? 'us-east-2' });
const { RequestEntity } = createEntities(client);

async function writeRequestRecord({ requestId, action, data, metadata, createdAt }: WriteRequestRecordParams) {
    await RequestEntity.put({
        requestId,
        transaction_type: 'request',
        action,
        data,
        metadata,
        createdAt,
    }).go();

    logLogger.print(`Request record written to LearningBasicMathTransactions for requestId: ${requestId}`);
    return { requestId, action, data, metadata, createdAt };
}

export const lambdaHandler = async (event: APIGatewayProxyWebsocketEventV2): Promise<APIGatewayProxyResultV2> => {
    const region = process.env.AWS_REGION ?? 'us-east-2';
    const body = JSON.parse(event.body ?? '{}');
    const requestId = body.detail.requestId;
    const action = body.action;
    const num1 = body.detail.num1;
    const num2 = body.detail.num2;
    const connectionId = event.requestContext.connectionId;
    const apiId = event.requestContext.apiId;

    await logLogger.print(`Parsed body: ${JSON.stringify(body)}`);

    await writeRequestRecord({
        requestId: requestId,
        action: action,
        data: {
            num1: num1,
            num2: num2,
        },
        metadata: {
            apiId: apiId,
            connectionId: connectionId,
        },
        createdAt: Date.now(),
    });

    const apiClient = new ApiGatewayManagementApiClient({
        endpoint: `https://${apiId}.execute-api.${region}.amazonaws.com/production`,
    });

    try {
        if (!Object.values(MathOperationsEnum).includes(action as MathOperationsEnum)) {
            throw new SyntaxError(`Invalid Action: ${action}`);
        }

        const result = await eventHandler({ action, num1, num2, requestId, connectionId, apiId });
        const entry: PutEventsRequestEntry = result;
        const eventCommand = new PutEventsCommand({ Entries: [entry] });
        const response = await eventBridgeClient.send(eventCommand);

        if (response.FailedEntryCount && response.FailedEntryCount > 0) {
            const failed = response.Entries?.filter((e) => e.ErrorCode);
            throw new Error(`EventBridge delivery failed: ${JSON.stringify(failed)}`);
        }

        return { statusCode: 200, body: JSON.stringify(result) };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';

        const isClientError = err instanceof SyntaxError;
        const statusCode = isClientError ? 400 : 500;
        const apiCommand = new PostToConnectionCommand({
            ConnectionId: connectionId,
            Data: JSON.stringify({ error: message }),
        });

        await apiClient.send(apiCommand);
        await errorLogger.print(`Error: [${statusCode}]: ${message}`);
        return { statusCode, body: JSON.stringify({ error: message }) };
    }
};
