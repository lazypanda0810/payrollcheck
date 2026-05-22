import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = ()=>{
  return (
    <aside className="w-72 bg-white h-screen shadow-soft p-6 hidden md:block">
      <div className="mb-8">
        <div className="h-10 w-10 bg-gray-200 rounded-full" />
        <h3 className="mt-3 font-semibold">Payroll Verification</h3>
        <p className="text-sm text-gray-500">Internal HR Tool</p>
      </div>
      <nav className="space-y-2">
        <NavLink to="/dashboard" className="block p-2 rounded hover:bg-gray-50">Dashboard</NavLink>
        <NavLink to="/verification" className="block p-2 rounded hover:bg-gray-50">Verification</NavLink>
        <NavLink to="/settings" className="block p-2 rounded hover:bg-gray-50">Settings</NavLink>
      </nav>
    </aside>
  )
}
export default Sidebar
