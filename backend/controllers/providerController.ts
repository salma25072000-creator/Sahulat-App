
import { Request, Response } from "express";
import Provider from "../models/Provider";
import { AuthRequest } from "../middleware/authMiddleware";

export const applyForVerification = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { category, experience, description, serviceAreas } = req.body;

    if (!category || experience === undefined || !description || !serviceAreas) {
      return res.status(400).json({
        success: false,
        message: "All provider details are required",
      });
    }

    const existing = await Provider.findOne({ userId: req.user?.id });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Provider application already exists",
      });
    }

    const provider = await Provider.create({
      userId: req.user?.id,
      category,
      experience,
      description,
      serviceAreas,
      documents: [],
      verificationStatus: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Provider application submitted",
      provider,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Provider application failed",
    });
  }
};
