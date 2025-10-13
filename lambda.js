const serverlessExpress = require('@vendia/serverless-express');
const app = require("./index.js");

exports.handler = serverlessExpress({ app });
