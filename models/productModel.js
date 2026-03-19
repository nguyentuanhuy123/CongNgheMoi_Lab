const db = require("../config/dynamodb");
const TABLE = "Products";

module.exports = {
  getAll: async () => {
    const data = await db.scan({ TableName: TABLE }).promise();
    return data.Items;
  },

  getById: async (id) => {
    const data = await db.get({
      TableName: TABLE,
      Key: { id }
    }).promise();
    return data.Item;
  },

  create: async (product) => {
    await db.put({
      TableName: TABLE,
      Item: product
    }).promise();
  },

  update: async (product) => {
    await db.put({
      TableName: TABLE,
      Item: product
    }).promise();
  },

  delete: async (id) => {
    await db.delete({
      TableName: TABLE,
      Key: { id }
    }).promise();
  }
};