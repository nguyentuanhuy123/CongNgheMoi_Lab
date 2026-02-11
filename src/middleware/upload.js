const multer = require("multer");

const storage = multer.diskStorage({
  destination: "src/public/uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

module.exports = multer({ storage });
