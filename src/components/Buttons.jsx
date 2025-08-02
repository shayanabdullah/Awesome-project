import React from 'react'

const Buttons = ({text, className}) => {
  return (
 <button className={`py-2 px-[20px] bg-black font-inter text-md text-white  className=" text-sm! font-medium py-[8px]  hover:bg-transparent! border-2! border-solid! border-black! hover:text-black! duration-300 text-center!  ${className}`}>{text}</button>
  )
}

export default Buttons