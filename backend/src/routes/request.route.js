
import { Router } from "express";
import { verifyJWTHospital } from "../middlewares/auth.middleware.js";
import { createBloodRequest } from "../controllers/request.controller.js";

const router = Router();

router.post("/", verifyJWTHospital, createBloodRequest);

export default router;
