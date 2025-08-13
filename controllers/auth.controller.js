const sql = require('../models/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { username, email, password, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await sql.query`
      INSERT INTO Users (username, email, password, role)
      VALUES (${username}, ${email}, ${hashedPassword}, ${role || 'user'})
    `;
    res.status(201).send({ message: 'User registered' });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await sql.query`SELECT * FROM Users WHERE email = ${email}`;
    const user = result.recordset[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.send({ token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};