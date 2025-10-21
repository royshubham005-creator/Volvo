# Volvo Vehicle Finance Calculator

A comprehensive interactive web application for calculating vehicle financing options for Volvo commercial vehicles, built specifically for CRM implementation.

## Features

### 🚛 Multi-Vehicle Support
- Calculate financing for multiple vehicles simultaneously
- All calculations automatically scale with vehicle quantity
- Individual vehicle pricing with bulk calculations

### 💰 Comprehensive Financial Calculations
- **Asset Price**: Base vehicle cost per unit
- **GST & TCS**: Percentage-based tax calculations
- **Down Payment**: Customer contribution per vehicle
- **LTV Analysis**: Loan-to-Value ratio validation
- **DMx Calculation**: Industry-standard funding formula
- **Maximum Funding**: Based on LTV thresholds

### 📊 Real-Time Calculations
- Instant updates as you modify inputs
- Visual indicators for feasibility status
- Industry-standard validation rules

### 🎨 Modern UI/UX
- Responsive design for all devices
- Volvo brand colors and styling
- Intuitive input validation
- Export functionality for results

## Calculation Logic

### Core Formulas

1. **Total Asset Price** = Asset Price × Number of Vehicles
2. **GST Amount** = (Total Asset Price × GST%) / 100
3. **TCS Amount** = (Total Asset Price × TCS%) / 100
4. **Total Vehicle Cost** = Total Asset Price + GST Amount + TCS Amount
5. **Total Down Payment** = Down Payment per Vehicle × Number of Vehicles
6. **Funding Required** = Total Vehicle Cost - Total Down Payment
7. **DMx Calculation** = D1 + D2 + D3 + B - C
   - D1 = AMC Funding
   - D2 = CGTMSE
   - D3 = Required Value
   - B = Mode Calc (DAN)
   - C = Down Payment per Vehicle
8. **Maximum Funding** = (LTV Threshold% / 100) × Total Asset Price
9. **LTV Actual** = (Funding Required / Total Asset Price) × 100
10. **Loan Amount** = Minimum of (Funding Required, Maximum Funding)
11. **Customer Contribution** = Total Vehicle Cost - Loan Amount

### Example Calculation

**Scenario**: 2 Volvo trucks at ₹2,00,000 each

#### Input Parameters:
- Number of Vehicles: 2
- Asset Price per Vehicle: ₹2,00,000
- GST: 18%
- TCS: 1%
- Down Payment per Vehicle: ₹50,000
- LTV Threshold: 80%
- Mode Calc (DAN): ₹1,00,000
- AMC Funding (D1): ₹10,000
- CGTMSE (D2): ₹5,000
- Required Value (D3): ₹15,000

#### Calculations:
1. **Total Asset Price**: ₹2,00,000 × 2 = ₹4,00,000
2. **GST Amount**: (₹4,00,000 × 18%) = ₹72,000
3. **TCS Amount**: (₹4,00,000 × 1%) = ₹4,000
4. **Total Vehicle Cost**: ₹4,00,000 + ₹72,000 + ₹4,000 = ₹4,76,000
5. **Total Down Payment**: ₹50,000 × 2 = ₹1,00,000
6. **Funding Required**: ₹4,76,000 - ₹1,00,000 = ₹3,76,000
7. **DMx Calculation**: ₹10,000 + ₹5,000 + ₹15,000 + ₹1,00,000 - ₹50,000 = ₹80,000
8. **Maximum Funding**: (80% / 100) × ₹4,00,000 = ₹3,20,000
9. **LTV Actual**: (₹3,76,000 / ₹4,00,000) × 100 = 94%
10. **Loan Amount**: Min(₹3,76,000, ₹3,20,000) = ₹3,20,000
11. **Customer Contribution**: ₹4,76,000 - ₹3,20,000 = ₹1,56,000

#### Result:
- **Status**: Not Feasible (LTV 94% exceeds 80% threshold)
- **Required Additional Down Payment**: ₹56,000

## File Structure

```
/workspace/
├── index.html          # Main HTML structure
├── styles.css          # Volvo-branded CSS styling
├── script.js           # JavaScript calculation logic
└── README.md           # Documentation
```

## Usage Instructions

### Getting Started
1. Open `index.html` in a web browser
2. Enter vehicle and financing details
3. View real-time calculations and feasibility status
4. Export results as CSV for record-keeping

### Input Fields

#### Vehicle Details
- **Number of Vehicles**: Quantity of vehicles to finance
- **Asset Price**: Base price per vehicle (excluding taxes)

#### Tax Configuration
- **GST (%)**: Goods and Services Tax percentage
- **TCS (%)**: Tax Collected at Source percentage

#### Financing Parameters
- **Down Payment**: Customer contribution per vehicle
- **Mode Calc (DAN)**: Dealer Advance Note value
- **LTV Threshold**: Maximum loan-to-value ratio allowed

#### Funding Components
- **AMC Funding (D1)**: Asset Management Company funding
- **CGTMSE (D2)**: Credit Guarantee Trust for Micro and Small Enterprises
- **Required Value (D3)**: Additional required funding value

#### Risk Assessment
- **Provisional Credit Grading**: Customer credit rating (A-D)

### Output Sections

#### Vehicle Cost Breakdown
- Total asset price across all vehicles
- GST and TCS amounts in INR
- Complete vehicle cost including taxes

#### Funding Analysis
- Down payment requirements
- Funding gap analysis
- DMx calculation results
- Maximum available funding
- Actual LTV percentage

#### Financing Summary
- Final loan amount
- Customer total contribution
- Feasibility status with visual indicators

## Technical Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Print-friendly layouts

### Accessibility
- Keyboard navigation support
- High contrast mode compatibility
- Screen reader friendly

### Export Functionality
- CSV export of all calculations
- Timestamped file names
- Complete parameter and result set

### Real-time Validation
- Input range validation
- LTV threshold checking
- Visual status indicators
- Error handling and notifications

## Industry Standards Compliance

### LTV Calculations
- Standard loan-to-value ratio formulas
- Industry-accepted thresholds
- Risk-based adjustments

### Tax Calculations
- Current GST rate compliance
- TCS calculation standards
- Accurate percentage-to-amount conversions

### Credit Assessment
- Standard grading scales (A-D)
- Risk-based funding limits
- Industry-standard DMx formula

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Customization Options

### Styling
- Volvo brand colors and fonts
- Customizable themes in CSS variables
- Responsive breakpoints

### Calculations
- Configurable formulas in JavaScript
- Easy parameter adjustments
- Industry-specific modifications

## Support

For technical support or feature requests, please refer to the implementation documentation or contact the development team.

---

**Built for Volvo CRM Implementation**  
*Professional vehicle finance calculation solution*