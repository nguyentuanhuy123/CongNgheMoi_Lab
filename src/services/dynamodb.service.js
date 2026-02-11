const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({
  region: "us-west-2",
  endpoint: process.env.DYNAMO_ENDPOINT || "http://localhost:8000"
});

const db = DynamoDBDocumentClient.from(client);
module.exports = db;
