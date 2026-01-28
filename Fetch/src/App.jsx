import React,{useState,useEffect}from 'react'

function App() {

  const [quotes,setQuotes]=useState([])

  useEffect(()=>{
      fetch("https://dummyjson.com/quotes")
      .then((res)=>res.json())
      .then((data)=>{
        setQuotes(data.quotes.slice(0,10))
      })
  },[])

  return(
    <div>
      <h1>Quotes</h1>
      {quotes.map((item)=>(
        <li key={item.id}>{item.quote}</li>
      ))}
    </div>
  )
}


export default App
