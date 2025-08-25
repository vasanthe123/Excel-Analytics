import mongoose from "mongoose";

const DataSchema = new mongoose.Schema({}, { strict: false });
// strict:false lets us save any Excel column names without defining them first

const DataModel = mongoose.model("Data", DataSchema);

export default DataModel;
