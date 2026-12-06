import { Request, Response } from "express";
import Provider from "../models/Provider";

export const getPendingProviders = async (
  req: Request,
  res: Response
) => {
  try {
    const providers = await Provider.find({
      verificationStatus: "Pending",
    }).populate("userId", "name email");

    res.status(200).json({
      success: true,
      providers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch providers",
    });
  }
};

export const updateProviderVerification = async (
  req: Request,
  res: Response
) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Approved or Rejected",
      });
    }

    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider application not found",
      });
    }

    provider.verificationStatus = status;
    await provider.save();

    res.status(200).json({
      success: true,
      message: `Provider ${status.toLowerCase()} successfully`,
      provider,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update verification",
    });
  }
};