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
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const startServer = async () => {
  try {
    await connectDB();

    const configuredPort = process.env.PORT;
    const port = !configuredPort || configuredPort === "5000" ? 5001 : configuredPort;
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
