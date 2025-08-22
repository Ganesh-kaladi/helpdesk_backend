const Config = require("../model/configModel");
const catchAsync = require("../utils/catchAsync");

exports.getAllConfig = catchAsync(async (req, res, next) => {
  const config = await Config.find();
  res.status(200).json({
    status: "succes",
    data: {
      config,
    },
  });
});

// exports.getConfig = catchAsync(async (req, res, next) => {
//   const config = await Config.findById({_id:req.params.configId});
//   res.status(200).json({
//     status: "succes",
//     data: {
//       config,
//     },
//   });
// });

exports.createConfig = catchAsync(async (req, res, next) => {
  const config = await Config.create(req.body);
  res.status(200).json({
    status: "succes",
    data: {
      config,
    },
  });
});

exports.updateConfig = catchAsync(async (req, res, next) => {
  const config = await Config.findByIdAndUpdate(req.params.id, req.body, {
    runValidators: true,
    new: true,
  });
  res.status(200).json({
    status: "succes",
    data: {
      config,
    },
  });
});
