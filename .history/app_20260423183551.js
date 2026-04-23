const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("public"));
app.use(express.json());

app.use(morgan("dev"));
app.use("/", require("./routes/viewRoutes"));
app.use("/api/auth", require("./modules/auth/auth.routes"));
app.use("/api/products", require("./modules/product/product.routes"));

app.use(require("./middleware/errorMiddleware"));


app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});