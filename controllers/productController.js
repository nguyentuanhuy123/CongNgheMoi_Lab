const s3 = require("../config/s3"); // [cite: 126, 138, 168]

// Mảng giả lập để lưu sản phẩm (Sử dụng thay cho Database trong demo)
let productsData = []; 

// Hàm bổ trợ để xóa ảnh trên S3 [cite: 169]
const deleteFileFromS3 = async (imageUrl) => {
    try {
        // Tách lấy phần 'key' từ URL của AWS [cite: 170]
        const key = imageUrl.split(".amazonaws.com/")[1]; 
        const params = {
            Bucket: process.env.S3_BUCKET || "nodejs-product-images-demo", // [cite: 172]
            Key: key // [cite: 173]
        };
        // Thực hiện lệnh xóa trên S3 bằng SDK v2 [cite: 175]
        await s3.deleteObject(params).promise(); 
    } catch (err) {
        console.error("Lỗi xóa file S3:", err.message);
        throw err;
    }
};

// Hiển thị trang danh sách sản phẩm
exports.renderProductsPage = async (req, res) => {
    try {
        const msg = req.query.success ? "Upload thành công lên S3!" : null;
        res.render("products", { 
            products: productsData, // [cite: 187]
            message: msg 
        }); 
    } catch (err) {
        res.status(500).send("Lỗi hiển thị: " + err.message);
    }
};

// Xử lý Upload sản phẩm mới [cite: 153]
exports.createProduct = async (req, res) => {
    try {
        if (!req.file) return res.status(400).send("Chưa chọn ảnh!");

        const product = {
            id: Date.now().toString(),
            name: req.body.name, // [cite: 156]
            price: req.body.price, // [cite: 157]
            image: req.file.location // [cite: 154, 158]
        };
        
        productsData.push(product); // [cite: 160]
        res.redirect("/products?success=true"); // [cite: 161]
    } catch (err) {
        res.status(500).send("Lỗi upload: " + err.message);
    }
};

// Xử lý Xóa sản phẩm [cite: 178, 181]
exports.handleDeleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const index = productsData.findIndex(p => p.id === productId); // [cite: 179]
        
        if (index !== -1) {
            // Xóa ảnh trên S3 trước khi xóa dữ liệu [cite: 166, 180]
            await deleteFileFromS3(productsData[index].image);
            productsData.splice(index, 1);
        }
        
        res.redirect("/products"); // [cite: 182]
    } catch (err) {
        res.status(500).send("Lỗi xóa: " + err.message);
    }
};