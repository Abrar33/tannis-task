// src/components/SubscriptionTab.jsx
"use client";

import { Check, ArrowRight } from "lucide-react";

const subscriptionPlans = [
  {
    name: "Basic",
    price: 12,
    description:
      "Potter ipsum wand elf parchment wingardium. Candles he minister wand hall rock-cake trevor harry rise, Parvati.",
    features: [
      "Patient summaries",
      "Appointment scheduling",
      "Unlimited encounters",
      "Specialty referral letters",
    ],
    isCurrent: true,
  },
  {
    name: "Pro",
    price: 25, // Adjusted price for Pro, though not shown in image
    description:
      "Potter ipsum wand elf parchment wingardium. Candles he minister wand hall rock-cake trevor harry rise, Parvati.",
    features: [
      "Patient summaries",
      "Appointment scheduling",
      "Unlimited encounters",
      "Specialty referral letters",
      "Priority Support", // Added extra feature for differentiation
    ],
    isCurrent: false,
  },
];

const SubscriptionTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-0">
      {subscriptionPlans.map((plan) => (
        <div
          key={plan.name}
          className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h2>

          {/* Subscribe/Current Badge */}
          <div
            className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 ${
              plan.isCurrent
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {plan.isCurrent
              ? `Subscribed $${plan.price}`
              : `Subscribe $${plan.price}`}
          </div>

          <p className="text-gray-600 mb-6">{plan.description}</p>
          <div className="p-2 shadow rounded-2xl bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Features
            </h3>

            {/* Features List */}
            <ul className="space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start text-gray-700">
                  <Check
                    size={20}
                    className="text-green-500 mr-2 shrink-0 mt-0.5"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubscriptionTab;
