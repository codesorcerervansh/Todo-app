import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between bg-slate-700 text-white py-3 shadow-md'>
      <div className='logo'>
        <span className='font-bold text-xl mx-8 tracking-wide'>
          Todo App
        </span>
      </div>

      <ul className="flex gap-8 mx-9 text-sm md:text-base">
        <li className='cursor-pointer hover:font-bold hover:text-slate-300 transition-all duration-200'>
          Home
        </li>
        <li className='cursor-pointer hover:font-bold hover:text-slate-300 transition-all duration-200'>
          Your Tasks
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

