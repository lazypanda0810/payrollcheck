// Simulate verification flow for demo purposes
import { sampleResults } from '../mock/data'

export async function startVerificationSimulation(payslips, onProgress){
  // simulate phases
  const phases = [
    { step: 'Extracting PDFs', duration: 800 },
    { step: 'Matching Records', duration: 1200 },
    { step: 'Validating Calculations', duration: 1000 },
    { step: 'Generating Report', duration: 600 }
  ]
  let total = phases.reduce((s,p)=>s+p.duration,0)
  let elapsed = 0
  for(const p of phases){
    const ticks = Math.max(6, Math.floor(p.duration/100))
    for(let i=0;i<ticks;i++){
      await new Promise(r=>setTimeout(r, Math.floor(p.duration/ticks)))
      elapsed += Math.floor(p.duration/ticks)
      const percent = Math.min(99, Math.round((elapsed/total)*100))
      onProgress(percent, p.step)
    }
  }
  // finalizing
  onProgress(100, 'Completed')
  // return mock results mapping payslips to sampleResults example (for demo)
  const results = sampleResults.concat(sampleResults.map((s,i)=>({ ...s, id: `P${100+i}`, name: `Generated ${i}`, status: i%2? 'failed':'verified', errors: i%2? ['Salary mismatch'] : [] }))).slice(0, Math.min(60, payslips.length+2))
  return { results }
}
