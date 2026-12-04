
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Donor } from "../models/donor.model.js";
import { ApiError } from "../utils/apiError.js";

export const registerDonor = asyncHandler(async (req, res) => {
  

    const {
        name,
        email,
        age,
        bloodGroup,
        location,
        contactNumber,
        password
    } = req.body;


    if (!name || !email || !age || !bloodGroup || !location || !contactNumber || !password) {
        throw new ApiError(400, "All fields are required");
    }

    const existingDonor = await Donor.findOne({ email });

    if (existingDonor) {
        throw new ApiError(409, "Donor with this email already exists");
    }

    const donor = await Donor.create({
        name,
        email,
        age,
        bloodGroup,
        location,
        contactNumber,
        password
    });


    res.status(201).json(
        new ApiResponse(
            201,
            "Donor registered successfully",
            { donor }
        )
    );
});


export const loginDonor = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const donor = await Donor.findOne({ email });

    if (!donor || !(await donor.comparePassword(password))) {
        throw new ApiError(401, "Invalid email or password");
    }

    const token = donor.generateAuthToken();

    donor.token = token;
    await donor.save();

    const donorData = donor.toObject();

    delete donorData.password;
    delete donorData.token;
    delete donorData.refreshToken;

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none"
    };

    res.status(200)
        .cookie("token", token, options)
        .json(
            new ApiResponse(
                200,
                {
                    donor: donorData,
                    token
                },
                "Donor logged in successfully"
            )
        );
});


export const logOutDonor = asyncHandler(async (req, res) => {
    const donor = req.donor;

    donor.token = null;
    await donor.save();

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none"
    };

    res.status(200)
        .clearCookie("token", options)
        .json(
            new ApiResponse(200, "Donor logged out successfully")
        );
});
