import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v1 as uuidv1 } from "uuid";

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

  const timestamp = new Date().getTime();
  const data = JSON.parse(event.body);

  if (typeof data.todo !== "string") {
    console.error("Validation Failed");
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        error: "Validation Failed: 'todo' must be a string",
      }),
    };
  }

  const id = uuidv1();

  try {
    const response = await docClient.send(
      new PutCommand({
        TableName: tableName,
        Item: {
          id,
          todo: data.todo,
          checked: false,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
      })
    );
    
    body = {
      id,
      response,
      message: `Created todo with id: ${id}`,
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
