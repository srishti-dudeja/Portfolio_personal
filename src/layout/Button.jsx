import React from 'react'

const Button = ({className="",size="default",children,...props}) => {
    const baseClasses="relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-blue bg-blue-700 text-white hover-bg-blue-900 shadow-lg shadow-blue/25%";
    const sizeClasses={
        sm:"px-4 py-3 text-sm",
        default:"px-6 py-3 text-base",
        lg:"px-8 py-4 text-lg"
    
    }
    const classes=`${baseClasses} ${sizeClasses[size]} ${className}`;
  return (
    <button className={classes} {...props}>
       <span className='relative flex items-center justify-center gap-2 '>
         {children}
        </span>

    </button>
  )
}

export default Button