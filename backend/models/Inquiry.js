import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    service: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    serviceId: {
      type: String,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 2000,
    },
    deskId: {
      type: String,
      trim: true,
      default: 'primary',
    },
    deskDisplay: {
      type: String,
      trim: true,
      default: '',
    },
    language: {
      type: String,
      trim: true,
      default: 'en',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    userEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    userDisplayName: {
      type: String,
      trim: true,
      default: '',
    },
    source: {
      type: String,
      enum: ['contact_form', 'service_link'],
      default: 'contact_form',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'resolved'],
      default: 'new',
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ userId: 1, createdAt: -1 });
inquirySchema.index({ status: 1, createdAt: -1 });

export const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
