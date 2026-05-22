import create from 'zustand'

export const useAppStore = create((set) => ({
  user: { name: 'HR Admin' },
  files: { attendance: null, payslips: [] },
  results: [],
  progress: { percent: 0, step: 'idle', running: false },
  setAttendance(file){ set(state=>({ files: {...state.files, attendance: file} })) },
  addPayslip(file){ set(state=>({ files: {...state.files, payslips: [...state.files.payslips, file]} })) },
  removePayslip(idx){ set(state=>({ files: {...state.files, payslips: state.files.payslips.filter((_,i)=>i!==idx)} })) },
  setResults(results){ set({ results }) }
  ,
  setProgress(p){ set({ progress: {...p} }) },
  resetAll(){ set({ files: { attendance: null, payslips: [] }, results: [], progress: { percent: 0, step: 'idle', running: false } }) }
}))
