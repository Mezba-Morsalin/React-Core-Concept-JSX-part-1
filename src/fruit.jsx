export default function Fruit({ children }) {
  return <p style={{
    boxShadow : '0 0 10px white', 
    padding : '20px',
    borderRadius : '20px',
    marginBottom : '30px',
    textAlign : 'left',
    height : '50px',
    display : 'flex',
    alignItems :'center'
  }}>Name : {children}</p>
}