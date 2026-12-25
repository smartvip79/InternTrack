const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: [
            "Applied",
            "Interview",
            "Selected",
            "Rejected"
        ],
        default: "Applied"
    },
    applicationDate: {
        type: Date,
        default: Date.now
    },
    interviewDate: {
        type: Date
    },
    jobLink: {
        type: String,
        default: ""
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model(
    "Application",
    applicationSchema
);