import { Button, Card, Label, TextInput } from "flowbite-react";
import React, { useState } from "react";
import Inward from "../components/Inward";
import DropdownComp from "../../../shared/DropdownComp";

export default function ClientSummarypage() {
  const [step, setStep] = useState(1);
  const nextStep1 = () => setStep((prev) => Math.min(prev + 1, 10));
  const prevStep1 = () => setStep((prev) => Math.max(prev - 1, 1));
  return (
    <div>
      <Card className="max-w-xlg">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h6 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Client Journey
            </h6>
            <Button pill>Back</Button>
          </div>
          <div>
            <ol className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-gray-500 shadow-sm sm:p-4 sm:text-base dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
              {[
                "inward",
                "address",
                "holder",
                "bank details",
                "proof",
                "Consent",
                "miscellenous",
                "family details",
                "other details",
              ].map((label, index) => {
                const currentStep = index + 1;
                const isActive = currentStep === step;
                const isCompleted = currentStep < step;

                return (
                  <li
                    key={index}
                    className={`flex items-center ${
                      isActive
                        ? "text-blue-600 dark:text-blue-400"
                        : isCompleted
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    <span
                      className={`me-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                        isActive
                          ? "border-blue-600 bg-blue-100 text-blue-600 dark:border-blue-400 dark:bg-blue-900 dark:text-blue-300"
                          : isCompleted
                            ? "border-green-600 bg-green-100 text-green-600 dark:border-green-400 dark:bg-green-900 dark:text-green-300"
                            : "border-gray-400 bg-gray-100 text-gray-500 dark:border-gray-500 dark:bg-gray-700 dark:text-gray-300"
                      } `}
                    >
                      {isCompleted ? "✓" : currentStep}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                    {currentStep !== 6 && (
                      <span className="mx-2 h-[2px] w-6 flex-shrink-0 bg-gray-300 sm:w-10 dark:bg-gray-600"></span>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Step content */}
            <div className="mt-6">
              {step === 1 && <Inward />}
              {step === 2 && <div></div>}
              {step === 3 && <div></div>}
              {step === 4 && <div></div>}

              {step === 5 && <div></div>}
              {step === 6 && <div></div>}
            </div>
            <div className="mt-6 flex w-full justify-between">
              {/* Left-aligned Previous */}
              <Button
                onClick={prevStep1}
                disabled={step === 1}
                className="px-6"
              >
                Previous
              </Button>

              {/* Right-aligned Next/Submit */}
              {step < 9 ? (
                <Button onClick={nextStep1} color="blue" className="px-6">
                  Next
                </Button>
              ) : (
                <Button color="green" className="px-6">
                  Submit
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
