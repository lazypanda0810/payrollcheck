import React from 'react'

function isNumberLike(v){
  if(v===null||v===undefined) return false
  if(typeof v==='number') return true
  if(typeof v==='string') return !isNaN(v.replace(/[,\s]/g,''))
  return false
}

function formatNumber(v){
  if(v===null||v===undefined) return '-'
  const n = Number(String(v).replace(/[,\s]/g,''))
  if(isNaN(n)) return String(v)
  return n.toLocaleString()
}

function simpleTextDiff(left, right){
  const L = String(left ?? '')
  const R = String(right ?? '')
  if(L === R) return { left: L, right: R, same: true }
  // find common prefix
  let i=0
  while(i < L.length && i < R.length && L[i]===R[i]) i++
  // find common suffix
  let j=0
  while(j < L.length - i && j < R.length - i && L[L.length-1-j] === R[R.length-1-j]) j++
  const lp = L.slice(0,i)
  const lm = L.slice(i, L.length-j)
  const ls = L.slice(L.length-j)
  const rp = R.slice(0,i)
  const rm = R.slice(i, R.length-j)
  const rs = R.slice(R.length-j)
  return {
    same: false,
    left: { prefix: lp, mid: lm, suffix: ls },
    right: { prefix: rp, mid: rm, suffix: rs }
  }
}

const DeltaBadge = ({delta})=>{
  if(delta===0 || delta===null) return null
  const sign = delta>0?'+':''
  const cls = delta>0? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
  return <span className={`ml-2 px-2 py-0.5 text-xs rounded ${cls}`}>{sign}{formatNumber(delta)}</span>
}

const DiffCompare = ({left, right, label})=>{
  const leftVal = left===undefined? null : left
  const rightVal = right===undefined? null : right

  // numeric compare
  if(isNumberLike(leftVal) || isNumberLike(rightVal)){
    const ln = isNumberLike(leftVal)? Number(String(leftVal).replace(/[,\s]/g,'')) : null
    const rn = isNumberLike(rightVal)? Number(String(rightVal).replace(/[,\s]/g,'')) : null
    const delta = (rn===null || ln===null)? null : Math.round((rn - ln) * 100) / 100
    const pct = (delta!==null && ln)? Math.round((delta/ln)*10000)/100 : null
    return (
      <div className="w-full">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">{label}</div>
          <div className="text-xs text-gray-400">{pct!==null? `${pct}%` : ''}</div>
        </div>
        <div className="flex items-center gap-4 mt-1">
          <div className="flex-1 text-sm text-gray-700">{formatNumber(ln)}</div>
          <div className="flex-1 text-sm font-semibold">{formatNumber(rn)}</div>
          <DeltaBadge delta={delta} />
        </div>
      </div>
    )
  }

  const diff = simpleTextDiff(leftVal, rightVal)
  if(diff.same) return (
    <div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-sm text-gray-700">{diff.left}</div>
    </div>
  )

  return (
    <div className="w-full">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 grid grid-cols-2 gap-3">
        <div className="diff-left p-2 bg-gray-50 rounded">
          <div className="text-xs text-gray-400">Excel</div>
          <div className="text-sm mt-1"><span>{diff.left.prefix}</span><mark className="bg-red-100">{diff.left.mid}</mark><span>{diff.left.suffix}</span></div>
        </div>
        <div className="diff-right p-2 bg-white rounded border">
          <div className="text-xs text-gray-400">Payslip</div>
          <div className="text-sm mt-1"><span>{diff.right.prefix}</span><mark className="bg-green-100">{diff.right.mid}</mark><span>{diff.right.suffix}</span></div>
        </div>
      </div>
    </div>
  )
}

export default DiffCompare
