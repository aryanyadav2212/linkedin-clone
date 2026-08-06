import { LeftSidebarProfile } from './LeftSidebarProfile'
import { Analytics, } from './AnalyticsCard'
import { Settings } from './Settings'
export function LeftSidebar() {
  return (
    <div className=''>
      <LeftSidebarProfile / >
      <Analytics viewers={123} impressions={456} />
      <Settings/>
    </div>
  )
}