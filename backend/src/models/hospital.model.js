
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const hospitalSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        location: {
            type: String,
            required: true
        },
        contactNumber: {
            type: String,
            required: true
        },
        password: {
            type: String,
            required: true
        },
        licenseNumber: {
            type: String,
            required: true,
            unique: true
        },
        token: {
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Hash password before saving
hospitalSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 8);
});

// Compare entered password with hashed password
hospitalSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

// Generate JWT
hospitalSchema.methods.generateAuthToken = function () {
    return jwt.sign(
        { _id: this._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

const Hospital = mongoose.model("Hospital", hospitalSchema);

export { Hospital };
