const { v4: uuidv4 } = require("uuid");
const db = require("../services/dynamodb.service");
const { ScanCommand, PutCommand, GetCommand, UpdateCommand, DeleteCommand } = require("@aws-sdk/lib-dynamodb");

const TABLE_NAME = process.env.TABLE_CATEGORIES;

exports.getAll = async (req, res) => {
  const data = await db.send(new ScanCommand({ TableName: TABLE_NAME }));
  res.render("category/index", { categories: data.Items || [], user: req.session.user });
};

exports.showAddForm = (req, res) => {
  res.render("category/add", { user: req.session.user });
};

exports.add = async (req, res) => {
  const { name, description } = req.body;
  const item = { categoryId: uuidv4(), name, description };
  await db.send(new PutCommand({ TableName: TABLE_NAME, Item: item }));
  res.redirect("/categories");
};

exports.showEditForm = async (req, res) => {
  const { id } = req.params;
  const result = await db.send(new GetCommand({ TableName: TABLE_NAME, Key: { categoryId: id } }));
  if (!result.Item) return res.send("Không tìm thấy category");
  res.render("category/edit", { category: result.Item, user: req.session.user });
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  await db.send(new UpdateCommand({
    TableName: TABLE_NAME,
    Key: { categoryId: id },
    UpdateExpression: "SET #n = :name, description = :desc",
    ExpressionAttributeNames: { "#n": "name" },
    ExpressionAttributeValues: { ":name": name, ":desc": description }
  }));
  res.redirect("/categories");
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await db.send(new DeleteCommand({ TableName: TABLE_NAME, Key: { categoryId: id } }));
  res.redirect("/categories");
};
