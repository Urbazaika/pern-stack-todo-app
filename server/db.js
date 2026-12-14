const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    password: "123",
    host: "db",
    port: 5432,
    database: "authtodo"
});

module.exports = pool;