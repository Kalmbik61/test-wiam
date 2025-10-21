import React from 'react';
import { StepIndicator } from './StepIndicator';

interface LayoutProps {
  children: React.ReactNode;
  currentStep: number;
  title: string;
  subtitle?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentStep,
  title,
  subtitle,
}) => {
  return (
    <div className="w-full max-w-lg">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 fade-in">
        <StepIndicator currentStep={currentStep} totalSteps={3} />

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
};
