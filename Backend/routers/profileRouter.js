import express from 'express';

import { protect, getProfile, updateProfile } from '../controllers/profileController.js'; 

const profilerouter = express.Router();


profilerouter
  .route('/profile')
  .get(protect, getProfile)
  .put(protect, updateProfile);



export default profilerouter;
