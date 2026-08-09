import axios from "axios";
import { Post, type IPost } from "./Post";
import { useEffect, useState } from "react";

export function Posts() {
  const [posts , setPosts] = useState([]);

  useEffect(() => {

  axios.get("https://jsonplaceholder.typicode.com/todos/")
  .then((response) => {
    const fullPosts = response.data.map(data =>({
      title: data.title,
      name : data.title,
      profilePicture : "https://images.unsplash.com/photo-1682685794700-1e7f3c5b8d4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      description : "Software Engineer",
      content : data.title,
      photo : "https://images.unsplash.com/photo-1682685794700-1e7f3c5b8d4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      updatedAt : new Date().toISOString(),
      premium : false,
      likeCount : data.id
    }
    ))
    setPosts(fullPosts);
  })
},[]);
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {
        posts.map(post => <Post
          name={post.name}
          profilePicture={post.profilePicture}
          description={post.description}
          content={post.content}
          photo={post.photo}
          updatedAt={post.updatedAt}
          premium={post.premium}
          likeCount={post.likeCount}
        />)
      }
    </div>
  )
}