import express from "express";
import colors from "colors";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import connectDb from "./config/db.js";

import { graphqlHTTP } from "express-graphql";

import schema from "./schema/schema.js";

const port = process.env.PORT || 5000;
const app = express();

connectDb();

app.use(express.json());
app.use(cors());

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    graphiql: process.env.NODE_ENV !== "production",
  })
);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
