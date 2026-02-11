// src/services/category.service.js
const db = require("./dynamodb.service");
const { ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_CATEGORIES;

exports.getAll = async () => {
  const data = await db.send(new ScanCommand({ TableName: TABLE_NAME }));
  return data.Items || [];
};
