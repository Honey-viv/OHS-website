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
    resetOtpHash: {
      type: String,
      select: false,
      default: '',
    },
    resetOtpExpiresAt: {
      type: Date,
      select: false,
      default: null,
    },
    resetOtpAttempts: {
      type: Number,
      select: false,
      default: 0,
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
    role: {
      type: String,
      enum: ['customer', 'employee', 'branch_manager', 'super_admin'],
      default: 'customer',
    },
    branch: {
      type: String,
      enum: ['gurugram', 'una', 'all', ''],
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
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

userSchema.index({ role: 1, branch: 1, isActive: 1 });

userSchema.methods.toAuthPayload = function toAuthPayload(modeOverride, effectiveOverrides = {}) {
  return {
    id: String(this._id),
    email: this.email,
    username: this.username || this.displayName,
    displayName: this.displayName,
    initial: this.initial,
    phone: this.phone || '',
    preferredLocation: this.preferredLocation || '',
    role: effectiveOverrides.role || this.role || 'customer',
    branch: effectiveOverrides.branch !== undefined ? effectiveOverrides.branch : this.branch || '',
    isActive: this.isActive !== false,
    mode: modeOverride || this.mode || 'signin',
    signedInAt: (this.lastSignedInAt || this.createdAt || new Date()).toISOString(),
    createdAt: (this.createdAt || new Date()).toISOString(),
  };
};

export const User = mongoose.models.User || mongoose.model('User', userSchema);
