const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, unique: true },
  password_hash: { type: String },
  role: { type: String, enum: ["admin", "agent", "user"], default: "user" },
  createdAt: { type: Date, default: new Date() },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password_hash")) return next();
  try {
    this.password_hash = await bcrypt.hash(this.password_hash, 12);
    next();
  } catch (err) {
    next(err);
  }
});

// userSchema.methods.checkHashedPassword = async function (
//   userInputPassword,
//   dbpassword
// ) {
//   console.log("----------------");
//   return await bcrypt.compare(userInputPassword, dbpassword);
// };

const User = mongoose.model("User", userSchema);

module.exports = User;
