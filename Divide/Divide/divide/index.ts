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
          action: string;
          detail: {
              requestId: string;
              failed: false;
              data?: { num1: string; num2: string; result: string };
              metadata: { apiId: string; connectionId: string };
              createdAt: number;
              error?: never;
          };
      }
    | {
          action: string;
          detail: {
              requestId: string;
              failed: true;
              error: string;
              metadata: { apiId: string; connectionId: string };
              createdAt: number;
              data?: never;
          };
      };

async function writeResponseRecord({ action, detail }: WriteResponseRecordParams) {
    const { requestId, metadata, createdAt } = detail;
    const success = !detail.failed;

    await ResponseEntity.put({
        requestId,
        transaction_type: 'response',
        action,
        success,
        ...(detail.failed ? { error: detail.error } : { data: detail.data }),
        metadata,
        createdAt,
    }).go();

    logLogger.print(`Response record written to LearningBasicMathTransactions for requestId: ${requestId}`);
    return { action, detail };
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
                action: action,
                detail: {
                    failed: false,
                    data: parsedResult,
                    requestId: requestId,
                },
            }),
        });
        try {
            await writeResponseRecord({
                action: action,
                detail: {
                    requestId: requestId,
                    failed: false,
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
                },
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
            Data: JSON.stringify({
                action: action,
                detail: {
                    failed: true,
                    error: message,
                    requestId: requestId,
                },
            }),
        });
        try {
            await writeResponseRecord({
                action: action,
                detail: {
                    requestId: requestId,
                    failed: true,
                    error: message,
                    metadata: {
                        apiId: apiId,
                        connectionId: connectionId,
                    },
                    createdAt: Date.now(),
                },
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
