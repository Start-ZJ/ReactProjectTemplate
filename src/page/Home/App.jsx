import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function Home() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0)

  return (<div onClick={() => { navigate('/about'); }}>HOME</div>)
}

export default Home
