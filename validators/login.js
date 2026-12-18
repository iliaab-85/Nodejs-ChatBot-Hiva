const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
  phone: { type: "string", pattern: /^09\d{9}$/ },
};

const check = v.compile(schema);

module.exports = check;
