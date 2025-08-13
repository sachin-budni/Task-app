const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'your_db_name',
  driver: 'msnodesqlv8',
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(() => console.log('✅ Connected to SQL Server with Windows Authentication'))
  .catch(err => console.error('❌ SQL error:', err));

module.exports = sql;