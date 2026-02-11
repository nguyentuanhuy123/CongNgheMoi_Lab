const db = require("./dynamodb.service");
const { ScanCommand, GetCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_PRODUCTS;

exports.getAll = async () => {
  const data = await db.send(new ScanCommand({ TableName: TABLE_NAME }));
  return data.Items || [];
};

exports.getById = async (id) => {
  const result = await db.send(new GetCommand({
    TableName: TABLE_NAME,
    Key: { id }
  }));
  return result.Item;
};
