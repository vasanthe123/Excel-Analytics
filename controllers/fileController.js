// backend/controllers/fileController.js
import XLSX from "xlsx";
import File from "../models/FileModel.js";

// Upload Excel file
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const newFile = new File({
      filename: req.file.originalname,
      data: sheetData,
      uploadedBy: req.user._id,
    });

    await newFile.save();

    // Basic numeric column stats
    const numericColumn = Object.keys(sheetData[0] || {}).find(
      (col) => typeof sheetData[0][col] === "number"
    );

    let stats = {};
    if (numericColumn) {
      const values = sheetData
        .map((row) => row[numericColumn])
        .filter((v) => typeof v === "number");
      const sum = values.reduce((a, b) => a + b, 0);
      stats = {
        total: values.length,
        avg: (sum / values.length).toFixed(2),
        min: Math.min(...values),
        max: Math.max(...values),
        column: numericColumn,
      };
    }

    res.json({ message: "File uploaded & data saved", data: sheetData, stats });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all uploads of logged-in user
export const getMyUploads = async (req, res) => {
  try {
    const files = await File.find({ uploadedBy: req.user._id });
    res.json({ files });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch your uploaded files. Please try again." });
  }
};
