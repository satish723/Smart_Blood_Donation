
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Hospital } from "../models/hospital.model.js";
import { ApiError } from "../utils/apiError.js";

export const registerHospital = asyncHandler(async (req, res) => {
    const {
        name,
        email,
        location,
        contactNumber,
        password,
        licenseNumber
    } = req.body;

    if (
        !name ||
        !email ||
        !location ||
        !contactNumber ||
        !password ||
        !licenseNumber
    ) {
        throw new ApiError(400, "All fields are required");
    }

    const existingHospital = await Hospital.findOne({
        $or: [
            { email },
            { licenseNumber }
        ]
    });

    if (existingHospital) {
        if (existingHospital.email === email) {
            throw new ApiError(409, "Hospital with this email already exists");
        }

        throw new ApiError(409, "Hospital with this license number already exists");
    }

    const hospital = await Hospital.create({
        name,
        email,
        location,
        contactNumber,
        password,
        licenseNumber
    });

    const hospitalData = hospital.toObject();

    delete hospitalData.password;
    delete hospitalData.token;

    res.status(201).json(
        new ApiResponse(
            201,
            "Hospital registered successfully",
            { hospital: hospitalData }
        )
    );
});



export const loginHospital = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const hospital = await Hospital.findOne({ email });

    if (!hospital || !(await hospital.comparePassword(password))) {
        throw new ApiError(401, "Invalid email or password");
    }

    const token = hospital.generateAuthToken();

    hospital.token = token;
    await hospital.save();

    const hospitalData = hospital.toObject();

    delete hospitalData.password;
    delete hospitalData.token;
    delete hospitalData.refreshToken;

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none"
    };

    res.status(200)
        .cookie("hospitalToken", token, options)
        .json(
            new ApiResponse(
                200,
                {
                    hospital: hospitalData,
                    token
                },
                "Hospital logged in successfully"
            )
        );
});



export const logOutHospital = asyncHandler(async (req, res) => {
    const hospital = req.hospital;

    if (!hospital) {
        throw new ApiError(401, "Hospital not authenticated");
    }

    hospital.token = null;
    await hospital.save();

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    };

    res.status(200)
        .clearCookie("hospitalToken", options)
        .json(
            new ApiResponse(
                200,
                "Hospital logged out successfully"
            )
        );
});
