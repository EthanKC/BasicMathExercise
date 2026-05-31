import type { Logger } from './Logger';

export class Printer {
    private logger: Logger;

    constructor(logger: Logger) {
        this.logger = logger;
    }

    async print(message: string): Promise<void> {
        await this.logger.log(message);
    }
}
