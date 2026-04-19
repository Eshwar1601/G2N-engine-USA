# Payroll Gross-to-Net Calculator

Complete payroll calculation system with automatic jurisdiction detection, federal/state tax withholding, benefits management, and paycheck generation.

## Features

✓ Employee data management  
✓ Multi-component earnings (salary, bonus, commission, overtime)  
✓ Federal income tax calculation (W-4 2024+)  
✓ Automatic jurisdiction detection (state, county, city, school district)  
✓ State income tax withholding  
✓ FICA taxes (Social Security, Medicare)  
✓ Benefits & deductions (pre-tax and post-tax)  
✓ Paycheck preview with breakdown  
✓ Export to CSV/JSON  
✓ Year-end reporting  

## Project Structure

```
payroll-v2/
├── public/              # Frontend HTML & styles
├── src/
│   ├── js/             # JavaScript logic
│   └── services/       # Business logic services
├── jurisdiction-detector/  # Jurisdiction detection API
├── data/               # Tax data & rates
├── server.js           # Main entry point
└── package.json
```

## Installation

### Prerequisites
- Node.js 14+
- npm or yarn

### Setup

1. **Clone/Extract project**
```bash
cd payroll-v2
```

2. **Install dependencies**
```bash
npm install
```

3. **Start application**
```bash
npm start
```

This starts both services:
- **Payroll App**: http://localhost:5000
- **Jurisdiction Detector API**: http://localhost:3000

4. **Open browser**
```
http://localhost:5000
```

## Usage

### 1. Earning Tab
- Enter employee information
- Add pay components (salary, hourly, bonus, etc.)
- Configure supplemental wages & overtime
- Set pay frequency

### 2. Federal Tax Tab
- Select filing status
- Add tax dependents/credits
- Configure withholding method (annualized/cumulative)
- Extra withholding amounts

### 3. State Tax Tab
- Toggle: Live & work in same state?
- If Yes → Select single state
- If No → Select residence & work states
- Optional: Full address detection for jurisdiction details
- System loads appropriate state tax forms

### 4. Benefits Tab
- Add pre-tax deductions (health, 401k, HSA, etc.)
- Add post-tax deductions (life insurance, etc.)
- View pre-tax/post-tax totals

### 5. Paycheck Tab
- Automatic calculation from all previous tabs
- Detailed breakdown of earnings, taxes, deductions
- Net pay display

### 6. Summary Tab
- Complete overview of all entries
- Export to CSV/JSON
- Print paycheck

## API Endpoints

### Jurisdiction Detector
```
POST /detect
{
  "address": "1234 Main St, Philadelphia, PA 19103"
}

POST /detect/batch
{
  "home": "1234 Main St, Philadelphia, PA 19103",
  "work": "456 Oak Ave, Pittsburgh, PA 15219"
}
```

### Payroll App
```
GET  /                    # Main page
POST /api/calculate       # Calculate paycheck
GET  /api/employees       # Get all employees
```

## Data Structure

### Employee
```javascript
{
  id: "emp-001",
  name: "John Smith",
  empId: "E001",
  freq: 26,                    // biweekly
  components: [
    { type: "salary", method: 1, amount: 3000 }
  ],
  supplemental: false,
  overtime: false
}
```

### Paycheck Result
```javascript
{
  gross: 3000,
  pretaxBenefits: 200,
  taxableWages: 2800,
  fit: 325,
  fica: { ss: 173.60, medicare: 40.60 },
  stateTax: 140,
  posttaxBenefits: 0,
  totalDeductions: 679.20,
  netPay: 2320.80
}
```

## Configuration

### Add New State

1. Create folder: `data/states/XX/`
2. Create 3 files:
   - `calculate.js` - Tax calculation logic
   - `rates_2026.js` - Tax rates, brackets, deductions
   - `XXForm.js` - Withholding form structure

### Update Tax Rates

Edit `data/federal/rates_2026.js` or state rates files. Only numbers change, no code modifications needed.

## Jurisdiction Detection

Automatic detection of:
- State
- County
- City/Municipality
- School District
- Township/Borough (where applicable)

Uses free APIs:
- Census Geocoder (FIPS codes)
- OpenStreetMap Nominatim (city/municipality)
- Census TIGER data (special districts)

## Troubleshooting

**Services not starting:**
```bash
# Check ports are available
lsof -i :5000
lsof -i :3000

# Kill process on port
kill -9 <PID>
```

**Jurisdiction detection failing:**
- Ensure both services are running
- Check network connectivity
- Verify address format is complete

**Tax calculations incorrect:**
- Verify tax rates in `data/` folder
- Check filing status selection
- Review W-4 entries

## Technologies

- Frontend: Vanilla JavaScript, HTML5, CSS3
- Backend: Node.js, Express
- Storage: LocalStorage (browser)
- APIs: Free public APIs (no keys required)

## License

MIT

## Support

For issues or questions, contact: support@akrivia.com

## Version

v1.0.0 - Released 2026

---

**Made with ❤️ by Akrivia HCM**
