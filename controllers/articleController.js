const Article = require("../model/articleModel");
const catchAsync = require("../utils/catchAsync");

exports.getAllArticles = catchAsync(async (req, res, next) => {
  const kb = await Article.find();
  res.status(200).json({
    status: "succes",
    data: {
      kb,
    },
  });
});

exports.getArticle = catchAsync(async (req, res, next) => {
  const kb = await Article.findById(req.params.id);
  res.status(200).json({
    status: "succes",
    data: {
      kb,
    },
  });
});

exports.createArticle = catchAsync(async (req, res, next) => {
  const { title, body, status, tags } = req.body;
  const tagArray = tags.split(",");
  const trimedArry = tagArray.map((el) => el.trim());
  const kb = await Article.create({ title, body, status, tags: trimedArry });
  res.status(200).json({
    status: "succes",
    data: {
      kb,
    },
  });
});

exports.updateArticle = catchAsync(async (req, res, next) => {
  const { title, body, status, tags } = req.body;

  const tagArray = tags.split(",");
  const trimedArry = tagArray.map((el) => el.trim());
  req.body.tags = trimedArry;

  const kb = await Article.findByIdAndUpdate(
    req.params.id,
    { title, body, status, tags: trimedArry },
    {
      runValidators: true,
      new: true,
    }
  );

  res.status(200).json({
    status: "succes",
    data: {
      kb,
    },
  });
});

exports.deleteArticle = catchAsync(async (req, res, next) => {
  const kb = await Article.findByIdAndDelete(req.params.id);
  res.status(204).json({
    status: "succes",
    data: {
      kb,
    },
  });
});
