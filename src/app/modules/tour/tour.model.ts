import mongoose, { Schema } from "mongoose";
import { ITour, ITourType } from "./tour.interface";

const tourTypeSchema = new Schema<ITourType>(
   {
      name: { type: String, required: true, unique: true },
   },
   {
      timestamps: true,
      versionKey: true,
   }
);

export const TourType = mongoose.model<ITourType>("TourType", tourTypeSchema);
const TourSchema = new Schema<ITour>(
   {
      title: { type: String, required: true, trim: true },
      slug: { type: String, required: true, unique: true, lowercase: true },
      images: { type: String }, // if you want multiple images, change to [String]
      location: { type: String },
      costFrom: { type: Number, min: 0 },
      startDate: { type: Date },
      endDate: { type: Date },
      included: [{ type: String }],
      excluded: [{ type: String }],
      amenities: [{ type: String }],
      tourPlan: { type: [String] },
      maxGuest: { type: Number, min: 1 },
      minAge: { type: Number, min: 0 },
      division: { type: Schema.Types.ObjectId, ref: "Division", required: true },
      tourType: { type: Schema.Types.ObjectId, ref: "TourType", required: true },
   },
   { timestamps: true, versionKey: false }
);

export const Tour = mongoose.model<ITour>("Tour", TourSchema);
