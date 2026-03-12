const SubjectModel = require("../models/index");
const Controller = {};

Controller.get = async (req, res) => {
  try {
    const subjects = await SubjectModel.getSubjects();
    return res.render("index", { subjects }); // truyền thông tin của các subject đã lấy vào file index.ejs
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subjects");
  }
};

Controller.getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await SubjectModel.getOneSubject(id);
    if (subject) {
      return res.render("edit", { subject });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subject");
  }
};
// method post sẽ thực hiện tạo mới một subject
Controller.post = async (req, res) => {
  /**
   * Bước 1: Validate dữ liệu trước khi tạo mới subject
   * Bước 2: Nếu dữ liệu không hợp lệ thì trả về lỗi
   * Bước 3: Nếu dữ liệu hợp lệ thì thực hiện tạo mới subject bằng method createSubject của SubjectModel mà ta đã tạo
   * Bước 4: Trả về thông báo tạo mới subject thành công
   * Bước 5: Xử lý lỗi nếu có
   */
  const errors = validatePayload(req.body);
  if (errors) {
    res.send(errors.join(", "));
  }
  const { name, type, semester, faculty } = req.body; // lấy thông tin của subject từ request.body
  const image = req.file; // lấy file ảnh từ request.file
  try {
    const imageUrl = await uploadFile(image); // thực hiện upload file ảnh lên S3 và lấy url của file ảnh bằng function đã viết trong file aws-helper.js
    const subject = await SubjectModel.createSubject({
      name,
      type,
      semester,
      faculty,
      image: imageUrl,
    });

    console.log("Subject created", subject);
    res.redirect("/subjects"); // sau khi tạo mới subject thành công thì chuyển hướng về trang danh sách các subject
  } catch (error) {
    res.status(500).send("Error creating subject");
  }
};
module.exports = Controller;