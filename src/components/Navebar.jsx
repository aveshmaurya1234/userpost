import React from 'react'

const Navebar = ({setToggle, toggle}) => {
  return (
    <div>
      <nav className='flex items-center justify-between px-6 py-2 rounded-md bg-gray-800 text-white font-semibold shadow'>
        <div className='w-15 h-15 rounded-full'>
          <img className='w-full h-full rounded-full bg-cover' src="https://plus.unsplash.com/premium_photo-1723645278534-525487772441?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3M3x8fGVufDB8fHx8fA%3D%3D" alt="" />
        </div>
        <div className='flex items-center gap-20 list-none'>
          <li>Home</li>
          <li>About</li>
          <li>Page</li>
        </div>
        <button onClick={() => setToggle((prev) => !prev)} className='bg-white cursor-pointer text-black rounded-xl border-2 border-blue-500 px-5 py-1'>
            {
                toggle ? "ShowUser" : " CreatPost"
            }
        </button> 
      </nav>
    </div>
  )
}

export default Navebar
