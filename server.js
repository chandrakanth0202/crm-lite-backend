const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Import routes
const leadsRouter = require("./routes/leads");
app.use("/api/leads", leadsRouter);

// Root test route
app.get("/", (req, res) => {
  res.send("CRM Lite API is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
