import { Entity, Service } from 'electrodb';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

const requestSchema = {
    model: { entity: 'request', version: '1', service: 'transactions' },
    attributes: {
        requestId: {
            type: 'string',
            required: true,
        },
        transaction_type: {
            type: 'string',
            enum: ['request', 'response'],
            required: true,
        },
        action: {
            type: 'string',
            required: true,
        },
        data: {
            type: 'map',
            properties: {
                num1: { type: 'string', required: true },
                num2: { type: 'string', required: true },
            },
            required: true,
        },
        metadata: {
            type: 'map',
            properties: {
                apiId: { type: 'string', required: true },
                connectionId: { type: 'string', required: true },
            },
            required: true,
        },
        createdAt: {
            type: 'number',
            required: true,
        },
    },
    indexes: {
        primary: {
            pk: { field: 'pk', composite: ['requestId'] },
            sk: { field: 'sk', composite: ['transaction_type'] },
        },
    },
} as const;

const responseSchema = {
    model: { entity: 'response', version: '1', service: 'transactions' },
    attributes: {
        requestId: {
            type: 'string',
            required: true,
        },
        transaction_type: {
            type: 'string',
            enum: ['request', 'response'],
            required: true,
        },
        action: {
            type: 'string',
            required: true,
        },
        success: {
            type: 'boolean',
            required: true,
        },
        error: {
            type: 'string',
        },
        data: {
            type: 'map',
            properties: {
                num1: { type: 'string', required: true },
                num2: { type: 'string', required: true },
                result: { type: 'string', required: true },
            },
        },
        metadata: {
            type: 'map',
            properties: {
                apiId: { type: 'string', required: true },
                connectionId: { type: 'string', required: true },
            },
            required: true,
        },
        createdAt: {
            type: 'number',
            required: true,
        },
    },
    indexes: {
        primary: {
            pk: { field: 'pk', composite: ['requestId'] },
            sk: { field: 'sk', composite: ['transaction_type'] },
        },
    },
} as const;

export const createEntities = (client: DynamoDBClient) => {
    const RequestEntity = new Entity(requestSchema, { table: 'LearningBasicMathTransactions', client });
    const ResponseEntity = new Entity(responseSchema, { table: 'LearningBasicMathTransactions', client });
    const TransactionsService = new Service({ RequestEntity, ResponseEntity });
    return { RequestEntity, ResponseEntity, TransactionsService };
};
