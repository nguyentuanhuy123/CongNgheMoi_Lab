const express = require('express');
const session = require('express-session');

const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false
}));

app.use('/', require('./routes/auth.routes'));
app.use('/', require('./routes/product.routes'));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
