import { SQSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SQSHandler = async (event) => {
  for (const record of event.Records) {
    const order = JSON.parse(record.body);

    const item = {
      ...order,
      timeStamp: new Date().toString(),
    };

    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
    );

    console.log("Order added successfully", item);
  }
};
