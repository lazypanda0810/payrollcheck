import React, { useMemo, useState } from 'react'
import StatusBadge from './StatusBadge'
import { sampleResults } from '../mock/data'
import { useState } from 'react'
import EmployeeDetailsModal from './EmployeeDetailsModal'
import { useAppStore } from '../store/useStore'

const PAGE_SIZE = 8

const VerificationTable = ({data})=>{
  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)
  const results = useAppStore(s=>s.results)

  const rows = useMemo(()=>{
    const source = data || results.length? results : sampleResults
    return source.filter(r=>{
      if(statusFilter!=='all' && r.status!==statusFilter) return false
      if(q && !(`${r.name} ${r.id}`.toLowerCase().includes(q.toLowerCase()))) return false
      return true
    })
  },[data,q,statusFilter])

  const paged = rows.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)
  const pages = Math.max(1, Math.ceil(rows.length/PAGE_SIZE))

  return (
    <div className="bg-white rounded shadow-soft p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <input placeholder="Search employee" value={q} onChange={e=>setQ(e.target.value)} className="border p-2 rounded" />
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="border p-2 rounded">
            <option value="all">All</option>
            <option value="verified">Verified</option>
            <option value="failed">Failed</option>
            <option value="warning">Warning</option>
          </select>
        </div>
        <div className="text-sm text-gray-500">{rows.length} results</div>
      </div>
      <div className="overflow-auto">
        <div className="min-w-full text-sm">
          <div className="grid grid-cols-8 gap-2 text-xs text-gray-500 border-b pb-2 mb-2">
            <div className="col-span-2 font-medium">Employee</div>
            <div>UAN</div>
            <div>PAN</div>
            <div>Gross</div>
            <div>Net</div>
            <div>Duty Days</div>
            <div>PF</div>
            <div>Status</div>
          </div>
          <tbody>
            {paged.map(r=> (
              <div key={r.id} className="grid grid-cols-8 gap-2 py-3 items-center hover:bg-gray-50 cursor-pointer rounded" onClick={()=>setSelected(r)}>
                <div className="col-span-2">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-gray-500">{r.id}</div>
                </div>
                <div>{r.uan?.status && <StatusBadge status={r.uan.status} />}</div>
                <div>{r.pan?.status && <StatusBadge status={r.pan.status} />}</div>
                <div>{r.grossMatch ? <StatusBadge status="verified"/> : <StatusBadge status="failed"/>}</div>
                <div>{r.netMatch ? <StatusBadge status="verified"/> : <StatusBadge status="failed"/>}</div>
                <div>{r.dutyDaysMatch ? <StatusBadge status="verified"/> : <StatusBadge status="failed"/>}</div>
                <div>{r.pfValid ? <StatusBadge status="verified"/> : <StatusBadge status="failed"/>}</div>
                <div><StatusBadge status={r.status} text={r.status.toUpperCase()} /></div>
              </div>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">Page {page} of {pages}</div>
        <div className="flex gap-2">
          <button disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 border rounded">Prev</button>
          <button disabled={page>=pages} onClick={()=>setPage(p=>Math.min(p+1,pages))} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
    {selected && <EmployeeDetailsModal open={!!selected} onClose={()=>setSelected(null)} employee={selected} />}
  )
}

export default VerificationTable
