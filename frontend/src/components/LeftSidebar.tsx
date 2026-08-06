import { LeftSidebarProfile } from './LeftSidebarProfile'
import { Analytics, } from './AnalyticsCard'
import { Settings } from './Settings'
export function LeftSidebar() {
  return (
    <div className=''>
      <LeftSidebarProfile 
        profilePicture="../assets/profileImages/Tony-Stark.jpg"
        name="John Doe"
        title="Software Engineer"
        location="San Francisco, CA"
        education="Stanford University"
      />
      <Analytics viewers={123} impressions={456} />
      <Settings/>
    </div>
  )
}