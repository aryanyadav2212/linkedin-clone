import express from 'express'
import zod, { json } from 'zod'
import User  from '../db.ts'
import jwt from 'jsonwebtoken'
import {JWT_SECRET} from '../../config.ts'
import Profile from '../db.ts'
import mongoose from 'mongoose'

const router = express.Router()


const signupSchema = zod.object({
  name : zod.string(),
  email : zod.string().email(),
  pasword : zod.string()

})

router.post('/signup' , async(req,res)=>{
  const validInputs = signupSchema.safeParse(req.body)

  if(!validInputs){
    return res.json({
      message : "Incorrect Inputs"
    })

  const existingUser = await User.findOne({
    email : req.body.email
  })

  if (existingUser){
    return res.json({
      message : "Incorrect Inputs"
    })
  }

  const dbUser = await User.create(req.body)

  const userId = User._id
  const token = jwt.sign(
    userId , JWT_SECRET
  )

  res.json({
    message : "User created sucessfully",
    token : token
  })
}
})


router.post('/signin' , async(req,res) =>{
  const doUserExists = User.findOne({
    email : req.body.email ,
    password : req.body.password
  })
  if(!doUserExists){
    return  res.json({
      message : "User do not exists"
    })

  }
})

router.post('/profile' , async(req , res)=>{
// Banner ProfileImage fullname headline location college company about skills
  const Banner = req.body.Banner
  const ProfileImage = req.body.ProfileImage
  const fullname = req.body.fullname
  const headline = req.body.headline
  const location = req.body.location
  const college = req.body.college
  const company = req.body.company
  const about = req.body.about
  const skills = req.body.skills

  const profiledb = await Profile.create(req.body)

}

)

export default router