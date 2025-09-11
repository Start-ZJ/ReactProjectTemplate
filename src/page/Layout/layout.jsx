import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import './index.css'

function Layout() {
  const [count, setCount] = useState(0)

  return (<div className='relative w-full h-[100%]'>
    <div className='flex justify-end items-center w-full h-[32px] mb-[20px] px-[16px] bg-gray-100'>姓名</div>
    <div className='w-full h-[80%]'>
      <Outlet />
    </div>
  </div>
  )
}

export default Layout
