export default function Books ({book, price}) {
    return (
        <li style={{
      boxShadow: '0 0 10px gold',
      padding : '20px',
      borderRadius : '20px',
      textAlign : 'left',
      marginBottom :'30px'
    }}>Book Name : {book.name} Price : {price}</li>
    )
}