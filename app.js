const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const authRoutes = require('./routes/auth.routes');
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true, // if you're sending cookies/auth headers
}));
app.use(express.json());
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});