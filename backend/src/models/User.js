const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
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
    },
    // --- NEW FIELD ---
    phoneNumber: {
        type: String,
        required: false, // Set to true if you want to make it mandatory
        trim: true,
        maxlength: [20, 'Phone number cannot be longer than 20 characters']
    },
    // -----------------
    isAdmin: {
        type: Boolean,
        required: true,
        default: false,
    },
}, {
    timestamps: true,
});

// --- Schema Methods ---
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// --- Schema Middleware (Pre-Save Hook) ---
userSchema.pre('save', async function () { 
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});


const User = mongoose.model('User', userSchema);
module.exports = User;