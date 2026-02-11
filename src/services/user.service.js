const { v4: uuidv4 } = require("uuid");
const db = require("./dynamodb.service");
const { GetCommand, PutCommand, ScanCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = "Users";

exports.findByUsername = async (username) => {
  const data = await db.send(new ScanCommand({ TableName: TABLE_NAME }));
  return data.Items.find(u => u.username === username);
};

exports.createUser = async ({ username, password, role }) => {
  const item = {
    userId: uuidv4(),
    username,
    password,
    role,
    createdAt: new Date().toISOString()
  };
  await db.send(new PutCommand({ TableName: TABLE_NAME, Item: item }));
  return item;
};
