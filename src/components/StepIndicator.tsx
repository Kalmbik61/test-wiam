import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  return (
    <div className="mb-8">
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={index}
            className={`
              flex-1 h-1 rounded-full transition-all duration-300
              ${index < currentStep ? 'bg-primary' : 'bg-gray-300'}
            `}
          />
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Шаг {currentStep} из {totalSteps}
        </p>
      </div>
    </div>
  );
};
