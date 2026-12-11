import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      trim: true,
      default: '',
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    displayName: {
      type: String,
      required: true,
      trim: true,
    },
    initial: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    preferredLocation: {
      type: String,
      enum: ['gurugram', 'himachal', ''],
      default: '',
    },
    mode: {
      type: String,
      enum: ['signin', 'signup'],
      default: 'signup',
    },
    lastSignedInAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.toAuthPayload = function toAuthPayload(modeOverride) {
  return {
    id: String(this._id),
    email: this.email,
    username: this.username || this.displayName,
    displayName: this.displayName,
    initial: this.initial,
    phone: this.phone || '',
    preferredLocation: this.preferredLocation || '',
    mode: modeOverride || this.mode || 'signin',
    signedInAt: (this.lastSignedInAt || this.createdAt || new Date()).toISOString(),
    createdAt: (this.createdAt || new Date()).toISOString(),
  };
};

export const User = mongoose.models.User || mongoose.model('User', userSchema);
