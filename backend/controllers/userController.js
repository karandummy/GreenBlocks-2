const User = require("../models/User");

// Register a new user
exports.registerUser = async (req, res) => {
  console.log("adbadfkhvsf vnm sbjhvc");
  try {
    const { walletAddress, name, email, role, organization } = req.body;
    // Check if user already exists
    let existingUser = await User.findOne({ walletAddress });
    if (existingUser) {
      return res.status(400).json({ error: "User already registered" });
    }

    // Create a new user
    const user = new User({
      walletAddress,
      name,
      email,
      role,
      organization,
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login with MetaMask (walletAddress)
exports.loginUser = async (req, res) => {
  try {
    console.log("login successful");
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: "Wallet address is required" });
    }

    let user = await User.findOne({ walletAddress });
    if (!user) {
      return res.status(404).json({ error: "User not found. Please register." });
    }

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
