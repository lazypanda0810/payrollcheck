import React from 'react'

const FilePreviewCard = ({file, onRemove})=>{
  return (
    <div className="flex items-center justify-between bg-white p-3 rounded shadow-soft">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-gray-100 flex items-center justify-center rounded">PDF</div>
        <div>
          <div className="font-medium">{file.name}</div>
          <div className="text-sm text-gray-500">{(file.size/1024).toFixed(1)} KB</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="text-sm text-indigo-600">Replace</button>
        <button className="text-sm text-red-600" onClick={onRemove}>Remove</button>
      </div>
    </div>
  )
}

export default FilePreviewCard
