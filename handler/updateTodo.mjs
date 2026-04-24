import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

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
  } else if (typeof data.checked !== "boolean") {
    console.error("Validation Failed");
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        error: "Validation Failed: 'checked' must be a boolean",
      }),
    };
  }

  try {
    const id = event.pathParameters.id;

    const response = await docClient.send(
      new UpdateCommand({
        TableName: tableName,
        Key: { id },
        UpdateExpression:
          "SET #todo = :todo, #checked = :checked, updatedAt = :updatedAt",
        ExpressionAttributeNames: {
          "#todo": "todo",
          "#checked": "checked",
        },
        ExpressionAttributeValues: {
          ":todo": data.todo,
          ":checked": data.checked,
          ":updatedAt": timestamp,
        },
        ReturnValues: "ALL_NEW",
      })
    );
    
    body = {
      id,
      response,
      message: `Updated todo with id: ${id}`,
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
