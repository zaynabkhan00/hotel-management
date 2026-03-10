const express = require("express");
const router = express.Router();
const { verifyToken, authorizeRoles } = require("../../Middleware/auth");
const bcrypt = require("bcrypt");
const userModel = require("../../Model/Admin/userSchema");
const jwt = require("jsonwebtoken");
const upload = require("../../Middleware/multerConfig");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, phoneNumber, address, idProof, preferences } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({
        message: "All Feilds Are Required"
      })
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) return res.status(400).send({
      message: "User Already Exists",
    });

    const hashpass = await bcrypt.hash(password, 10);
    const usercount = await userModel.countDocuments();
    const userrole = usercount == 0 ? "Admin" : "User"
    const userUser = new userModel({
      name,
      email,
      password: hashpass,
      status: "InActive",
      role: userrole,
      phoneNumber,
      address,
      idProof,
      preferences
    });

    await userUser.save();
    res.status(200).send({
      message: "User Added Successfully"
    })

  } catch (e) {
    res.status(400).send({
      message: "Error adding user"
    });
  }
});

// Admin Route to Add Staff (No Email - Direct Credential Display)
router.post("/add-staff", verifyToken, authorizeRoles('Admin'), async (req, res) => {
  try {
    const { name, email, password, role, phoneNumber, address } = req.body;

    if (!name || !email || !role || !password) {
      return res.status(400).send({ message: "Required fields: Name, Email, Role, Password" });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) return res.status(409).send({ message: "User with this email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStaff = new userModel({
      name,
      email,
      password: hashedPassword,
      role,
      status: "Active",
      phoneNumber,
      address
    });

    await newStaff.save();

    // Return credentials for Admin to share manually
    res.status(201).send({
      message: "Staff member added successfully",
      data: {
        id: newStaff._id,
        name: newStaff.name,
        email: newStaff.email,
        password: password, // Plain password for Admin to share
        role: newStaff.role
      }
    });

  } catch (e) {
    res.status(500).send({ message: "Failed to add staff", error: e.message });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExist = await userModel.findOne({ email });
    if (!userExist) return res.status(404).send({
      message: "User not found"
    })

    const isPassExist = await bcrypt.compare(password, userExist.password);
    if (!isPassExist) return res.status(401).send({
      message: "Invalid Credentials"
    });

    userExist.status = "Active";
    await userExist.save();

    const createToken = jwt.sign(
      {
        userId: userExist._id,
        userName: userExist.name,
        userEmail: userExist.email,
        userStatus: userExist.status,
        userRole: userExist.role
      },
      "USER_SECRET_KEY",
      { expiresIn: '2h' }
    );

    res.status(200).cookie("userToken", createToken, { httpOnly: true }).send({
      message: "Login Successful",
      createToken,
      name: userExist.name,
      email: userExist.email,
      status: userExist.status,
      role: userExist.role,
      _id: userExist._id,
      image: userExist.image,
    })
  }
  catch (e) {
    res.status(500).send({
      message: "Error adding user"
    });
  }
})


router.get('/getusers', verifyToken, authorizeRoles('Admin'), async (req, res) => {
  try {
    const users = await userModel.find();
    res.status(200).send({
      message: "Users fetched successfully",
      data: users
    })
  }
  catch (e) {
    res.status(500).send({
      message: "Error fetching users"
    })
  }
})

router.delete('/deleteuser/:id', verifyToken, authorizeRoles('Admin'), async (req, res) => {
  try {
    const userdata = await userModel.findByIdAndDelete(req.params.id);

    res.status(200).send({
      message: "User deleted successfully",
    })
  }
  catch (e) {
    res.status(500).send({
      message: "Error deleting users"
    })
  }
});


router.get('/countuser', async (req, res) => {
  try {
    const totaluser = await userModel.countDocuments();
    res.status(200).send({
      message: "user successfully totaled",
      data: totaluser
    })
  }
  catch (e) {
    res.status(400).send({
      message: "user not found"
    })
  }
});


router.get('/finduser/:id', async (req, res) => {
  try {
    const finduser = await userModel.findById(req.params.id)
    res.status(200).send({
      message: "user fetched successfully",
      data: finduser
    })
  }
  catch (e) {
    res.status(400).send({
      failed: "user not fetched"
    })
  }
})


router.put('/updateuser/:id', verifyToken, authorizeRoles('Admin'), async (req, res) => {
  try {
    const { name, email, password, phoneNumber, address, idProof, preferences, role, status } = req.body;
    const updateData = { name, email, phoneNumber, address, idProof, preferences, role, status };
    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      const hashpass = await bcrypt.hash(password, salt);
      updateData.password = hashpass;
    }

    const updateuser = await userModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    // Real-time role update notification
    const io = req.app.get('io');
    if (io) {
      io.emit('active-user-role-updated', {
        userId: req.params.id,
        role: updateuser.role,
        name: updateuser.name
      });
    }

    res.status(200).send({
      message: "User updated successfully",
      data: updateuser
    });
  }
  catch (e) {
    res.status(400).send({
      message: "User not updated",
      error: e.message
    });
  }
});

