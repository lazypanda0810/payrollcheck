export const sampleResults = [
  {
    id: 'E001',
    name: 'Alice Johnson',
    uan: { value: 'UAN001', status: 'verified' },
    pan: { value: 'PAN001', status: 'verified' },
    aadhaar: { value: 'A1001', status: 'verified' },
    esi: { value: 'ESI001', status: 'verified' },
    grossMatch: true,
    netMatch: true,
    workingDaysMatch: true,
    dutyDaysMatch: true,
    pfValid: true,
    esiValid: true,
    status: 'verified',
    errors: []
  },
  {
    id: 'E002',
    name: 'Bob Smith',
    uan: { value: 'UAN002', status: 'mismatch' },
    pan: { value: 'PAN002', status: 'verified' },
    aadhaar: { value: 'A2002', status: 'verified' },
    esi: { value: null, status: 'missing' },
    grossMatch: false,
    netMatch: false,
    workingDaysMatch: true,
    dutyDaysMatch: false,
    pfValid: false,
    esiValid: false,
    status: 'failed',
    errors: ['Gross salary mismatch', 'Duty days mismatch']
  }
]
