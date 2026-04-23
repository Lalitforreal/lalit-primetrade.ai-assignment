const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", require("./modules/auth/auth.routes"));
app.use("/api/products", require("./modules/product/product.routes"));

app.use(require("./middleware/errorMiddleware"));
app.use((req, res, next) => {
  if (req.url.startsWith("GET /socket.io")) {
    return res.status(404).end();
  }
  next();
});

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});