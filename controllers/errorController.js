module.exports = (err, req, res, next) => {
  // console.log(err);
  // console.log(err.message);
  // console.log(err.stack);
  res.status(400).json({
    status: "fail",
    message: err.message,
    name: err.name,
  });
};
