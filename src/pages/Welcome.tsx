import React, { useState, useEffect } from 'react';
import { IonContent, IonPage } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const Welcome: React.FC = () => {
  const history = useHistory();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    // Wait for fonts to load
    document.fonts.ready.then(() => {
      setFontsLoaded(true);
    });
  }, []);

  return (
    <IonPage>
      <IonContent className="ion-padding" scrollY={false}>
        {/* White background */}
        <div className="absolute inset-0 bg-white" />

        {/* Full screen noise overlay */}
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Bottom semi-circle gradient with blur - no animation */}
        <div
          className="absolute bottom-0 left-0 right-0 flex justify-center overflow-hidden"
          style={{ height: '60%' }}
        >
          <div
            className="w-[150vw] aspect-square rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle at center, #171717 0%, #262626 25%, #525252 45%, #a3a3a3 60%, transparent 75%)',
              transform: 'translateY(50%)',
            }}
          />
        </div>

        {/* Content - only animate after fonts loaded */}
        {fontsLoaded && (
          <div className="relative z-10 flex flex-col justify-between h-full py-8 px-2">
            {/* Top section */}
            <motion.div
              className="text-center pt-8"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 rounded-full text-neutral-600 text-sm mb-6">
                <Home className="w-4 h-4" />
                <span>Home Ownership Calculator</span>
              </div>
            </motion.div>

            {/* Middle section - Main title */}
            <div className="text-center space-y-6 -mt-12">
              <motion.h1
                className="text-5xl md:text-6xl font-semibold text-neutral-900 leading-tight"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <span style={{ fontFamily: "'Momo Signature', cursive" }}>Rent</span> vs {' '}
                <span className="text-neutral-500 capitalize tracking-tight" style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}>Build</span>
              </motion.h1>
              <motion.p
                className="text-neutral-500 text-lg max-w-xs mx-auto leading-relaxed"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Discover if buying a home is more affordable than you think
              </motion.p>
            </div>

            {/* Bottom section - CTA */}
            <motion.div
              className="space-y-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {/* CTA Button */}
              <Button
                onClick={() => history.push('/calculator')}
                className="w-full h-14 text-lg bg-neutral-900 text-white hover:bg-neutral-800 rounded-2xl font-medium"
                size="lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <p className="text-center text-neutral-400 text-xs">
                Takes less than 2 minutes
              </p>
            </motion.div>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Welcome;
