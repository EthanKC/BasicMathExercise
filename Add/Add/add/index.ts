import { APIGatewayProxyResult, EventBridgeEvent } from 'aws-lambda';
import { ApiGatewayManagementApiClient, PostToConnectionCommand } from '@aws-sdk/client-apigatewaymanagementapi';
import { Printer } from './logger/Printer';
import { ConsoleLogger } from './logger/ConsoleLogger';
import { createHandler } from './handler';
import { createEntities } from './utilities/TransactionEntities';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

const logLogger = new Printer(new ConsoleLogger('log'));
const errorLogger = new Printer(new ConsoleLogger('error'));

const deps = {
    logLogger,
    errorLogger,
};

interface MathDetail {
    requestId: string;
    action: string;
    connectionId: string;
    apiId: string;
    data: {
        num1: string;
        num2: string;
    };
}

const client = new DynamoDBClient({ region: process.env.AWS_REGION ?? 'us-east-2' });
const { ResponseEntity } = createEntities(client);

type WriteResponseRecordParams =
    | {
          requestId: string;
          action: string;
          success: true;
          data?: { num1: string; num2: string; result: string };
          metadata: { apiId: string; connectionId: string };
          createdAt: number;
          error?: never;
      }
    | {
          requestId: string;
          action: string;
          success: false;
          error: string;
          metadata: { apiId: string; connectionId: string };
          createdAt: number;
          data?: never;
      };

async function writeResponseRecord({
    requestId,
    action,
    success,
    error,
    data,
    metadata,
    createdAt,
}: WriteResponseRecordParams) {
    await ResponseEntity.put({
        requestId,
        transaction_type: 'response',
        action,
        success,
        ...(success ? { data } : { error }),
        metadata,
        createdAt,
    }).go();

    logLogger.print(`Response record written to LearningBasicMathTransactions for requestId: ${requestId}`);
    return { requestId, action, success, error, data, metadata, createdAt };
}

const mathHandler = createHandler(deps);

export const lambdaHandler = async (
    event: EventBridgeEvent<'MathRequest', MathDetail>,
): Promise<APIGatewayProxyResult> => {
    const region = process.env.AWS_REGION ?? 'us-east-2';
    const requestId = event.detail.requestId;
    const action = event.source;
    const apiId = event.detail.apiId;
    const connectionId = event.detail.connectionId;

    const client = new ApiGatewayManagementApiClient({
        endpoint: `https://${apiId}.execute-api.${region}.amazonaws.com/production`,
    });

    const stringEvent = JSON.stringify(event);

    await logLogger.print(`EVENT: ${stringEvent}`);

    const num1 = Number(event.detail.data.num1);
    const num2 = Number(event.detail.data.num2);

    try {
        const result = await mathHandler({ num1, num2 });
        await logLogger.print(`mathHandler result: ${JSON.stringify(result)}`);
        let parsedResult;

        if (result.failed) {
            throw result.error;
        } else {
            parsedResult = result.data;
        }

        const command = new PostToConnectionCommand({
            ConnectionId: connectionId,
            Data: JSON.stringify({
                failed: false,
                data: parsedResult,
                metadata: { action: action, requestId: requestId },
            }),
        });
        try {
            await writeResponseRecord({
                requestId: requestId,
                action: action,
                success: true,
                data: {
                    num1: num1.toString(),
                    num2: num2.toString(),
                    result: JSON.stringify(parsedResult),
                },
                metadata: {
                    apiId: apiId,
                    connectionId: connectionId,
                },
                createdAt: Date.now(),
            });
        } catch (dbErr) {
            await errorLogger.print(
                `DB write failed: ${dbErr instanceof Error ? dbErr.message : JSON.stringify(dbErr)}`,
            );
        }
        await client.send(command);
        return { statusCode: 200, body: JSON.stringify(result) };
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        const command = new PostToConnectionCommand({
            ConnectionId: connectionId,
            Data: JSON.stringify({ failed: true, error: message, metadata: { action: action, requestId: requestId } }),
        });
        try {
            await writeResponseRecord({
                requestId: requestId,
                action: action,
                success: false,
                error: message,
                metadata: {
                    apiId: apiId,
                    connectionId: connectionId,
                },
                createdAt: Date.now(),
            });
        } catch (dbErr) {
            await errorLogger.print(
                `DB write failed: ${dbErr instanceof Error ? dbErr.message : JSON.stringify(dbErr)}`,
            );
        }
        await client.send(command);
        await errorLogger.print(`Error: [400]: ${message}`);
        return { statusCode: 400, body: JSON.stringify({ error: message }) };
    }
};
