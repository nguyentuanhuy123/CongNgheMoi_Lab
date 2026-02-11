const bcrypt = require("bcrypt");
const userService = require("../services/user.service");

exports.showLogin = (req, res) => res.render("login");

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await userService.findByUsername(username);
  if (!user) return res.send("Sai tài khoản");
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Sai mật khẩu");

  req.session.user = { userId: user.userId, username: user.username, role: user.role };
  res.redirect("/");
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};

exports.showRegister = (req, res) => res.render("register");

exports.register = async (req, res) => {
  const { username, password, role } = req.body;

  const existingUser = await userService.findByUsername(username);
  if (existingUser) return res.send("Username đã tồn tại");

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await userService.createUser({ username, password: hashedPassword, role });

  res.redirect("/login");
};
