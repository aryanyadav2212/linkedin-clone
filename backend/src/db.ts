import mongoose from 'mongoose'
import { string } from 'zod'
import { maxLength, minLength, required } from 'zod/mini'

mongoose.connect(URL)
  .then(() => console.log("Mongodb connected succesfully") )
  .catch((error) =>{
    console.error('Error connecting to MongoDB' , error.message)
  })

const UserSchema = new mongoose.Schema({
  name: {
    type : String,
    required : true,
    minLength : 3,
    maxLength : 30
  }
  ,
  email: {
    type : String,
    required: true,
    unique : true , 
  },
  password : {
    type : String,
    required : true,
    minLength : 6
  }
})

// Banner ProfileImage fullname headline location college company about skills


const ProfileSchema = new mongoose.Schema({
  banner : {
    type : String
  },
  profileImage : {
    type : String
  },
  fullName : {
    type : string,
    required : true
  },
  headline : {
    type : string,
    required : true
  },
  location : {
    type : string,
    required : true
  },
  college : {
    type : string,
  },
  company : {
    type : string,
  },
  about : {
    type : string,
  },
  skills : {
    type : string,
  },
})

const User = mongoose.model('User' , UserSchema)
const Profile = mongoose.model('Profile' , ProfileSchema)
export default {User , Profile}