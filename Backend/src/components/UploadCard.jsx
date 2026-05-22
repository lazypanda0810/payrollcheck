import React, { useRef, useState, useCallback } from 'react'
import { useAppStore } from '../store/useStore'
import FilePreviewCard from './FilePreviewCard'
import { startVerificationSimulation } from '../services/verification'

const UploadCard = ()=>{
  const setAttendance = useAppStore(s=>s.setAttendance)
  const addPayslip = useAppStore(s=>s.addPayslip)
  const removePayslip = useAppStore(s=>s.removePayslip)
  const setProgress = useAppStore(s=>s.setProgress)
  const setResults = useAppStore(s=>s.setResults)
  const resetAll = useAppStore(s=>s.resetAll)
  const payslips = useAppStore(s=>s.files.payslips)
  const attendance = useAppStore(s=>s.files.attendance)

  const [error, setError] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  const onAttendance = (f)=>{
    if(!f) return
    if(!f.name.endsWith('.xlsx')){ setError('Only .xlsx allowed for attendance'); return }
    setAttendance(f)
    setError(null)
  }

  const onPayslipsFiles = (files)=>{
    const arr = Array.from(files)
    const invalid = arr.find(f=>!f.name.toLowerCase().endsWith('.pdf'))
    if(invalid){ setError('Only PDF payslips allowed'); return }
    arr.forEach(addPayslip)
    setError(null)
  }

  const handleDrop = useCallback((e)=>{
    e.preventDefault(); setDragOver(false)
    const items = e.dataTransfer.files
    if(!items || items.length===0) return
    // split between attendance and payslips by extension
    Array.from(items).forEach(f=>{
      if(f.name.toLowerCase().endsWith('.xlsx')) onAttendance(f)
      else if(f.name.toLowerCase().endsWith('.pdf')) addPayslip(f)
    })
  },[])

  const startVerification = async ()=>{
    if(!attendance){ setError('Please upload attendance .xlsx first'); return }
    if(!payslips.length){ setError('Please upload payslip PDFs'); return }
    setError(null)
    // If backend is configured, attempt real upload + verify
    const backendUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000'
    if(backendUrl){
      try{
        setProgress({ percent: 5, step: 'Uploading files', running: true })
        const { uploadFiles: uploadFilesFunc, startVerify, getResults } = await import('../services/backend')
        await uploadFilesFunc(attendance, payslips)
        setProgress({ percent: 20, step: 'Starting verification', running: true })
        await startVerify()
        // poll for results
        let attempts = 0
        while(attempts < 120){
          const res = await getResults()
          if(res && res.length){
            setResults(res)
            setProgress({ percent: 100, step: 'completed', running: false })
            return
          }
          attempts++
          setProgress({ percent: Math.min(90, 20 + attempts*1), step: 'Processing', running: true })
          await new Promise(r=>setTimeout(r, 2000))
        }
        setError('Timed out waiting for backend results')
        setProgress({ percent: 100, step: 'timeout', running: false })
      }catch(e){
        console.error('Backend verification failed', e)
        // fallback to local simulation
        setError('Backend unavailable — falling back to local simulation')
      }
    }

    // local simulation fallback
    setProgress({ percent: 0, step: 'starting', running: true })
    const { results } = await startVerificationSimulation(payslips, (p, step)=>{
      setProgress({ percent: p, step, running: p<100 })
    })
    setResults(results)
    setProgress({ percent: 100, step: 'completed', running: false })
  }

  const onReset = ()=>{
    resetAll()
    setError(null)
  }

  return (
    <section className="bg-white p-6 rounded shadow-soft">
      <h4 className="font-semibold mb-4">Upload Files</h4>
      {error && <div className="text-red-600 text-sm mb-3">{error}</div>}
      <div className={`grid md:grid-cols-2 gap-4`}> 
        <div className="border-dashed border-2 border-gray-200 rounded p-6 text-center">
          <p className="text-sm text-gray-500 mb-3">Attendance Excel (.xlsx)</p>
          <input type="file" accept=".xlsx" onChange={e=>onAttendance(e.target.files[0])} />
          {attendance && <div className="mt-3 text-sm text-gray-600">Selected: {attendance.name}</div>}
        </div>
        <div onDragOver={e=>{e.preventDefault(); setDragOver(true)}} onDragLeave={e=>{e.preventDefault(); setDragOver(false)}} onDrop={handleDrop} className={`border-dashed border-2 ${dragOver? 'border-indigo-300 bg-indigo-50':'border-gray-200'} rounded p-6 text-center`}>
          <p className="text-sm text-gray-500 mb-3">Payslip PDFs (multiple) — drag & drop supported</p>
          <input type="file" accept="application/pdf" multiple onChange={e=>onPayslipsFiles(e.target.files)} ref={fileRef} />
          <div className="mt-3 space-y-2">
            {payslips.map((f,idx)=> (
              <FilePreviewCard key={idx} file={f} onRemove={()=>removePayslip(idx)} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={startVerification} className="px-4 py-2 bg-indigo-600 text-white rounded">Start Verification</button>
        <button onClick={onReset} className="px-4 py-2 border rounded">Reset</button>
      </div>
    </section>
  )
}

export default UploadCard
