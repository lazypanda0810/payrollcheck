import React, { useState } from 'react'

const Settings = ()=>{
  const [company, setCompany] = useState('ACME Corp')
  const [pf, setPf] = useState(12)
  const [esi, setEsi] = useState(3.25)
  const [autoDelete, setAutoDelete] = useState(false)
  const [theme, setTheme] = useState('light')

  return (
    <div className="bg-white p-6 rounded shadow-soft max-w-3xl">
      <h3 className="font-semibold mb-4">Settings</h3>
      <div className="grid gap-4">
        <div>
          <label className="text-sm">Company Name</label>
          <input className="w-full border p-2 rounded mt-1" value={company} onChange={e=>setCompany(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm">Default Salary Formula</label>
            <input className="w-full border p-2 rounded mt-1" placeholder="Basic + HRA + Allowances" />
          </div>
          <div>
            <label className="text-sm">PF Percentage</label>
            <input className="w-full border p-2 rounded mt-1" value={pf} onChange={e=>setPf(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm">ESI Percentage</label>
            <input className="w-full border p-2 rounded mt-1" value={esi} onChange={e=>setEsi(e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm">Auto Delete Uploaded Files</label>
            <input type="checkbox" checked={autoDelete} onChange={e=>setAutoDelete(e.target.checked)} />
          </div>
        </div>
        <div>
          <label className="text-sm">Theme</label>
          <select className="w-full border p-2 rounded mt-1" value={theme} onChange={e=>setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div className="pt-4">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">Save Settings</button>
        </div>
      </div>
    </div>
  )
}

export default Settings
