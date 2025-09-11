import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd'
import './index.css'

function About() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0)

  return (
    <div className='flex justify-center items-center flex-wrap w-full h-full'>
      <div className='w-auto h-auto p-[8px] bg-gray-200 rounded-[8px]'>
        <Button className='mr-8' type='primary' onClick={() => { navigate('/'); }}>跳转首页</Button>
        <Button type='primary' onClick={() => { setCount(count => count + 1); }}>+1</Button>
      </div>
      <div className='w-full h-auto text-center p-[8px] bg-gray-200 rounded-[8px]'>{count}</div>
    </div>)
}

export default About
