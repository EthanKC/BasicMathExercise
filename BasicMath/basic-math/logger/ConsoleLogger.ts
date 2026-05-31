import type { Logger } from './Logger';

export class ConsoleLogger implements Logger {
    logLevel!: string;
    logLevels: string[] = ['log', 'info', 'warn', 'debug', 'error'];

    //
    constructor(logLevel: string) {
        this.logLevel = logLevel;

        if (!this.logLevels.includes(logLevel)) {
            throw Error(`Invalid ConsoleLogger logLevel selected: ${this.logLevel}`);
        }
    }

    async log(message: string) {
        switch (this.logLevel) {
            case 'log':
                console.log(`${message}`);
                return;
            case 'info':
                console.info(`${message}`);
                return;
            case 'warn':
                console.warn(`${message}`);
                return;
            case 'debug':
                console.debug(`${message}`);
                return;
            case 'error':
                console.error(`${message}`);
                return;
            default:
                throw Error(`Invalid ConsoleLogger logLevel case reached`);
        }
    }
}
