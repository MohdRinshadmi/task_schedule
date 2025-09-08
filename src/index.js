import express from "express";
import bodyParser from "body-parser";
import errorHandler from "./helper/errorHandler.js";
import router from "./route/route.js";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json()); // for parsing application/json

app.use(bodyParser.json());

app.use(
  cors({
    origin: "*",
  })
);

app.use("/", router);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`); // Updated to use PORT from environment variables
});
