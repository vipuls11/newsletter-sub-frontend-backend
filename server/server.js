const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/subscribe", require("./routes/subscribe"));

const PORT = process.env.PORT || 50002;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
