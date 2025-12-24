const express = require("express"); // You missed this line
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/songs", require("./routes/songRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
