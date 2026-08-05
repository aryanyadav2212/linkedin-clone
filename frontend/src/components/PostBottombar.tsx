import { MessageCircleMore, Repeat2, Send, ThumbsUp ,  } from "lucide-react";
export function PostBottombar(){
  return(
    <div className="flex justify-between">
      <ThumbsUp />
      <MessageCircleMore />
      <Repeat2 />
      <Send />

    </div>
  )
}