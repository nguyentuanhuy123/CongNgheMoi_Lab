const AWS = require("aws-sdk");

AWS.config.update({
  region: process.env.AWS_REGION,
  endpoint: process.env.DYNAMODB_ENDPOINT,
  accessKeyId: "fake",
  secretAccessKey: "fake"
});

const dynamoDB = new AWS.DynamoDB.DocumentClient();

module.exports = dynamoDB;