import express from  'express'
import UserRouter from ''
const router = express.Router()

router.use('/user' , UserRouter)

export default router