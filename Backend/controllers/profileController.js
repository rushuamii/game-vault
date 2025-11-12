import userModel from "../Models/authModel.js"; 


const protect = (req, res, next) => {

    req.user = { id: 'MOCK_USER_ID_12345' }; 
    next();
};


const getProfile = async (req, res) => {
    try {
        
        const user = await userModel.findById(req.user.id).select('-password -verificationToken');

        if (user) {
           
            res.status(200).json({
                name: user.name,
                email: user.email,
                phone: user.phone, // Included optional field
                address: user.address, // Included optional field
                avatar: user.avatar,
                verified: user.verified,
                id: user._id,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({ message: 'Server error during fetch' });
    }
};

/**
 * @desc    Update user profile details (name, phone, address, etc.)
 * @route   PUT /api/users/profile
 * @access  Private
 */
const updateProfile = async (req, res) => {
    // Destructure fields that the user is allowed to update.
    const { name, phone, address } = req.body;

    try {
        const user = await userModel.findById(req.user.id);

        if (user) {
            // Update fields. Note: email is NOT updated here as it's typically tied to auth.
            user.name = name || user.name;
            user.phone = phone !== undefined ? phone : user.phone; // Allows setting to an empty string
            user.address = address !== undefined ? address : user.address; // Allows setting to an empty string

            // Save the updated document back to MongoDB
            const updatedUser = await user.save();

            // Respond with the newly updated profile data
            res.status(200).json({
                message: 'Profile updated successfully',
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                address: updatedUser.address,
                avatar: updatedUser.avatar,
                verified: updatedUser.verified,
                id: updatedUser._id,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        // MongoDB validation errors (e.g., if we tried to update a unique field) would be caught here
        res.status(400).json({ message: 'Failed to update profile', error: error.message });
    }
};

export { protect, getProfile, updateProfile };
