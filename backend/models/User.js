const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const normalizeRole = (value) => {
  const normalized = String(value || '').trim();
  const roleMap = {
    admin: 'admin',
    administrator: 'Administrator',
    manager: 'manager',
    employee: 'employee',
    viewer: 'viewer',
    'production manager': 'Production Manager',
    'production worker': 'Production Worker',
    'sales manager': 'Sales Manager',
    'sales executive': 'Sales Executive',
    'inventory staff': 'Inventory Staff',
    'purchase staff': 'Purchase Staff',
    'crm executive': 'CRM Executive',
    'accounts staff': 'Accounts Staff',
    'dispatch staff': 'Dispatch Staff',
  };

  return roleMap[normalized.toLowerCase()] || normalized || 'employee';
};

const normalizeStatus = (value) => {
  const normalized = String(value || '').trim();
  const statusMap = {
    active: 'active',
    inactive: 'inactive',
    pending: 'pending',
  };

  return statusMap[normalized.toLowerCase()] || normalized.toLowerCase() || 'pending';
};

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: [
        'admin',
        'manager',
        'employee',
        'viewer',
        'Administrator',
        'Production Manager',
        'Production Worker',
        'Sales Manager',
        'Sales Executive',
        'Inventory Staff',
        'Purchase Staff',
        'CRM Executive',
        'Accounts Staff',
        'Dispatch Staff',
      ],
      default: 'employee',
      set: normalizeRole,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
    },
    department: {
      type: String,
      default: 'Production',
      trim: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    accessLevel: {
      type: String,
      enum: ['Full Access', 'Department Access', 'Limited Access', 'Restricted'],
      default: 'Restricted',
    },
    userCode: {
      type: String,
      trim: true,
      sparse: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'pending'],
      default: 'pending',
      set: normalizeStatus,
    },
    rememberMe: {
      type: Boolean,
      default: false,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    lastActive: {
      type: String,
      default: 'Never signed in',
      trim: true,
    },
    joined: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
