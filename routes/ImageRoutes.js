import express from 'express'
import {generateImage} from '../controllers/ImageController.js'
import userAuth from '../middlewares/auth.js';

const imageRouter = express.Router()

imageRouter.post('/generate', userAuth,generateImage)

export default imageRouter;

// http://localhost:3000/api/image/generate