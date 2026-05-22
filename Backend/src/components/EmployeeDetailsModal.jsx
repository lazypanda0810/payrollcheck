import React from 'react'
import DiffCompare from './DiffCompare'

const fieldDefs = [
  { key: 'name', label: 'Name', major: true },
  { key: 'id', label: 'Employee ID', major: true },
  { key: 'uan', label: 'UAN', major: true },
  { key: 'pan', label: 'PAN', major: true },
  { key: 'aadhaar', label: 'Aadhaar', major: true },
  { key: 'esi', label: 'ESI', major: false },
  { key: 'grossSalary', label: 'Gross Salary', major: true },
  { key: 'netSalary', label: 'Net Salary', major: true },
  { key: 'bonus', label: 'Bonus', major: false },
  { key: 'allowances', label: 'Allowances', major: false },
  { key: 'pfDeduction', label: 'PF Deduction', major: false },
  { key: 'esiDeduction', label: 'ESI Deduction', major: false },
  { key: 'workingDays', label: 'Working Days', major: false },
  { key: 'dutyDays', label: 'Duty Days', major: false }
]

function getVal(obj, key){
  if(!obj) return null
  // support nested objects like { uan: { value } }
  const v = obj[key]
  if(v===undefined){
    // try common nested shapes
    if(obj[key+'No']!==undefined) return obj[key+'No']
    if(obj[key+'Number']!==undefined) return obj[key+'Number']
    return null
  }
  if(typeof v === 'object' && v!==null){
    return v.value ?? v.number ?? JSON.stringify(v)
  }
  return v
}

const badge = (status)=>{
  if(status==='verified') return 'bg-green-100 text-green-800'
  if(status==='failed') return 'bg-red-100 text-red-800'
  if(status==='warning') return 'bg-yellow-100 text-yellow-800'
  return 'bg-gray-100 text-gray-800'
}

const EmployeeDetailsModal = ({open=false, onClose, employee})=>{
  if(!open) return null
  // support both demo rows and { excel, payslip }
  const excel = employee?.excel || employee || {}
  const payslip = employee?.payslip || employee || {}

  const rows = fieldDefs

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded w-full max-w-4xl max-h-[90vh] overflow-auto p-6 shadow-lg animate-fadeIn">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Employee Verification — {employee?.name || employee?.id}</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded">
            <h4 className="font-medium mb-2">Excel Data</h4>
            <div className="space-y-3">
              {rows.map(r=> (
                <div key={r.key} className="p-2 bg-white rounded shadow-sm">
                  <DiffCompare label={r.label} left={getVal(excel, r.key)} right={getVal(payslip, r.key)} />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <h4 className="font-medium mb-2">Summary</h4>
            <div className="text-sm text-gray-600">Quick status summary and errors</div>
            <div className="mt-3 space-y-2">
              <div className="text-sm">Status: <span className="font-semibold">{employee?.status || 'N/A'}</span></div>
              {employee?.errors && employee.errors.length>0 && (
                <div className="text-sm text-red-600">Errors: {employee.errors.join(', ')}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDetailsModal
