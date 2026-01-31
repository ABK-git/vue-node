require('dotenv').config();
const express = require('express');
const cors = require('cors');

// router 読み込み
const userRouter = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// user API
app.use('/api/user', userRouter);

app.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`);
});
