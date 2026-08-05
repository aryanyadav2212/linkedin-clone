import { Bell, Briefcase, Grid, House, MessageCircle, User, Users } from "lucide-react"
import { Searchbar } from "./Searchbar"
import { TopbarElement } from "./TopbarElement"
import { TopbarElementDropdown } from "./TopbarElementDropdown"
export function Topbar() {
  return <div style={{ display: 'flex', justifyContent: 'space-between', marginLeft:'200px', marginRight:'200px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems : 'center' }}>
      <img src="src/assets/icons/linkedinLogo.png" alt="LinkedIn" height={10} style={{ padding: '1px' } } className="w-8 h-8" />
      <Searchbar ></Searchbar>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <TopbarElement title={"Home"} icon={<House />} />
      <TopbarElement title="Network" icon={<Users />} />
      <TopbarElement title="Jobs" icon={<Briefcase />} />
      <TopbarElement title="Messaging" icon={<MessageCircle />} />
      <TopbarElement title="Notifications" icon={<Bell />} />

      <TopbarElementDropdown title="Me" icon={<User />} />
      <TopbarElementDropdown title="For Business" icon={<Grid />} />
    </div>
  </div>

   
}