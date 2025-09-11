import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd'
import './App.css'

function Home() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0)

  return (
    <div className='flex justify-center items-center w-full h-full'>
      <div className='w-auto h-auto p-[8px] bg-gray-200 rounded-[8px]'>
        <Button type='primary' onClick={() => { navigate('/about'); }}>跳转至子页面</Button>
      </div>
    </div>)
}

export default Home
