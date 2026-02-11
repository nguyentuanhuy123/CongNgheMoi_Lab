const db = require("../services/dynamodb.service");
const { v4: uuidv4 } = require("uuid");
const { ScanCommand, PutCommand, GetCommand, UpdateCommand } = require("@aws-sdk/lib-dynamodb");
const categoryService = require("../services/category.service");

const TABLE = "Products";
const LOG_TABLE = "ProductLogs";

exports.getAll = async (req, res) => {
  const data = await db.send(new ScanCommand({ TableName: TABLE }));
  const products = (data.Items || []).filter(p => !p.isDeleted);

  const categories = await categoryService.getAll();
  const categoryMap = {};
  categories.forEach(c => categoryMap[c.categoryId] = c.name);

  const productsWithCategory = products.map(p => ({
    ...p,
    categoryName: categoryMap[p.categoryId] || "N/A"
  }));

  res.render("index", { user: req.session.user, products: productsWithCategory });
};

exports.showAddForm = async (req, res) => {
  const categories = await categoryService.getAll();
  res.render("add", { user: req.session.user, categories });
};

exports.create = async (req, res) => {
  const item = {
    id: uuidv4(),
    name: req.body.name,
    price: Number(req.body.price),
    quantity: Number(req.body.quantity),
    categoryId: req.body.categoryId,
    url_image: req.file ? `/uploads/${req.file.filename}` : "",
    isDeleted: false,
    createdAt: new Date().toISOString()
  };

  await db.send(new PutCommand({ TableName: TABLE, Item: item }));

  await db.send(new PutCommand({
    TableName: LOG_TABLE,
    Item: {
      logId: uuidv4(),
      productId: item.id,
      action: "CREATE",
      userId: req.session.user.userId,
      time: new Date().toISOString()
    }
  }));

  res.redirect("/");
};

exports.showEditForm = async (req, res) => {
  const { id } = req.params;
  const result = await db.send(new GetCommand({ TableName: TABLE, Key: { id } }));
  if (!result.Item) return res.send("Không tìm thấy sản phẩm");

  const categories = await categoryService.getAll();
  res.render("edit", { user: req.session.user, product: result.Item, categories });
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, price, quantity, categoryId } = req.body;

  let updateExpression = "SET #n = :n, price = :p, quantity = :q, categoryId = :c";
  let expressionNames = { "#n": "name" };
  let expressionValues = { ":n": name, ":p": Number(price), ":q": Number(quantity), ":c": categoryId };

  if (req.file) {
    updateExpression += ", url_image = :img";
    expressionValues[":img"] = `/uploads/${req.file.filename}`;
  }

  await db.send(new UpdateCommand({
    TableName: TABLE,
    Key: { id },
    UpdateExpression: updateExpression,
    ExpressionAttributeNames: expressionNames,
    ExpressionAttributeValues: expressionValues
  }));

  await db.send(new PutCommand({
    TableName: LOG_TABLE,
    Item: {
      logId: uuidv4(),
      productId: id,
      action: "UPDATE",
      userId: req.session.user.userId,
      time: new Date().toISOString()
    }
  }));

  res.redirect("/");
};
exports.remove = async (req, res) => {
  const { id } = req.params;

  await db.send(new UpdateCommand({
    TableName: TABLE,
    Key: { id },
    UpdateExpression: "SET isDeleted = :d",
    ExpressionAttributeValues: { ":d": true }
  }));

  await db.send(new PutCommand({
    TableName: LOG_TABLE,
    Item: {
      logId: uuidv4(),
      productId: id,
      action: "DELETE",
      userId: req.session.user.userId,
      time: new Date().toISOString()
    }
  }));

  res.redirect("/");
};
