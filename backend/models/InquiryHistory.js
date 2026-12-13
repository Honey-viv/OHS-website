import mongoose from 'mongoose';

const inquiryHistorySchema = new mongoose.Schema(
  {
    inquiryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Inquiry',
      required: true,
    },
    action: {
      type: String,
      enum: [
        'created',
        'assigned',
        'status_changed',
        'priority_changed',
        'note_added',
        'resolved',
        'closed',
      ],
      required: true,
    },
    previousValue: {
      type: String,
      default: '',
    },
    newValue: {
      type: String,
      default: '',
    },
    actorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    actorName: {
      type: String,
      trim: true,
      default: 'System',
    },
    actorEmail: {
      type: String,
      trim: true,
      default: '',
    },
    actorRole: {
      type: String,
      trim: true,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

inquiryHistorySchema.index({ inquiryId: 1, createdAt: -1 });
inquiryHistorySchema.index({ createdAt: -1 });

export const InquiryHistory =
  mongoose.models.InquiryHistory || mongoose.model('InquiryHistory', inquiryHistorySchema);
