import React from 'react'
import VerificationTable from '../components/VerificationTable'
import { useAppStore } from '../store/useStore'
import { downloadCSV, downloadJSON, downloadXLSX } from '../utils/export'
import LoadingSpinner from '../components/LoadingSpinner'

const columns = ['id','name','status','errors']

const VerificationResults = ()=>{
  const results = useAppStore(s=>s.results)
  const progress = useAppStore(s=>s.progress)
  const onDownloadCSV = ()=>{
    if(!results || results.length===0) return
    downloadCSV(results, columns, 'verification_report.csv')
  }
  const onDownloadJSON = ()=>{
    if(!results || results.length===0) return
    downloadJSON(results, 'verification_report.json')
  }
  const onDownloadXLSX = async ()=>{
    if(!results || results.length===0) return
    await downloadXLSX(results, 'verification_report.xlsx')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Verification Results</h2>
        <div className="flex items-center gap-3">
          {progress.running && <div className="flex items-center gap-2"><LoadingSpinner /> <div className="text-sm text-gray-500">{progress.step} ({progress.percent}%)</div></div>}
          <div className="flex gap-2">
            <button onClick={onDownloadCSV} className="px-3 py-1 border rounded bg-white hover:bg-gray-50">Download CSV</button>
            <button onClick={onDownloadJSON} className="px-3 py-1 border rounded bg-white hover:bg-gray-50">Download JSON</button>
            <button onClick={onDownloadXLSX} className="px-3 py-1 bg-indigo-600 text-white rounded">Download Excel</button>
          </div>
        </div>
      </div>
      <VerificationTable />
    </div>
  )
}

export default VerificationResults
