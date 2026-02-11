const db = require("../services/dynamodb.service");
const { v4: uuidv4 } = require("uuid");
const {
  ScanCommand,
  PutCommand,
  GetCommand,
  UpdateCommand,
  DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_NAME;

exports.getAll = async (req, res) => {
  const data = await db.send(new ScanCommand({ TableName: TABLE_NAME }));
  res.render("index", { products: data.Items || [] });
};
exports.create = async (req, res) => {
  const item = {
    id: uuidv4(),
    name: req.body.name,
    price: Number(req.body.price),
    quantity: Number(req.body.quantity),
    url_image: req.file ? `/uploads/${req.file.filename}` : ""
  };

  await db.send(new PutCommand({
    TableName: TABLE_NAME,
    Item: item
  }));

  res.redirect("/");
};

exports.remove = async (req, res) => {
  await db.send(new DeleteCommand({
    TableName: TABLE_NAME,
    Key: { id: req.params.id }
  }));
  res.redirect("/");
};

exports.getById = async (req, res) => {
  const { id } = req.params;

  const result = await db.send(new GetCommand({
    TableName: TABLE_NAME,
    Key: { id }
  }));

  if (!result.Item) {
    return res.send("Không tìm thấy sản phẩm");
  }

  res.render("edit", { product: result.Item });
};
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;

  let updateExpression = "SET #n = :n, price = :p, quantity = :q";
  let expressionNames = { "#n": "name" };
  let expressionValues = {
    ":n": name,
    ":p": Number(price),
    ":q": Number(quantity)
  };

  if (req.file) {
    updateExpression += ", url_image = :img";
    expressionValues[":img"] = `/uploads/${req.file.filename}`;
  }

  await db.send(new UpdateCommand({
    TableName: TABLE_NAME,
    Key: { id },
    UpdateExpression: updateExpression,
    ExpressionAttributeNames: expressionNames,
    ExpressionAttributeValues: expressionValues
  }));

  res.redirect("/");
};
