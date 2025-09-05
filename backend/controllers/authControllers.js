const User = require("../models/User");
const jwt = require("jsonwebtoken");  

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};  //not understood


//SIGNUP Controller
exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name, !email, !password) { 
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exist" });
        }

        const user = await User.create({ name, email, password });
        //password will be automatically hashed due to our hashing function in user pre.save

        const token = generateToken(user._id);

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
            token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

//LOGIN Controller
exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: "Email and password are required"})
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message : "Invalid credentials"});
        } 

        const isMatch = await user.passwordComparator(password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"});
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
    } catch (error){
        console.error(error)
        res.status(500).json({message: "Server error"});
    }
}; 