// New endpoint for profile updates with image upload
router.put('/updateprofile/:id', upload.single('profileImage'), async (req, res) => {
  try {
    if (req.params.id === 'null' || !req.params.id) {
      return res.status(400).send({ message: "Invalid User ID" });
    }

    const { name, email, phoneNumber, address, password, dietary, comfort } = req.body;

    const updateData = { name, email, phoneNumber, address };

    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    // Handle preferences if they exist (for guests)
    if (dietary || comfort) {
      try {
        updateData.preferences = JSON.stringify({
          dietary: typeof dietary === 'string' ? JSON.parse(dietary || '[]') : (dietary || []),
          comfort: typeof comfort === 'string' ? JSON.parse(comfort || '[]') : (comfort || [])
        });
      } catch (e) {
        // Fallback or ignore if parsing fails
      }
    }

    if (req.file) {
      updateData.image = `/uploads/profiles/${req.file.filename}`;
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.status(200).send({
      message: "Profile updated successfully",
      data: updatedUser
    });
  } catch (e) {
    res.status(400).send({
      message: "Profile not updated",
      error: e.message
    });
  }
});

// Endpoint to delete profile picture
router.delete('/deleteprofileimage/:id', async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);

    if (user && user.image) {
      const imagePath = path.join(__dirname, '../../uploads/profiles', path.basename(user.image));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }

      user.image = null;
      await user.save();

      res.status(200).send({
        message: "Profile picture deleted successfully"
      });
    } else {
      res.status(404).send({
        message: "No profile picture found"
      });
    }
  } catch (e) {
    res.status(400).send({
      message: "Error deleting profile picture",
      error: e.message
    });
  }
});

// Fetch all staff members for task assignment
router.get('/getstaff', async (req, res) => {
  try {
    const staff = await userModel.find({ role: { $in: ['Staff', 'Admin'] } }, 'name email role');
    res.status(200).send({
      success: "Staff directory manifested",
      data: staff
    });
  } catch (e) {
    res.status(500).send({
      message: "Directory access failure",
      error: e.message
    });
  }
});

// ============ PASSWORD RESET ENDPOINTS ============

const { sendPasswordResetOTP } = require('../../Middleware/emailConfig');
const crypto = require('crypto');

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// POST /users/forgot-password - Send OTP to user's email
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).send({ message: "Email is required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({ message: "No account found with this email" });
    }

    // Generate OTP and hash it for storage
    const otp = generateOTP();
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    // Set token and expiry (15 minutes)
    user.resetPasswordToken = hashedOTP;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    // Send OTP via email
    const emailSent = await sendPasswordResetOTP(email, user.name, otp);

    if (!emailSent) {
      return res.status(500).send({ message: "Failed to send OTP email. Please try again." });
    }

    res.status(200).send({
      message: "OTP sent to your email address",
      email: email
    });

  } catch (e) {
    res.status(500).send({ message: "Error processing request", error: e.message });
  }
});

// POST /users/verify-otp - Verify the OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).send({ message: "Email and OTP are required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    // Check if token exists and is not expired
    if (!user.resetPasswordToken || !user.resetPasswordExpires) {
      return res.status(400).send({ message: "No password reset request found. Please request a new OTP." });
    }

    if (Date.now() > user.resetPasswordExpires) {
      return res.status(400).send({ message: "OTP has expired. Please request a new one." });
    }

    // Verify OTP
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
    if (hashedOTP !== user.resetPasswordToken) {
      return res.status(400).send({ message: "Invalid OTP. Please try again." });
    }

    res.status(200).send({ message: "OTP verified successfully" });

  } catch (e) {
    res.status(500).send({ message: "Error verifying OTP", error: e.message });
  }
});

// POST /users/reset-password - Reset password with verified OTP
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).send({ message: "Email, OTP, and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).send({ message: "Password must be at least 6 characters" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    // Verify OTP again
    if (!user.resetPasswordToken || !user.resetPasswordExpires) {
      return res.status(400).send({ message: "No password reset request found" });
    }

    if (Date.now() > user.resetPasswordExpires) {
      return res.status(400).send({ message: "OTP has expired. Please request a new one." });
    }

    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
    if (hashedOTP !== user.resetPasswordToken) {
      return res.status(400).send({ message: "Invalid OTP" });
    }

    // Hash new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res.status(200).send({ message: "Password reset successfully. You can now login with your new password." });

  } catch (e) {
    res.status(500).send({ message: "Error resetting password", error: e.message });
  }
});

module.exports = router;

