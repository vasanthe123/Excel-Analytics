import User from "../models/UserModel.js";
import File from "../models/FileModel.js"; // Assuming you have a model for uploaded files

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // exclude passwords
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a user
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    await User.findByIdAndDelete(userId);
    // Optionally, delete all files uploaded by this user
    await File.deleteMany({ uploadedBy: userId });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all uploaded files
export const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().populate("uploadedBy", "email"); // populate uploader email
    res.json({ files });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
