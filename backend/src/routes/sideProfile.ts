import express from 'express'
//  profilePicture: string,
//   name: string,
//   title: string,
//   location: string,
//   education: string,
const app = express()

app.post('/createSideProfile' , (req,res) =>{
  //we are giving dummy profile pic to all 
  const profilePicture = "https://picsum.photos/id/237/200/300"
  const name = req.body.name
  const title = req.body.title
  const location = req.body.location
  const education = req.body.education
})