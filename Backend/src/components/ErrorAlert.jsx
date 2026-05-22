import React from 'react'

const ErrorAlert = ({children, onClose})=>{
  if(!children) return null
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded">
      <div className="flex justify-between">
        <div>{children}</div>
        <button onClick={onClose} className="text-red-600">X</button>
      </div>
    </div>
  )
}

export default ErrorAlert
