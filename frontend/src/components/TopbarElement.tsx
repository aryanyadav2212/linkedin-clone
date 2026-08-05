interface ITopbarElement {
  title: string;
  icon: any;
}
export function TopbarElement({title , icon}: ITopbarElement) {
  return <div style={{ padding: '10px' }}>
    <div style={{display : 'flex', justifyContent: 'center'}}>{icon}</div>
    <div>{title}</div>
  </div>
}