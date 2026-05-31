import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { lambdaHandler } from '../../index';
import { expect, describe, test } from '@jest/globals';
import { randomUUID } from 'crypto';

describe('Unit test for BasicMath index', function () {
    test('verifies add operation correctly adds num1 and num2', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'add';
        const num1 = 4;
        const num2 = 2;
        const resultValue = 6;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(200);
        expect(result.body).toEqual(
            JSON.stringify({
                operation: operation,
                num1: num1,
                num2: num2,
                result: resultValue,
            }),
        );
    });
    test('verifies subtract operation correctly subtracts num1 and num2', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'subtract';
        const num1 = 4;
        const num2 = 2;
        const resultValue = 2;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(200);
        expect(result.body).toEqual(
            JSON.stringify({
                operation: operation,
                num1: num1,
                num2: num2,
                result: resultValue,
            }),
        );
    });
    test('verifies multiply operation correctly multiplies num1 and num2', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'multiply';
        const num1 = 4;
        const num2 = 2;
        const resultValue = 8;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(200);
        expect(result.body).toEqual(
            JSON.stringify({
                operation: operation,
                num1: num1,
                num2: num2,
                result: resultValue,
            }),
        );
    });
    test('verifies divide operation correctly divides num1 and num2', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'divide';
        const num1 = 6;
        const num2 = 2;
        const resultValue = 3;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(200);
        expect(result.body).toEqual(
            JSON.stringify({
                operation: operation,
                num1: num1,
                num2: num2,
                result: resultValue,
            }),
        );
    });
    test('verifies correct error is thrown when invalid operation entered', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'test';
        const num1 = 6;
        const num2 = 2;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Invalid operation' }));
    });
    test('verifies correct error is thrown when no operation entered', async () => {
        const uniqueRequestID = randomUUID();
        const operation = '';
        const num1 = 6;
        const num2 = 2;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Invalid operation' }));
    });
    test('verifies correct error is thrown when num1 is not a number', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'add';
        const num1 = 'six';
        const num2 = 2;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Parameters must be numbers' }));
    });
    test('verifies correct error is thrown when num2 is not a number', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'add';
        const num1 = 6;
        const num2 = 'two';
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Parameters must be numbers' }));
    });
    test('verifies correct error is thrown when num1 is null', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'add';
        const num1 = null;
        const num2 = 2;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Parameters must be numbers' }));
    });
    test('verifies correct error is thrown when num2 is null', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'add';
        const num1 = 6;
        const num2 = null;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Parameters must be numbers' }));
    });
    test('verifies correct error is thrown when operation is divide and num2 is 0', async () => {
        const uniqueRequestID = randomUUID();
        const operation = 'divide';
        const num1 = 6;
        const num2 = 0;
        const event: APIGatewayProxyEvent = {
            httpMethod: 'get',
            body: '',
            headers: {},
            isBase64Encoded: false,
            multiValueHeaders: {},
            multiValueQueryStringParameters: {},
            path: `/math/${operation}/${num1}/${num2}`,
            pathParameters: {
                operation: operation,
                num1: String(num1),
                num2: String(num2),
            },
            queryStringParameters: {},
            requestContext: {
                accountId: '123456789012',
                apiId: '1234',
                authorizer: {},
                httpMethod: 'get',
                identity: {
                    accessKey: '',
                    accountId: '',
                    apiKey: '',
                    apiKeyId: '',
                    caller: '',
                    clientCert: {
                        clientCertPem: '',
                        issuerDN: '',
                        serialNumber: '',
                        subjectDN: '',
                        validity: { notAfter: '', notBefore: '' },
                    },
                    cognitoAuthenticationProvider: '',
                    cognitoAuthenticationType: '',
                    cognitoIdentityId: '',
                    cognitoIdentityPoolId: '',
                    principalOrgId: '',
                    sourceIp: '',
                    user: '',
                    userAgent: '',
                    userArn: '',
                },
                path: `/math/${operation}/${num1}/${num2}`,
                protocol: 'HTTP/1.1',
                requestId: uniqueRequestID,
                requestTimeEpoch: 1428582896000,
                resourceId: '123456',
                resourcePath: '/math/{operation}/{num1}/{num2}',
                stage: 'dev',
            },
            resource: '',
            stageVariables: {},
        };
        const result: APIGatewayProxyResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(400);
        expect(result.body).toEqual(JSON.stringify({ error: 'Cannot divide by 0' }));
    });
});
