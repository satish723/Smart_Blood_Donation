import { Router } from "express";

import {
    registerHospital,
    loginHospital,
    logOutHospital
} from "../controllers/hospital.controller.js";

const router = Router();

router.route("/register").post(registerHospital);
router.route("/login").post(loginHospital);

export default router;