import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, DeleteCommand } from "@aws-sdk/lib-dynamodb";

const ddbClient = new DynamoDBClient({ region: process.env.REGION_NAME });
const docClient = DynamoDBDocumentClient.from(ddbClient);
const tableName = process.env.TODO_TABLE;

/**
 * @param {import('aws-lambda').APIGatewayEvent} event
 * @param {import('aws-lambda').Context} context
 */
export const lambdaHandler = async (event, context) => {
  let statusCode = 200;
  const headers = {
    "Content-Type": "application/json",
  };
  let body;

  try {
    const id = event.pathParameters.id;

    const response = await docClient.send(
      new DeleteCommand({
        TableName: tableName,
        Key: { id },
      })
    );

    body = {
      id,
      response,
      message: `Deleted todo with id: ${id}`,
    };
  } catch (err) {
    statusCode = 400;
    body = { error: err.message };
    console.error(err);
  }

  return {
    statusCode,
    headers,
    body: JSON.stringify(body),
  };
};
