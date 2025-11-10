import express from "express";
import { handleSQLQuery } from "../controllers/query.controller.js";

const router = express.Router();

router.post("/mysql-query", handleSQLQuery);

export default router;
