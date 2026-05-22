import React from 'react'

const map = {
  verified: 'bg-green-50 text-green-800 border-green-100',
  failed: 'bg-red-50 text-red-800 border-red-100',
  mismatch: 'bg-red-50 text-red-800 border-red-100',
  missing: 'bg-yellow-50 text-yellow-800 border-yellow-100',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-100'
}

const StatusBadge = ({status='missing', text})=>{
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${map[status]||'bg-gray-50 text-gray-700 border-gray-100'}`}>
      {text || status}
    </span>
  )
}

export default StatusBadge
