import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Food from './food'
import Fruit from './fruit'
import Country from './country'
import Library from './library'

function App() {
  const [count, setCount] = useState(0)
  const fruits = ["Mango", "Jack Fruit", "Lichi"]
  const countries = [
    {id : 1, name : "Bangladesh", victory : 1971, dateOfVictory : "16 December"},
    {id : 2, name : "India", victory : 1947, dateOfVictory : "15 August"},
    {id : 3, name : "Pakistan", victory : 1947, dateOfVictory : "14 August"}
  ]

  const books = [
    {id : 1, name : "Bangla", price : 350 },
    {id : 2, name : "English", price : 550 },
    {id : 3, name : "Math", price : 450 },
]

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
            <JobPosition name ="Mezba Morsalin" tech ="Javascript"></JobPosition>
            <JobPosition name ="Elon Musk" tech ="SpaceX"></JobPosition>
            <JobPosition name ="Mark Zuckerberg" tech ="Meta"></JobPosition>
            <Clubs club = "Real Madrid" ucl = "UCL Title 15"></Clubs>
            <Clubs club = "Ac Milan" ucl = "UCL Title 8"></Clubs>
            <Clubs club = "Liverpool" ucl = "UCL Title 6"></Clubs>
            <Clubs club = "Bayern Munich" ucl = "UCL Title 6"></Clubs>
            <Clubs club = "Barcelona" ucl = "UCL Title 5"></Clubs>
            <EidSalami person = "Mezba" taka = "1000"></EidSalami>
            <EidSalami person = "Sakib" taka = "500"></EidSalami>
            <EidSalami person = "Rakib"></EidSalami>
            <Food name ="Chicken Roll" price = "1000" isDone = {true}></Food>
            <Food name ="Beef Roll" price = "1500" isDone = {false}></Food>
            <Food name ="Goat Roll" price = "" isDone = {true}></Food>
            {
              fruits.map(fruit => <Fruit>{fruit}</Fruit>)
            }
            {
              countries.map(country => <Country key={country.id} country={country}></Country>)
            }
            <Library books={books}></Library>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

function JobPosition (props) {
  return (
    <>
    <div style={{
      boxShadow: '0 0 10px lightGreen',
      padding : '20px',
      borderRadius : '20px',
      textAlign : 'left',
      marginBottom :'30px'
    }}>
      <h3>Developer : {props.name}</h3>
      <p>Technology : {props.tech}</p>
    </div>
    </>
  )
}

function Clubs ({club, ucl}) {
  return (
    <>
    <div style={{
      boxShadow: '0 0 10px red',
      padding : '20px',
      borderRadius : '20px',
      textAlign : 'left',
      marginBottom :'30px'
    }}>
      <h3>Top clubs Teams In in the World</h3>
    <p>{club} {ucl}</p>
    </div>
    </>
  )
}

function EidSalami ({person, taka = 200}) {
  return (
    <>
    <div style={{
      boxShadow: '0 0 10px cyan',
      padding : '20px',
      borderRadius : '20px',
      textAlign : 'left',
      marginBottom :'30px'
    }}>
      <h3>Person : {person}</h3>
      <p>Taka : {taka}</p>
    </div>
    </>
  )
}

export default App
