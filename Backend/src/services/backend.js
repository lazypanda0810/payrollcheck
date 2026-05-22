import api from '../api/api'

export async function uploadFiles(attendanceFile, payslipFiles){
  const fd = new FormData()
  if(attendanceFile) fd.append('attendance', attendanceFile)
  if(payslipFiles && payslipFiles.length){
    payslipFiles.forEach((f, i)=> fd.append('payslips', f))
  }
  const resp = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
  return resp.data
}

export async function startVerify(){
  const resp = await api.post('/verify')
  return resp.data
}

export async function getResults(){
  const resp = await api.get('/results')
  return resp.data
}

export async function downloadReport(format='xlsx'){
  const resp = await api.get(`/report?format=${format}`, { responseType: 'blob' })
  return resp.data
}
