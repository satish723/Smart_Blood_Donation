
import { BloodRequest } from "../models/request.model.js";
import { Donor } from "../models/donor.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { sendEmail } from "../utils/sendEmail.js";

export const createBloodRequest = asyncHandler(async (req, res) => {
    const { bloodGroup, quantity } = req.body;
    const hospital = req.hospital;

    if (!bloodGroup) {
        throw new ApiError(400, "Blood group is required");
    }

    const requestedQuantity = Number(quantity || 1);

    if (!Number.isInteger(requestedQuantity) || requestedQuantity <= 0) {
        throw new ApiError(400, "Quantity must be a positive integer");
    }

    // Save the blood request
    const request = await BloodRequest.create({
        hospital: hospital._id,
        bloodGroup,
        quantity: requestedQuantity,
        location: hospital.location,
    });

    // Find donors with the same blood group
    const donors = await Donor.find({
        bloodGroup: bloodGroup,
    }).select("-password -refreshToken");

    console.log(`Matching donors found: ${donors.length}`);

    // Send emails to all matching donors
    const emailResults = await Promise.allSettled(
        donors.map((donor) =>
            sendEmail({
                to: donor.email,
                subject: "Urgent Blood Request - BloodLink",
                text: `Dear ${donor.name},

A hospital is urgently requesting ${bloodGroup} blood.

Hospital: ${hospital.name}
Quantity Needed: ${requestedQuantity} units
Location: ${hospital.location}

Please consider donating.

Thank you,
BloodLink`,
                html: `
                    <h2>Urgent Blood Request</h2>
                    <p>Dear <b>${donor.name}</b>,</p>
                    <p>A hospital urgently requires <b>${bloodGroup}</b> blood.</p>
                    <p><b>Hospital:</b> ${hospital.name}</p>
                    <p><b>Quantity:</b> ${requestedQuantity} units</p>
                    <p><b>Location:</b> ${hospital.location}</p>
                    <p>Please consider donating.</p>
                    <p>Thank you,<br/>BloodLink</p>
                `,
            })
        )
    );

    const emailsSent = emailResults.filter(
        (result) => result.status === "fulfilled"
    ).length;

    const emailsFailed = emailResults.length - emailsSent;

    console.log(`Emails sent: ${emailsSent}`);
    console.log(`Emails failed: ${emailsFailed}`);

    return res.status(201).json(
    new ApiResponse(
        201,
        {
            request,
            matchingDonors: donors.length,
            emailsSent,
            emailsFailed,
        },
        "Blood request created successfully"
    )
);
});
