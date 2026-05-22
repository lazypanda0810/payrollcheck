import React from 'react'

const EmptyState = ({title, subtitle, action})=>{
  return (
    <div className="bg-white p-8 rounded shadow-soft text-center">
      <div className="h-20 w-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">?</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
      {action}
    </div>
  )
}

export default EmptyState
