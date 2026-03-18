import React from 'react';
import '../../assets/styles/CompanyRegistration.scss';

interface CompanyStepperProps {
  currentStep: number;
  steps: string[];
}

const CompanyStepper: React.FC<CompanyStepperProps> = ({ currentStep, steps }) => {
  return (
    <div className="company-stepper">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;
        
        return (
          <div key={stepNumber} className="company-step">
            <div 
              className={`company-step-circle ${isCompleted ? 'completed' : ''} ${isCurrent ? 'active' : ''}`}
            >
              {isCompleted ? '' : stepNumber}
            </div>
            <div 
              className={`company-step-label ${isCompleted ? 'completed' : ''} ${isCurrent ? 'active' : ''}`}
            >
              {step}
            </div>
            {index < steps.length - 1 && (
              <div 
                className={`company-step-line ${stepNumber < currentStep ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CompanyStepper;