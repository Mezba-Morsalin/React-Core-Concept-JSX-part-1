export default function Country ({country}) {
    return (
        <div style={{
      boxShadow: '0 0 10px cornFlowerBlue',
      padding : '20px',
      borderRadius : '20px',
      textAlign : 'left',
      marginBottom :'30px'
    }}>
            <h3>Country : {country.name}</h3>
            <p>Victory Day : {country.victory}</p>
            <p>Date of Victory : {country.dateOfVictory}</p>
        </div>
    )
}