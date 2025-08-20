const mysql = require('mysql2/promise');

const connectionConfig = {
  host: '127.0.0.1',
  user: 'root',
  password: '123456', 
  database: 'EXAMENfinal'
};

let pool;

const getConnection = async () => {
  if (pool) return pool;
  pool = await mysql.createPool(connectionConfig);
  return pool;
};

module.exports = { mysql, getConnection };
