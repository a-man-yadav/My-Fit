const Admin = require("../models/Admin")
const jwt = require("jsonwebtoken");
const generateToken = (AdminId) => {
    return jwt.sign({ id: AdminId }, process.env.JWT_SECRET, { expiresIn: '1d' });
}

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name, !email, !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await Admin.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exist" });
        }

        const admin = await Admin.create({ name, email, password });
        //password will be automatically hashed due to our hashing function in Admin pre.save

        const token = generateToken(admin._id);

        res.status(201).json({
            message: "User registered successfully",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
            },
            token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" })
        }

        const user = await Admin.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        if(!user.isAdmin){
            return res.status(400).json({message: "Not a Admin"});
        }



        const isMatch = await user.passwordComparator(password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user._id);

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
            token,
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Server error" });
    }
}

// exports.approveProgram = async (req, res) => {

// }

// exports.deleteProgram = async (req, res) => {

// }