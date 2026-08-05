

interface ITopbarElementDropdown {
  title: string;
  icon: any;
}
export function TopbarElementDropdown({title , icon}: ITopbarElementDropdown) {
  return <div style={{ padding: '10px' }}>
    <div style={{display : 'flex', justifyContent: 'center'}}>{icon}</div>
    <div>{title}</div>
  </div>
}