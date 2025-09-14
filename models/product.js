const db = require('../config/db')

class Product {
    static async  getAll() {
        const [row] = await db.query('SELECT *FROM users ')
        return row
    }

     static async create(name,email) {
    const [result] = await db.query(
      "INSERT INTO users (name, email) VALUES (?,?) ",
      [name,email]
    );
    return result.insertId;
  }
}

module.exports = Product