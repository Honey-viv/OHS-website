import mongoose from 'mongoose';

const internalNoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    authorName: {
      type: String,
      trim: true,
      default: '',
    },
    authorEmail: {
      type: String,
      trim: true,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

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
    branch: {
      type: String,
      enum: ['gurugram', 'una'],
      default: 'gurugram',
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
    userPhone: {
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
      enum: ['new', 'contacted', 'in_progress', 'resolved', 'closed'],
      default: 'new',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    internalNotes: {
      type: [internalNoteSchema],
      default: [],
    },
    contactedAt: {
      type: Date,
      default: null,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
    closedAt: {
      type: Date,
      default: null,
    },
    notificationSentAt: {
      type: Date,
      default: null,
    },
    notificationError: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ userId: 1, createdAt: -1 });
inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ branch: 1, status: 1, createdAt: -1 });
inquirySchema.index({ assignedTo: 1, status: 1, createdAt: -1 });
inquirySchema.index({ priority: 1, createdAt: -1 });

export const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
