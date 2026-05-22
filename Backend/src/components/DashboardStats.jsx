import React from 'react'

const StatCard = ({title, value, delta})=>{
  return (
    <div className="bg-white p-4 rounded shadow-soft">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
      {delta && <div className="text-xs text-gray-400">{delta}</div>}
    </div>
  )
}

const DashboardStats = ({stats})=>{
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      <StatCard title="Total Employees Uploaded" value={stats.employees || 0} />
      <StatCard title="Total Payslips Uploaded" value={stats.payslips || 0} />
      <StatCard title="Verified Payslips" value={stats.verified || 0} />
      <StatCard title="Failed Verifications" value={stats.failed || 0} />
      <StatCard title="Pending Verification" value={stats.pending || 0} />
    </div>
  )
}

export default DashboardStats
