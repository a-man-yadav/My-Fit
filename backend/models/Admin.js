const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        validate:{
            validator: function (value) {
            return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(value);
        },
        message: "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character.",
        }
    },

    isAdmin:{
        type:Boolean,
        default:true,
    }
}, {timestamps:true})

adminSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10); 
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Method to compare passwords
adminSchema.methods.passwordComparator = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

const Admin = mongoose.model("Admin", adminSchema)

module.exports = Admin