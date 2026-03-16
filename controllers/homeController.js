exports.getHome = (req, res) => {
    res.render("home", {
        message: "Hello from AWS Elastic Beanstalk! ✅"
    });
};