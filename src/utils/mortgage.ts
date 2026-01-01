/**
 * Calculate monthly mortgage payment using PMT formula
 * @param principal - Loan amount
 * @param annualRate - Annual interest rate (percentage, e.g., 6.5 for 6.5%)
 * @param years - Loan term in years
 * @returns Monthly payment amount
 */
export function calculateMortgage(
  principal: number,
  annualRate: number,
  years: number
): number {
  const monthlyRate = annualRate / 12 / 100;
  const numberOfPayments = years * 12;

  if (monthlyRate === 0) {
    return principal / numberOfPayments;
  }

  const payment =
    principal *
    ((monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1));

  return payment;
}

/**
 * Calculate weekly payment from monthly
 */
export function monthlyToWeekly(monthly: number): number {
  return (monthly * 12) / 52;
}

/**
 * Calculate total interest paid over loan term
 */
export function calculateTotalInterest(
  principal: number,
  monthlyPayment: number,
  years: number
): number {
  const totalPaid = monthlyPayment * years * 12;
  return totalPaid - principal;
}

/**
 * Calculate equity built over time vs rent
 * @param monthlyRent - Current monthly rent
 * @param monthlyMortgage - Monthly mortgage payment
 * @param propertyValue - Property purchase price
 * @param years - Number of years to project
 * @param appreciationRate - Annual property appreciation rate (e.g., 3 for 3%)
 * @returns Wealth difference between owning vs renting
 */
export function calculateWealthComparison(
  monthlyRent: number,
  monthlyMortgage: number,
  propertyValue: number,
  years: number,
  appreciationRate: number = 3
): {
  rentTotal: number;
  mortgageTotal: number;
  equityBuilt: number;
  propertyValueAfter: number;
  wealthDifference: number;
} {
  const rentTotal = monthlyRent * 12 * years;
  const mortgageTotal = monthlyMortgage * 12 * years;

  // Property appreciation
  const propertyValueAfter =
    propertyValue * Math.pow(1 + appreciationRate / 100, years);
  const appreciation = propertyValueAfter - propertyValue;

  // Simplified equity calculation (assumes linear principal payoff)
  const equityFromPayments = mortgageTotal * 0.4; // Rough estimate of principal portion
  const equityBuilt = equityFromPayments + appreciation;

  const wealthDifference = equityBuilt - (mortgageTotal - rentTotal);

  return {
    rentTotal,
    mortgageTotal,
    equityBuilt,
    propertyValueAfter,
    wealthDifference,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format currency with cents
 */
export function formatCurrencyWithCents(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
