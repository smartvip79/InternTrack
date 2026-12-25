const Application = require("../models/Application");

exports.createApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            status,
            applicationDate,
            interviewDate,
            jobLink
        } = req.body;

        if (!company?.trim() || !role?.trim()) {
            return res.status(400).json({
                message: "Company and role are required"
            });
        }

        const application = await Application.create({
            company,
            role,
            status,
            applicationDate,
            interviewDate,
            jobLink,
            userId: req.userId
        });

        return res.status(201).json({
            message: "Application created successfully",
            application
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

exports.getApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json(applications);

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};

exports.getApplication = async (req, res) => {
    try {
        const application = await Application.findOne({
            _id: req.params.id,
            userId: req.userId
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        return res.status(200).json(application);

    } catch (error) {
        return res.status(400).json({
            message: "Invalid application ID"
        });
    }
};
exports.updateApplication = async (req, res) => {
    try {
        const allowedFields = [
            "company",
            "role",
            "status",
            "applicationDate",
            "interviewDate",
            "jobLink"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const application =
            await Application.findOneAndUpdate(
                {
                    _id: req.params.id,
                    userId: req.userId
                },
                updates,
                { new: true, runValidators: true }
            );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        return res.status(200).json({
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

exports.deleteApplication = async (req, res) => {
    try {
        const application =
            await Application.findOneAndDelete({
                _id: req.params.id,
                userId: req.userId
            });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        return res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        return res.status(400).json({
            message: "Invalid application ID"
        });
    }
};