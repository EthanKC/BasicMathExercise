export interface Deps {
    logLogger: {
        print: (message: string) => void;
    };
}

export interface BasicMathInput {
    action: string;
    num1: string;
    num2: string;
    requestId: string;
    connectionId: string;
    apiId: string;
}

export interface EntryOutput {
    EventBusName: string;
    Source: string;
    DetailType: string;
    Detail: string;
}

export function createHandler({ logLogger }: Deps) {
    return async ({ action, num1, num2, requestId, connectionId, apiId }: BasicMathInput): Promise<EntryOutput> => {
        logLogger.print('Start BasicMathEventGen');
        logLogger.print(`action: ${action}, num1: ${num1}, num2: ${num2}`);

        const entry = {
            EventBusName: 'LearningEventBus',
            Source: action,
            DetailType: `${action}FunctionCall`,
            Detail: JSON.stringify({
                requestId: requestId,
                connectionId: connectionId,
                apiId: apiId,
                data: {
                    num1: num1,
                    num2: num2,
                },
            }),
        };

        logLogger.print(`entry: ${JSON.stringify(entry)}`);
        logLogger.print('End BasicMathEventGen');
        return entry;
    };
}
