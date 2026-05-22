import React from 'react'

const VerificationProgress = ({percent=0, step='Initializing'})=>{
  return (
    <div className="bg-white p-4 rounded shadow-soft">
      <div className="flex items-center justify-between mb-3">
        <div className="font-medium">Verification Progress</div>
        <div className="text-sm text-gray-500">{percent}%</div>
      </div>
      <div className="w-full bg-gray-100 h-3 rounded overflow-hidden">
        <div className="h-3 bg-indigo-500" style={{width: `${percent}%`}} />
      </div>
      <div className="mt-3 text-sm text-gray-600">{step}</div>
      <ul className="mt-2 text-sm text-gray-500 space-y-1">
        <li className={`transition-colors ${step.includes('Extract') ? 'text-indigo-700 font-medium': ''}`}>• Extracting PDF Data</li>
        <li className={`transition-colors ${step.includes('Match') ? 'text-indigo-700 font-medium': ''}`}>• Matching Employee Records</li>
        <li className={`transition-colors ${step.includes('Valid') ? 'text-indigo-700 font-medium': ''}`}>• Validating Salary Calculations</li>
        <li className={`transition-colors ${step.includes('Generate') ? 'text-indigo-700 font-medium': ''}`}>• Generating Verification Report</li>
      </ul>
    </div>
  )
}

export default VerificationProgress
