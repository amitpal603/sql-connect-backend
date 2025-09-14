const sql = require('mysql2/promise')
require('dotenv').config()

const password = process.env.MYSQL_PASSWORD
const pool = sql.createPool({
     host: "localhost",       // your host
    user: "root",            // your MySQL user
  password: `${password}`,    // your MySQL password
  database: "product"
})

module.exports = pool