const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost",
  user: "marinbrutederemur",
  database: "pepper_inventory",
  port: 5432,
});