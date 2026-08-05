import "./App.css";
import { Topbar } from './components/Topbar'
import { LeftSidebarProfile } from './components/LeftSidebarProfile'
import { Post } from "./components/Post";
import { NewsCard } from "./components/NewsCard";

function App() {
  

  return (
    <>
    <Topbar />

    <div className='flex'>
      <div className='flex-[2]'>
        <LeftSidebarProfile></LeftSidebarProfile>
      </div>
      <div className='flex-[6]'>
        <Post></Post>
      </div>
      <div className='flex-[2]'>
        <NewsCard></NewsCard>
      </div>
    </div>
    </>
  )
}

export default App
