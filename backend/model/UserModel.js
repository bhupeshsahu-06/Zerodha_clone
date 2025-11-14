const { model } = require("mongoose");

const { userSchema } = require("../schemas/UserSchema");

const userModel = new model("User",userSchema);

module.exports = {userModel};