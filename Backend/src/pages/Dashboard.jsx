import React from 'react'
import DashboardStats from '../components/DashboardStats'
import UploadCard from '../components/UploadCard'
import VerificationProgress from '../components/VerificationProgress'

const Dashboard = ()=>{
  const stats = { employees: 124, payslips: 130, verified: 98, failed: 12, pending: 20 }
  return (
    <div className="space-y-6">
      <DashboardStats stats={stats} />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UploadCard />
        </div>
        <div>
          <VerificationProgress percent={32} step={"Matching Employee Records"} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
