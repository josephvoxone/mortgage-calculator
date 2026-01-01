import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
} from '@ionic/react';
import { useLocation, useHistory } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  calculateMortgage,
  monthlyToWeekly,
  calculateWealthComparison,
  formatCurrency
} from '@/utils/mortgage';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface LocationState {
  monthlyRent: number;
  selectedPrice: number;
  rentPeriod: 'weekly' | 'monthly';
  rentAmount: string;
}

const INTEREST_RATE = 6.5;
const LOAN_TERM = 30;
const DEPOSIT_PERCENT = 10;
const PROPERTY_APPRECIATION = 3;

type TabType = 'overview' | 'projection' | 'details';

const Results: React.FC = () => {
  const location = useLocation<LocationState>();
  const history = useHistory();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const { monthlyRent = 2167, selectedPrice = 550000 } = location.state || {};

  // Calculate mortgage details
  const deposit = selectedPrice * (DEPOSIT_PERCENT / 100);
  const loanAmount = selectedPrice - deposit;
  const monthlyPayment = calculateMortgage(loanAmount, INTEREST_RATE, LOAN_TERM);
  const weeklyPayment = monthlyToWeekly(monthlyPayment);
  const weeklyRent = monthlyRent * 12 / 52;

  // Calculate total payments over loan term
  const totalMortgagePayments = monthlyPayment * 12 * LOAN_TERM;
  const totalInterestPaid = totalMortgagePayments - loanAmount;

  // 10 year projections
  const wealthComparison = calculateWealthComparison(
    monthlyRent,
    monthlyPayment,
    selectedPrice,
    10
  );

  // Comparison percentages
  const monthlyDifference = monthlyPayment - monthlyRent;
  const percentageDifference = ((monthlyPayment - monthlyRent) / monthlyRent * 100);
  const wealthAdvantagePercent = (wealthComparison.wealthDifference / wealthComparison.rentTotal * 100);

  // Generate chart data for 10 years
  const chartData = Array.from({ length: 11 }, (_, year) => {
    const rentPaid = monthlyRent * 12 * year;
    const mortgagePaid = monthlyPayment * 12 * year;
    const propertyValue = selectedPrice * Math.pow(1 + PROPERTY_APPRECIATION / 100, year);
    const equityBuilt = deposit + calculateEquityBuilt(loanAmount, INTEREST_RATE, year);
    const netWorthBuying = propertyValue - (loanAmount - (equityBuilt - deposit));

    return {
      year: `Yr ${year}`,
      rent: Math.round(rentPaid),
      equity: Math.round(equityBuilt),
      propertyValue: Math.round(propertyValue),
    };
  });

  // Property value projections
  const propertyValue5yr = selectedPrice * Math.pow(1 + PROPERTY_APPRECIATION / 100, 5);
  const propertyValue10yr = selectedPrice * Math.pow(1 + PROPERTY_APPRECIATION / 100, 10);
  const propertyValue20yr = selectedPrice * Math.pow(1 + PROPERTY_APPRECIATION / 100, 20);
  const propertyValue30yr = selectedPrice * Math.pow(1 + PROPERTY_APPRECIATION / 100, 30);

  // Equity built over time
  const equityAfter5yr = calculateEquityBuilt(loanAmount, INTEREST_RATE, 5);
  const equityAfter10yr = calculateEquityBuilt(loanAmount, INTEREST_RATE, 10);
  const equityAfter20yr = calculateEquityBuilt(loanAmount, INTEREST_RATE, 20);

  // Rent vs Buy comparison
  const totalRent10yr = monthlyRent * 12 * 10;
  const totalRent30yr = monthlyRent * 12 * 30;

  // Net worth comparison at 10 years
  const homeownerNetWorth10yr = propertyValue10yr - (loanAmount - equityAfter10yr) + deposit;

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview' },
    { id: 'projection' as TabType, label: 'Projection' },
    { id: 'details' as TabType, label: 'Details' },
  ];

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-transparent">
          <IonTitle className="text-center">
            <span style={{ fontFamily: "'Momo Signature', cursive" }}>Rent</span> vs{' '}
            <span className="text-neutral-500 capitalize tracking-tight" style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}>Build</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding bg-white" fullscreen>
        <div className="max-w-md mx-auto pb-8 space-y-4">
          {/* Header */}
          <motion.div
            className="text-center mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Animated Checkmark */}
            <motion.div
              className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2
              }}
            >
              <motion.svg
                className="w-8 h-8 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                />
              </motion.svg>
            </motion.div>
            <h2 className="text-xl font-semibold mb-1">Your Results</h2>
            <p className="text-muted-foreground text-sm">Complete analysis of your rent vs buy comparison</p>
          </motion.div>

          {/* Comparison Hero Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
          <Card className="bg-neutral-900 text-white">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-neutral-400 text-xs mb-1">Your Rent</p>
                  <p className="text-xl font-bold">{formatCurrency(weeklyRent)}/wk</p>
                </div>
                <div>
                  <p className="text-neutral-400 text-xs mb-1">Mortgage</p>
                  <p className="text-xl font-bold">{formatCurrency(weeklyPayment)}/wk</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-neutral-700 text-center">
                <p className="text-neutral-400 text-xs mb-1">
                  {monthlyDifference > 0 ? 'Extra per month to own' : 'Save per month by owning'}
                </p>
                <p className="text-2xl font-bold">
                  {monthlyDifference > 0 ? '+' : ''}{formatCurrency(Math.abs(monthlyDifference))}
                  <span className="text-sm font-normal text-neutral-400 ml-2">
                    ({percentageDifference > 0 ? '+' : ''}{percentageDifference.toFixed(0)}%)
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* 10 Year Advantage */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
          <Card className="bg-neutral-50 border-0">
            <CardContent className="p-4 text-center">
              <p className="text-muted-foreground text-xs mb-1">10 Year Wealth Advantage</p>
              <p className="text-3xl font-bold text-neutral-900">
                +{formatCurrency(wealthComparison.wealthDifference)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {wealthAdvantagePercent.toFixed(0)}% better than renting
              </p>
            </CardContent>
          </Card>
          </motion.div>

          {/* Tabs */}
          <motion.div
            className="flex gap-1 bg-neutral-100 p-1 rounded-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all",
                  activeTab === tab.id
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700"
                )}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Tab Content */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Chart */}
              <Card>
                <CardHeader className="pb-2 pt-4 px-4">
                  <CardTitle className="text-sm font-medium">Equity vs Rent Over Time</CardTitle>
                </CardHeader>
                <CardContent className="px-2 pb-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#171717" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#171717" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorRent" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a3a3a3" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#a3a3a3" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="year"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10, fill: '#a3a3a3' }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10, fill: '#a3a3a3' }}
                          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                          tickCount={5}
                          width={45}
                        />
                        <Tooltip
                          formatter={(value) => formatCurrency(value as number)}
                          labelStyle={{ color: '#171717' }}
                        />
                        <Area
                          type="monotone"
                          dataKey="equity"
                          stroke="#171717"
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorEquity)"
                          name="Your Equity"
                        />
                        <Area
                          type="monotone"
                          dataKey="rent"
                          stroke="#a3a3a3"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          fillOpacity={1}
                          fill="url(#colorRent)"
                          name="Rent Paid (Lost)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 mt-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-neutral-900"></div>
                      <span className="text-muted-foreground">Your Equity</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-neutral-400 border-dashed"></div>
                      <span className="text-muted-foreground">Rent Paid</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Summary */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purchase Price</span>
                  <span className="font-medium">{formatCurrency(selectedPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit (10%)</span>
                  <span className="font-medium">{formatCurrency(deposit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Loan Amount</span>
                  <span className="font-medium">{formatCurrency(loanAmount)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Interest Rate</span>
                  <span className="font-medium">{INTEREST_RATE}% / {LOAN_TERM}yr</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projection' && (
            <div className="space-y-4">
              {/* Property Value */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-medium text-xs text-muted-foreground mb-3">Property Value ({PROPERTY_APPRECIATION}% p.a.)</p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Today</span>
                  <span className="font-medium">{formatCurrency(selectedPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">5 Years</span>
                  <span className="font-medium">{formatCurrency(propertyValue5yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">10 Years</span>
                  <span className="font-medium">{formatCurrency(propertyValue10yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">20 Years</span>
                  <span className="font-medium">{formatCurrency(propertyValue20yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">30 Years</span>
                  <span className="font-medium">{formatCurrency(propertyValue30yr)}</span>
                </div>
              </div>

              {/* Equity Timeline */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-medium text-xs text-muted-foreground mb-3">Equity Building</p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Initial (Deposit)</span>
                  <span className="font-medium">{formatCurrency(deposit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">After 5 Years</span>
                  <span className="font-medium">{formatCurrency(deposit + equityAfter5yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">After 10 Years</span>
                  <span className="font-medium">{formatCurrency(deposit + equityAfter10yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">After 20 Years</span>
                  <span className="font-medium">{formatCurrency(deposit + equityAfter20yr)}</span>
                </div>
              </div>

              {/* Rent Cost */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-medium text-xs text-muted-foreground mb-3">Cost of Renting (Lost Money)</p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Annual</span>
                  <span className="font-medium">{formatCurrency(monthlyRent * 12)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">5 Years</span>
                  <span className="font-medium">{formatCurrency(monthlyRent * 12 * 5)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">10 Years</span>
                  <span className="font-medium">{formatCurrency(totalRent10yr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">30 Years</span>
                  <span className="font-medium">{formatCurrency(totalRent30yr)}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-4">
              {/* Payment Comparison */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-medium text-xs text-muted-foreground mb-3">Payment Summary</p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Weekly Rent</span>
                  <span className="font-medium">{formatCurrency(weeklyRent)}/wk</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Weekly Mortgage</span>
                  <span className="font-medium">{formatCurrency(weeklyPayment)}/wk</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Rent</span>
                  <span className="font-medium">{formatCurrency(monthlyRent)}/mo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Mortgage</span>
                  <span className="font-medium">{formatCurrency(monthlyPayment)}/mo</span>
                </div>
              </div>

              {/* Loan Details */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-medium text-xs text-muted-foreground mb-3">Loan Breakdown</p>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purchase Price</span>
                  <span className="font-medium">{formatCurrency(selectedPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit ({DEPOSIT_PERCENT}%)</span>
                  <span className="font-medium">{formatCurrency(deposit)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Loan Amount</span>
                  <span className="font-medium">{formatCurrency(loanAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Interest Rate</span>
                  <span className="font-medium">{INTEREST_RATE}% p.a.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Loan Term</span>
                  <span className="font-medium">{LOAN_TERM} years</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Total Repayments</span>
                  <span className="font-medium">{formatCurrency(totalMortgagePayments)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Interest</span>
                  <span className="font-medium">{formatCurrency(totalInterestPaid)}</span>
                </div>
              </div>

              {/* Assumptions */}
              <div className="bg-neutral-50 rounded-xl p-4 text-xs text-muted-foreground space-y-1">
                <p className="font-medium mb-2">Assumptions</p>
                <p>• Interest rate: {INTEREST_RATE}% p.a. (fixed)</p>
                <p>• Property appreciation: {PROPERTY_APPRECIATION}% per year</p>
                <p>• Rent assumed constant</p>
                <p>• Excludes: stamp duty, legal fees, maintenance</p>
              </div>
            </div>
          )}
          </motion.div>

          {/* Completed Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button
              onClick={() => history.push('/')}
              className="w-full h-14 rounded-xl text-lg"
              size="lg"
            >
              Completed
            </Button>

            {/* Disclaimer */}
            <p className="text-xs text-center text-muted-foreground px-4 mt-4">
              *This report is for illustrative purposes only and does not constitute financial advice.
            </p>
          </motion.div>
        </div>
      </IonContent>
    </IonPage>
  );
};

// Helper function to calculate equity built over years
function calculateEquityBuilt(principal: number, rate: number, years: number): number {
  const monthlyRate = rate / 12 / 100;
  const totalPayments = 30 * 12;
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
                         (Math.pow(1 + monthlyRate, totalPayments) - 1);

  let balance = principal;
  const paymentsToMake = years * 12;

  for (let i = 0; i < paymentsToMake; i++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = monthlyPayment - interestPayment;
    balance -= principalPayment;
  }

  return principal - balance;
}

export default Results;
