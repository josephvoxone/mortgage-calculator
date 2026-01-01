import React, { useState, useMemo } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonFooter,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, calculateMortgage, monthlyToWeekly } from '@/utils/mortgage';
import { Home, DollarSign, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const PRICE_OPTIONS = [
  { value: 450000, label: 'Starter', icon: '🏠', tagline: 'Perfect for singles or couples starting out' },
  { value: 550000, label: 'Family', icon: '🏡', tagline: 'Ideal for a family with 1-2 kids' },
  { value: 700000, label: 'Premium', icon: '🏘️', tagline: 'Spacious living for growing families' },
  { value: 900000, label: 'Luxury', icon: '🏰', tagline: 'Premium lifestyle with all the extras' },
];

type Step = 1 | 2;

const Calculator: React.FC = () => {
  const history = useHistory();
  const [step, setStep] = useState<Step>(1);
  const [rentAmount, setRentAmount] = useState<string>('500');
  const [rentPeriod, setRentPeriod] = useState<'weekly' | 'monthly'>('weekly');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState<number>(1);

  const selectedPrice = PRICE_OPTIONS[selectedPriceIndex].value;

  // Constants
  const INTEREST_RATE = 6.5;
  const LOAN_TERM = 30;
  const DEPOSIT_PERCENT = 10;

  // Calculate mortgage details for selected price
  const mortgageDetails = useMemo(() => {
    const deposit = selectedPrice * (DEPOSIT_PERCENT / 100);
    const loanAmount = selectedPrice - deposit;
    const monthlyPayment = calculateMortgage(loanAmount, INTEREST_RATE, LOAN_TERM);
    const weeklyPayment = monthlyToWeekly(monthlyPayment);
    return { deposit, loanAmount, monthlyPayment, weeklyPayment };
  }, [selectedPrice]);

  // Calculate monthly rent
  const monthlyRent = useMemo(() => {
    const amount = parseFloat(rentAmount) || 0;
    return rentPeriod === 'weekly' ? amount * 52 / 12 : amount;
  }, [rentAmount, rentPeriod]);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 2) as Step);
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1) as Step);

  const goToResults = () => {
    history.push('/results', {
      monthlyRent,
      selectedPrice,
      rentPeriod,
      rentAmount,
    });
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="bg-transparent">
          <IonTitle>
            <span style={{ fontFamily: "'Momo Signature', cursive" }}>Rent</span> vs{' '}
            <span className="text-neutral-500 capitalize tracking-tight" style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}>Build</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding bg-white" fullscreen>
        <div className="max-w-md mx-auto pb-24">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Step {step} of 2</span>
              <span>{Math.round((step / 2) * 100)}%</span>
            </div>
            <Progress value={(step / 2) * 100} />
          </div>

          {/* Step 1: Rent Input */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">What's your current rent?</h2>
                <p className="text-muted-foreground">Enter how much you're paying now</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button
                    variant={rentPeriod === 'weekly' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setRentPeriod('weekly')}
                  >
                    Weekly
                  </Button>
                  <Button
                    variant={rentPeriod === 'monthly' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setRentPeriod('monthly')}
                  >
                    Monthly
                  </Button>
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">$</span>
                  <Input
                    type="number"
                    value={rentAmount}
                    onChange={(e) => setRentAmount(e.target.value)}
                    className="pl-8 text-2xl h-16 text-center font-semibold"
                    placeholder="500"
                  />
                </div>

                <p className="text-center text-muted-foreground">
                  {formatCurrency(monthlyRent)} / month
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Price Selection with Swiper */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold mb-2">Choose your price range</h2>
                <p className="text-muted-foreground">Swipe to select the home that fits your budget</p>
              </div>

              <div className="-mx-4">
                <Swiper
                  modules={[Pagination]}
                  spaceBetween={16}
                  slidesPerView={1.2}
                  centeredSlides={true}
                  pagination={{ clickable: true }}
                  initialSlide={selectedPriceIndex}
                  onSlideChange={(swiper) => setSelectedPriceIndex(swiper.activeIndex)}
                  className="pb-10"
                >
                  {PRICE_OPTIONS.map((option, index) => (
                    <SwiperSlide key={option.value}>
                      <div
                        className={cn(
                          "bg-white rounded-2xl p-6 text-center transition-all duration-300 min-h-[280px] flex flex-col justify-center items-center",
                          selectedPriceIndex === index
                            ? "opacity-100 scale-100"
                            : "opacity-40 scale-95"
                        )}
                      >
                        <h3 className="text-3xl mb-6">
                          <span style={{ fontFamily: "'Momo Signature', cursive" }}>{option.label}</span>{' '}
                          <span className="text-neutral-500 capitalize tracking-tight" style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}>Home</span>
                        </h3>
                        <div className="text-7xl mb-6">{option.icon}</div>
                        <p className="text-2xl font-bold text-neutral-900">
                          {formatCurrency(option.value)}
                        </p>
                        <p className="text-sm text-muted-foreground mt-3">
                          {option.tagline}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <p className="text-center text-muted-foreground text-sm mb-6">
                ← Swipe to explore options →
              </p>

              {/* Quick Details */}
              <div className="bg-neutral-50 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Deposit Required (10%)</span>
                  <span className="font-semibold">{formatCurrency(mortgageDetails.deposit)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Est. Weekly Payment</span>
                  <span className="font-semibold">{formatCurrency(mortgageDetails.weeklyPayment)}/wk</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Est. Monthly Payment</span>
                  <span className="font-semibold">{formatCurrency(mortgageDetails.monthlyPayment)}/mo</span>
                </div>
                <div className="border-t pt-3 flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Interest Rate</span>
                  <span className="font-medium text-sm">{INTEREST_RATE}% p.a. / {LOAN_TERM} years</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </IonContent>

      {/* Footer with navigation buttons */}
      <IonFooter className="ion-no-border">
        <IonToolbar className="bg-white border-t border-neutral-200 px-4 pt-3 pb-8">
          <div className="max-w-md mx-auto">
            {step === 1 && (
              <Button onClick={nextStep} className="w-full h-12 rounded-xl" size="lg">
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            {step === 2 && (
              <div className="flex gap-3">
                <Button onClick={prevStep} variant="outline" className="flex-1 h-12 rounded-xl">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={goToResults} className="flex-1 h-12 rounded-xl">
                  See Results
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
};

export default Calculator;
