console.log("blogRoutes loaded");
const express = require("express");

const {
  createBlog,
  getBlogs,
} = require("../controllers/blogController");

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Blog Route Working");
});

router.post("/", createBlog);
router.get("/", getBlogs);

module.exports = router;