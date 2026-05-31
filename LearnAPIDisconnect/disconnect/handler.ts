export interface Deps {
    logLogger: {
        print: (message: string) => void;
    };
}

export function createHandler({ logLogger }: Deps) {
    return async (event: string) => {
        logLogger.print(event);
        logLogger.print('Disconnected from API Gateway');
    }
}