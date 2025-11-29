'use client';

import { useState } from 'react';

export default function ROICalculator() {
  const [investment, setInvestment] = useState('');
  const [monthlySavings, setMonthlySavings] = useState('');
  const [months, setMonths] = useState('12');
  
  const calculateROI = () => {
    const inv = parseFloat(investment) || 0;
    const savings = parseFloat(monthlySavings) || 0;
    const period = parseInt(months) || 1;
    
    if (inv === 0 || savings === 0) return null;
    
    const totalSavings = savings * period;
    const netProfit = totalSavings - inv;
    const roiPercentage = ((netProfit / inv) * 100).toFixed(1);
    const paybackMonths = Math.ceil(inv / savings);
    
    return {
      totalSavings,
      netProfit,
      roiPercentage,
      paybackMonths
    };
  };

  const results = calculateROI();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        ROI Calculator
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Initial Investment ($)
          </label>
          <input
            type="number"
            value={investment}
            onChange={(e) => setInvestment(e.target.value)}
            placeholder="e.g., 5000"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 bg-white"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estimated Monthly Savings ($)
          </label>
          <input
            type="number"
            value={monthlySavings}
            onChange={(e) => setMonthlySavings(e.target.value)}
            placeholder="e.g., 500"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 bg-white"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time Period (Months)
          </label>
          <select
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 bg-white"
          >
            <option value="6">6 Months</option>
            <option value="12">12 Months</option>
            <option value="24">24 Months</option>
            <option value="36">36 Months</option>
          </select>
        </div>
      </div>

      {results && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3">ROI Results:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Total Savings:</span>
              <span className="font-semibold">${results.totalSavings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Net Profit:</span>
              <span className={`font-semibold ${results.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${results.netProfit.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>ROI Percentage:</span>
              <span className={`font-semibold ${parseFloat(results.roiPercentage) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {results.roiPercentage}%
              </span>
            </div>
            <div className="flex justify-between">
              <span>Payback Period:</span>
              <span className="font-semibold">{results.paybackMonths} months</span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 text-xs text-gray-500 text-center">
        Note: This is an estimate. Actual results may vary.
      </div>
    </div>
  );
}