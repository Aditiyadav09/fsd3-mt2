const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/complaints", require("./routes/complaint.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

const startServer = async () => {
  try {
    await connectDB();

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
