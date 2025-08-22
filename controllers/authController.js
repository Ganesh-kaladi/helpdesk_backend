const User = require("../model/userModel");
const jwt = require("jsonwebtoken");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const bcrypt = require("bcrypt");

const sendJwtToken = async (id) => {
  const token = await jwt.sign({ id }, "sjbhcbhbduibv", {
    expiresIn: 60 * 60,
  });
  return token;
};

const checkHasPassword = async (password, db_password) => {
  return await bcrypt.compare(password, db_password);
};

exports.authentication = catchAsync(async (req, res, next) => {
  if (!req.headers.authorization) {
    return next(new AppError("please login", 401));
  }
  const token = req.headers.authorization.split(" ");

  const decode = await jwt.verify(token[1], "sjbhcbhbduibv");
  const user = await User.findById({ _id: decode.id });
  req.user = user;
  next();
});

exports.authorizationRoles = (roles) => {
  return (req, res, next) => {
    if (req.user.role !== roles) {
      return next(
        new AppError("you don't have permission for this action", 404)
      );
    }
    next();
  };
};

exports.signUp = catchAsync(async (req, res, next) => {
  const { email, password_hash, name } = req.body;
  const user = await User.create({ email, password_hash, name });
  const token = await sendJwtToken(user._id);
  res.status(200).json({
    status: "success",
    data: {
      token,
      user,
    },
  });
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new AppError("please provide email and password", 400));
  }
  const user = await User.findOne({ email });

  let db_password = "";
  if (!user) {
    return next(new AppError("user and password are incorrect.", 400));
  }

  db_password = user.password_hash;

  if (!user || !(await checkHasPassword(password, db_password))) {
    return next(new AppError("user and password are incorrect.", 400));
  }
  const token = await sendJwtToken(user._id);
  res.status(200).json({
    status: "success",
    data: {
      token,
    },
  });
});

exports.getMe = catchAsync(async (req, res, next) => {
  const user = await User.findById({ _id: req.user._id });
  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});
