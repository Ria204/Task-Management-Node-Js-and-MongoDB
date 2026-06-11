import express from "express";
import path from "path";
import router from "./app/routes/index.js";

const app = express();

const publicPath = path.resolve(__dirname, "../public");

//template engine
app.set("view engine", "ejs");

//to access views folder for rendering ejs file
app.set("views", path.join(__dirname, "app/views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//middleware for accessing css files
app.use(express.static(publicPath));

//Using the routes
app.use("/", router);


export default app;