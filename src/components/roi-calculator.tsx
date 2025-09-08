'use client';

import { useState } from 'react';
import type { FormData } from '@/app/page';
import Step1 from '@/components/calculator/step1';
import Step2 from '@/components/calculator/step2';
import Step3 from '@/components/calculator/step3';
import Step4 from '@/components/calculator/step4';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface RoiCalculatorProps {
  onCalculate: (data: Partial<FormData>) => void;
  isCalculating: boolean;
}

export default function RoiCalculator({ onCalculate, isCalculating }: RoiCalculatorProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({
    problemAreas: [],
  });

  const handleNext = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (data: Partial<FormData>) => {
    const finalData = { ...formData, ...data };
    setFormData(finalData);
    onCalculate(finalData);
  };

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  return (
    <Card className="max-w-4xl mx-auto shadow-2xl shadow-primary/10 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <div className="text-center mb-4">
          <p className="text-primary font-semibold">Step {step} of {totalSteps} ({Math.round(progress)}% complete)</p>
          <CardTitle className="text-3xl font-bold mt-1">See your AI ROI in under 2 minutes</CardTitle>
          <CardDescription className="mt-2 text-lg">Answer a few questions to get a personalized ROI estimate.</CardDescription>
        </div>
        <Progress value={progress} className="w-full h-2" />
      </CardHeader>
      <CardContent className="p-6 md:p-10">
        {step === 1 && <Step1 onNext={handleNext} initialData={formData} />}
        {step === 2 && (
            <Step2 
                onNext={handleNext}
                onBack={handleBack} 
                initialData={formData} 
            />
        )}
        {step === 3 && formData.problemAreas && (
            <Step3 
                onNext={handleNext} 
                onBack={handleBack} 
                initialData={formData} 
                problemAreas={formData.problemAreas}
            />
        )}
        {step === 4 && (
          <Step4
            onBack={handleBack}
            onSubmit={handleSubmit}
            isCalculating={isCalculating}
            initialData={formData}
          />
        )}
      </CardContent>
    </Card>
  );
}
