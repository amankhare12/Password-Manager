import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex items-center justify-between px-4 py-5 h-14">

        <div className="logo font-bold text-2xl">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </div>
        {/* <ul>
          <li className="flex gap-4">
            <a href="/">Home</a>
            <a href="/">About</a>
            <a href="/">Contact</a>
            <a href="/">Services</a>
          </li>
        </ul> */}

        <a href="https://github.com/amankhare12" target="_blank">
        <button 
          className="bg-green-700 text-white my-5 rounded-full flex items-center justify-center ring-white ring-1 cursor-pointer"
        >
          <img className="invert w-9 p-1" src="icons/github.svg" alt="github logo" />
          <span className="font-bold px-2">GitHub</span>
        </button>
        </a>
      </div>
    </nav>
  )
}

export default Navbar
