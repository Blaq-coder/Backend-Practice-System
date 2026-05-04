const express = require("express");
const connectdb = require("./config/db");
const authRoutes = require("./routes/auth");
require("dotenv").config();
const app = express();

// Connect to the database
connectdb();
app.use(express.json());
app.get('/api', (req, res) => {
  res.send('API is working');
});
app.use("/auth", authRoutes);

const PORT =8001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
