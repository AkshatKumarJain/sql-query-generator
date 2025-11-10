import express from "express";
import "dotenv/config.js"
import router from "./routes/query.route.js";

const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());
app.use("/api/sql", router);

app.listen(port, () => {
    console.log(`The server is running at port: ${port}.`)
});
