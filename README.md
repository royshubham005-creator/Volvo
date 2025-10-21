# Volvo Vehicle Finance Calculator

A simple, self-contained web UI for calculating funding amounts for Volvo vehicle financing, following the spreadsheet terminology A–F. Supports multiple vehicles and accepts GST/TCS as percentages with real-time updates.

## Run locally
Open `index.html` in any modern browser. No build or server required.

## Inputs
- Number of vehicles
- Asset price per vehicle
- GST % and TCS % (applied to asset price)
- LTV Base (B) mode: Asset Only, Total Invoice, or Custom value
- Down payment % (of total invoice)
- D1: AMC Funding per vehicle (amount)
- D2: CGTMSE per vehicle (amount)
- LTV Threshold %

## Outputs
- Total invoice per vehicle and total
- Down payment amount
- B total (base for LTV)
- DMx (max funding allowed by LTV)
- Net loan requirement
- D3 (bank funding, capped by DMx)
- D (total funding = D1 + D2 + D3)
- E (LTV actual)
- F (provisional credit grade)

## Example
Click the "Prefill Example" button to load a sample scenario:
- Asset price: 200 per vehicle
- GST 18%, TCS 1%
- Vehicles: 1
- Down payment: 5%
- LTV threshold: 85%
- D1, D2: 0

All totals scale linearly when you change the number of vehicles.
