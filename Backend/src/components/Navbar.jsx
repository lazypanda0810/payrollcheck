import React from 'react'

const Navbar = ()=>{
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-indigo-500 rounded flex items-center justify-center text-white font-bold">HR</div>
          <div>
            <div className="font-semibold">Payroll Verification System</div>
            <div className="text-xs text-gray-500">Verify payslips quickly</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm text-gray-600">Help</button>
          <div className="h-8 w-8 bg-gray-200 rounded-full" />
        </div>
      </div>
    </header>
  )
}

export default Navbar
