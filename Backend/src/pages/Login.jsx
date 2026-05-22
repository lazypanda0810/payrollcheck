import React from 'react'

const Login = ()=>{
  return (
    <div className="flex items-center justify-center h-[80vh]">
      <div className="w-full max-w-md bg-white p-8 rounded shadow-soft">
        <div className="text-center mb-6">
          <div className="h-12 w-12 bg-gray-100 rounded-full mx-auto mb-2" />
          <h2 className="text-xl font-semibold">Company Logo</h2>
          <p className="text-sm text-gray-500">Internal HR Tool</p>
        </div>
        <form className="space-y-4">
          <div>
            <label className="text-sm">Email</label>
            <input className="w-full border p-2 rounded mt-1" type="email" />
          </div>
          <div>
            <label className="text-sm">Password</label>
            <input className="w-full border p-2 rounded mt-1" type="password" />
          </div>
          <button className="w-full bg-indigo-600 text-white py-2 rounded">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
