// Volvo Vehicle Finance Calculator
class VolvoFinanceCalculator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.calculate(); // Initial calculation
    }

    initializeElements() {
        // Input elements
        this.numVehicles = document.getElementById('numVehicles');
        this.assetPrice = document.getElementById('assetPrice');
        this.gstPercent = document.getElementById('gstPercent');
        this.tcsPercent = document.getElementById('tcsPercent');
        this.downPayment = document.getElementById('downPayment');
        this.modeCalc = document.getElementById('modeCalc');
        this.ltvThreshold = document.getElementById('ltvThreshold');
        this.amcFunding = document.getElementById('amcFunding');
        this.cgtmse = document.getElementById('cgtmse');
        this.requiredValue = document.getElementById('requiredValue');
        this.creditGrading = document.getElementById('creditGrading');

        // Result elements
        this.totalAssetPrice = document.getElementById('totalAssetPrice');
        this.gstAmount = document.getElementById('gstAmount');
        this.tcsAmount = document.getElementById('tcsAmount');
        this.totalVehicleCost = document.getElementById('totalVehicleCost');
        this.totalDownPayment = document.getElementById('totalDownPayment');
        this.fundingRequired = document.getElementById('fundingRequired');
        this.dmxCalculation = document.getElementById('dmxCalculation');
        this.maxFunding = document.getElementById('maxFunding');
        this.ltvActual = document.getElementById('ltvActual');
        this.loanAmount = document.getElementById('loanAmount');
        this.customerContribution = document.getElementById('customerContribution');
        this.feasibilityStatus = document.getElementById('feasibilityStatus');

        // Buttons
        this.calculateBtn = document.getElementById('calculateBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.exportBtn = document.getElementById('exportBtn');
    }

    bindEvents() {
        // Auto-calculate on input change
        const inputs = [
            this.numVehicles, this.assetPrice, this.gstPercent, this.tcsPercent,
            this.downPayment, this.modeCalc, this.ltvThreshold, this.amcFunding,
            this.cgtmse, this.requiredValue, this.creditGrading
        ];

        inputs.forEach(input => {
            input.addEventListener('input', () => this.calculate());
            input.addEventListener('change', () => this.calculate());
        });

        // Button events
        this.calculateBtn.addEventListener('click', () => this.calculate());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.exportBtn.addEventListener('click', () => this.exportResults());
    }

    calculate() {
        try {
            // Get input values
            const numVehicles = parseInt(this.numVehicles.value) || 1;
            const assetPricePerVehicle = parseFloat(this.assetPrice.value) || 0;
            const gstPercent = parseFloat(this.gstPercent.value) || 0;
            const tcsPercent = parseFloat(this.tcsPercent.value) || 0;
            const downPaymentPerVehicle = parseFloat(this.downPayment.value) || 0;
            const modeCalc = parseFloat(this.modeCalc.value) || 0; // DAN (B)
            const ltvThreshold = parseFloat(this.ltvThreshold.value) || 80;
            const amcFunding = parseFloat(this.amcFunding.value) || 0; // D1
            const cgtmse = parseFloat(this.cgtmse.value) || 0; // D2
            const requiredValue = parseFloat(this.requiredValue.value) || 0; // D3

            // Calculate total asset price
            const totalAssetPrice = assetPricePerVehicle * numVehicles;

            // Calculate GST and TCS amounts
            const gstAmount = (totalAssetPrice * gstPercent) / 100;
            const tcsAmount = (totalAssetPrice * tcsPercent) / 100;

            // Calculate total vehicle cost
            const totalVehicleCost = totalAssetPrice + gstAmount + tcsAmount;

            // Calculate total down payment
            const totalDownPayment = downPaymentPerVehicle * numVehicles;

            // Calculate funding required
            const fundingRequired = totalVehicleCost - totalDownPayment;

            // DMx Calculation: (D1 + D2 + D3 + B - C)
            // Where B = modeCalc (DAN), C = downPaymentPerVehicle (per vehicle)
            const dmxCalculation = amcFunding + cgtmse + requiredValue + modeCalc - downPaymentPerVehicle;

            // Calculate maximum funding based on LTV threshold
            // Maximum Funding = (LTV Threshold / 100) * Total Asset Price
            const maxFunding = (ltvThreshold / 100) * totalAssetPrice;

            // Calculate actual LTV
            // LTV (Actual) = (Funding Required / Total Asset Price) * 100
            const ltvActual = totalAssetPrice > 0 ? (fundingRequired / totalAssetPrice) * 100 : 0;

            // Determine loan amount (minimum of funding required and max funding)
            const loanAmount = Math.min(fundingRequired, maxFunding);

            // Calculate customer contribution
            const customerContribution = totalVehicleCost - loanAmount;

            // Determine feasibility
            const isFeasible = ltvActual <= ltvThreshold && fundingRequired <= maxFunding;
            const feasibilityStatus = isFeasible ? 'Feasible' : 'Not Feasible';
            const feasibilityClass = isFeasible ? 'feasible' : 'not-feasible';

            // Update display
            this.updateResults({
                totalAssetPrice,
                gstAmount,
                tcsAmount,
                totalVehicleCost,
                totalDownPayment,
                fundingRequired,
                dmxCalculation,
                maxFunding,
                ltvActual,
                loanAmount,
                customerContribution,
                feasibilityStatus,
                feasibilityClass
            });

        } catch (error) {
            console.error('Calculation error:', error);
            this.showError('Error in calculation. Please check your inputs.');
        }
    }

    updateResults(results) {
        // Format currency
        const formatCurrency = (amount) => {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(amount);
        };

        // Update result displays
        this.totalAssetPrice.textContent = formatCurrency(results.totalAssetPrice);
        this.gstAmount.textContent = formatCurrency(results.gstAmount);
        this.tcsAmount.textContent = formatCurrency(results.tcsAmount);
        this.totalVehicleCost.textContent = formatCurrency(results.totalVehicleCost);
        this.totalDownPayment.textContent = formatCurrency(results.totalDownPayment);
        this.fundingRequired.textContent = formatCurrency(results.fundingRequired);
        this.dmxCalculation.textContent = formatCurrency(results.dmxCalculation);
        this.maxFunding.textContent = formatCurrency(results.maxFunding);
        this.ltvActual.textContent = results.ltvActual.toFixed(2) + '%';
        this.loanAmount.textContent = formatCurrency(results.loanAmount);
        this.customerContribution.textContent = formatCurrency(results.customerContribution);
        
        // Update feasibility status
        this.feasibilityStatus.textContent = results.feasibilityStatus;
        this.feasibilityStatus.className = `status ${results.feasibilityClass}`;

        // Add visual indicators
        this.addVisualIndicators(results);
    }

    addVisualIndicators(results) {
        // Add warning if LTV is too high
        const ltvElement = this.ltvActual.parentElement;
        ltvElement.classList.remove('warning', 'success');
        
        if (results.ltvActual > parseFloat(this.ltvThreshold.value)) {
            ltvElement.classList.add('warning');
        } else {
            ltvElement.classList.add('success');
        }

        // Add animation to updated values
        const resultElements = [
            this.totalAssetPrice, this.gstAmount, this.tcsAmount, this.totalVehicleCost,
            this.totalDownPayment, this.fundingRequired, this.loanAmount
        ];

        resultElements.forEach(element => {
            element.classList.add('updated');
            setTimeout(() => element.classList.remove('updated'), 300);
        });
    }

    reset() {
        // Reset to default values
        this.numVehicles.value = '1';
        this.assetPrice.value = '200000';
        this.gstPercent.value = '18';
        this.tcsPercent.value = '1';
        this.downPayment.value = '50000';
        this.modeCalc.value = '100000';
        this.ltvThreshold.value = '80';
        this.amcFunding.value = '10000';
        this.cgtmse.value = '5000';
        this.requiredValue.value = '15000';
        this.creditGrading.value = 'A';

        // Recalculate
        this.calculate();
    }

    exportResults() {
        const results = this.getCurrentResults();
        const exportData = this.formatExportData(results);
        
        // Create and download CSV
        const csv = this.convertToCSV(exportData);
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `volvo_finance_calculation_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    getCurrentResults() {
        return {
            numVehicles: this.numVehicles.value,
            assetPrice: this.assetPrice.value,
            gstPercent: this.gstPercent.value,
            tcsPercent: this.tcsPercent.value,
            downPayment: this.downPayment.value,
            totalAssetPrice: this.totalAssetPrice.textContent,
            gstAmount: this.gstAmount.textContent,
            tcsAmount: this.tcsAmount.textContent,
            totalVehicleCost: this.totalVehicleCost.textContent,
            loanAmount: this.loanAmount.textContent,
            ltvActual: this.ltvActual.textContent,
            feasibilityStatus: this.feasibilityStatus.textContent
        };
    }

    formatExportData(results) {
        return [
            ['Parameter', 'Value'],
            ['Number of Vehicles', results.numVehicles],
            ['Asset Price per Vehicle', results.assetPrice],
            ['GST Percentage', results.gstPercent + '%'],
            ['TCS Percentage', results.tcsPercent + '%'],
            ['Down Payment per Vehicle', results.downPayment],
            ['Total Asset Price', results.totalAssetPrice],
            ['GST Amount', results.gstAmount],
            ['TCS Amount', results.tcsAmount],
            ['Total Vehicle Cost', results.totalVehicleCost],
            ['Loan Amount', results.loanAmount],
            ['LTV Actual', results.ltvActual],
            ['Financing Status', results.feasibilityStatus]
        ];
    }

    convertToCSV(data) {
        return data.map(row => row.join(',')).join('\n');
    }

    showError(message) {
        // Create error notification
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-notification';
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);

        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 3000);
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VolvoFinanceCalculator();
});

// Add some utility functions for industry-standard calculations
class FinanceUtils {
    static calculateEMI(principal, rate, tenure) {
        const monthlyRate = rate / (12 * 100);
        const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                   (Math.pow(1 + monthlyRate, tenure) - 1);
        return emi;
    }

    static calculateTotalInterest(emi, tenure, principal) {
        return (emi * tenure) - principal;
    }

    static validateLTV(loanAmount, assetValue, maxLTV = 80) {
        const ltv = (loanAmount / assetValue) * 100;
        return ltv <= maxLTV;
    }

    static calculateProcessingFee(loanAmount, feePercent = 1) {
        return (loanAmount * feePercent) / 100;
    }
}