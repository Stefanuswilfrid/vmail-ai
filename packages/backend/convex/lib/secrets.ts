import {
    CreateSecretCommand,
    GetSecretValueCommand,
    type GetSecretValueCommandOutput,
    PutSecretValueCommand,
    ResourceExistsException,
    SecretsManagerClient,
  } from "@aws-sdk/client-secrets-manager";
export function createSecretsManagerClient(): SecretsManagerClient {
    return new SecretsManagerClient({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
    })
};

export async function getSecretValue(
    secretName: string,
  ): Promise<GetSecretValueCommandOutput> {
    const client = createSecretsManagerClient();
    return await client.send(new GetSecretValueCommand({ SecretId: secretName }));
};

export function parseSecretString<T = Record<string, unknown>>(
    secret: GetSecretValueCommandOutput
  ): T | null {
    if (!secret.SecretString) {
      return null;
    }
  
    try {
      return JSON.parse(secret.SecretString) as T;
    } catch {
      return null;
    }
  };