// simple CSV / JSON / XLSX export helpers
export function downloadCSV(rows, columns, filename='report.csv'){
  const header = columns.join(',')
  const lines = rows.map(r=>columns.map(c=>`"${(r[c]!==undefined?r[c]:'').toString().replace(/"/g,'""')}"`).join(','))
  const csv = [header].concat(lines).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url)
}

export function downloadJSON(obj, filename='report.json'){
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url)
}

export function downloadXLSX(rows, filename='report.xlsx'){
  // create workbook with Summary and Detailed sheets using dynamic import
  return import('xlsx').then((XLSX)=>{
    try{
      const utils = XLSX.utils
      const data = Array.isArray(rows)? rows : [rows]

      // Flatten detailed rows into exportable objects with known columns
      const detailed = data.map(r=>{
        const flatten = {}
        flatten.id = r.id || r.employeeId || ''
        flatten.name = r.name || ''
        flatten.uan = (r.uan && (r.uan.value || r.uan)) || ''
        flatten.pan = (r.pan && (r.pan.value || r.pan)) || ''
        flatten.aadhaar = (r.aadhaar && (r.aadhaar.value || r.aadhaar)) || ''
        flatten.esi = (r.esi && (r.esi.value || r.esi)) || ''
        // numeric fields - try parse
        const toNum = v => {
          if(v===null || v===undefined || v==='') return null
          const n = Number(String(v).replace(/[,\s]/g,''))
          return isNaN(n)? null : n
        }
        flatten.grossSalary = toNum(r.grossSalary ?? r.gross ?? (r.grossMatch? r.grossMatch: null))
        flatten.netSalary = toNum(r.netSalary ?? r.net ?? (r.netMatch? r.netMatch: null))
        flatten.workingDays = toNum(r.workingDays ?? r.workingDaysMatch ?? null)
        flatten.dutyDays = toNum(r.dutyDays ?? null)
        flatten.pfDeduction = toNum(r.pfDeduction ?? r.pf ?? null)
        flatten.esiDeduction = toNum(r.esiDeduction ?? null)
        flatten.status = r.status || ''
        flatten.errors = Array.isArray(r.errors)? r.errors.join('; '): (r.errors || '')
        return flatten
      })

      // Create Detailed sheet
      const detailKeys = ['id','name','uan','pan','aadhaar','esi','grossSalary','netSalary','workingDays','dutyDays','pfDeduction','esiDeduction','status','errors']
      const wsDetail = utils.json_to_sheet(detailed, { header: detailKeys })
      // set column widths
      wsDetail['!cols'] = [
        {wch:12},{wch:22},{wch:16},{wch:16},{wch:16},{wch:12},{wch:12},{wch:12},{wch:12},{wch:12},{wch:12},{wch:12},{wch:12},{wch:30}
      ]
      // helper to convert 0-based col index to letter (A..Z, AA..)
      const colLetter = (c)=>{
        let s = ''
        let n = c
        while(n >= 0){
          s = String.fromCharCode((n % 26) + 65) + s
          n = Math.floor(n / 26) - 1
        }
        return s
      }

      // set header styles (best-effort; some environments ignore styles)
      detailKeys.forEach((k, idx)=>{
        const cellAddr = utils.encode_cell({ r:0, c: idx })
        const cell = wsDetail[cellAddr]
        if(cell){
          cell.s = cell.s || {}
          cell.s.font = { bold: true, color: { rgb: 'FF1F2937' } }
          cell.s.fill = { fgColor: { rgb: 'FFEEF2FF' } }
          cell.s.alignment = { horizontal: 'center' }
          cell.s.border = { bottom: { style: 'thin', color: { rgb: 'FFCCCCCC' } } }
        }
      })
      // enable autofilter on header row and freeze the header row
      const lastColLetter = colLetter(detailKeys.length - 1)
      try{
        wsDetail['!autofilter'] = { ref: `A1:${lastColLetter}1` }
      }catch(e){ /* ignore */ }
      // freeze top row
      wsDetail['!freeze'] = { xSplit: 0, ySplit: 1 }
      // format numeric cells
      for(let R=1; R<=detailed.length; R++){
        const rowIdx = R
        const numCols = [6,7,8,9,10,11] // zero-based indices for numeric columns in detailKeys
        numCols.forEach(c=>{
          const cellAddr = utils.encode_cell({ r: rowIdx, c })
          const cell = wsDetail[cellAddr]
          if(cell){
            // coerce numeric strings to numbers when possible
            const v = cell.v
            const n = (typeof v === 'string') ? Number(String(v).replace(/[,\s]/g,'')) : v
            if(!isNaN(n)){
              cell.v = n
              cell.t = 'n'
              cell.z = '#,##0.00'
            }
          }
        })
      }

      // Apply conditional row fill based on status column (status at index 12)
      for(let R=1; R<=detailed.length; R++){
        const statusCellAddr = utils.encode_cell({ r: R, c: detailKeys.indexOf('status') })
        const statusCell = wsDetail[statusCellAddr]
        const status = statusCell && statusCell.v ? String(statusCell.v).toLowerCase() : ''
        let fill = null
        if(status === 'verified') fill = { fgColor: { rgb: 'FFDFF7E4' } } // light green
        else if(status === 'failed') fill = { fgColor: { rgb: 'FFFEECEE' } } // light red
        else if(status === 'warning') fill = { fgColor: { rgb: 'FFFFF8E1' } } // light yellow
        if(fill){
          for(let c=0; c<detailKeys.length; c++){
            const addr = utils.encode_cell({ r: R, c })
            const cell = wsDetail[addr]
            if(cell){
              cell.s = cell.s || {}
              cell.s.fill = fill
            }
          }
        }
      }

      // Create Summary sheet
      const total = detailed.length
      const counts = detailed.reduce((acc, cur)=>{ acc[cur.status] = (acc[cur.status]||0)+1; return acc }, {})
      const summaryRows = [
        ['Report Generated', new Date().toLocaleString()],
        ['Total Records', total],
        ['Verified', counts['verified']||0],
        ['Failed', counts['failed']||0],
        ['Warning', counts['warning']||0]
      ]
      const wsSummary = utils.aoa_to_sheet(summaryRows)
      wsSummary['!cols'] = [{wch:24},{wch:20}]
      // style left column bold
      for(let r=0;r<summaryRows.length;r++){
        const cell = wsSummary[utils.encode_cell({ r, c:0 })]
        if(cell){ cell.s = { font: { bold: true } } }
      }

      const wb = utils.book_new()
      utils.book_append_sheet(wb, wsSummary, 'Summary')
      utils.book_append_sheet(wb, wsDetail, 'Detailed')
      XLSX.writeFile(wb, filename)
    }catch(e){
      console.error('XLSX export failed', e)
      downloadJSON(rows, filename.replace('.xlsx','.json'))
    }
  }).catch(err=>{
    console.error('Failed to load xlsx module', err)
    downloadJSON(rows, filename.replace('.xlsx','.json'))
  })
}
*** End Patch