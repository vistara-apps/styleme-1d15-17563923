"use client";

import { useState } from "react";

interface PaymentButtonProps {
  variant?: "primary" | "secondary" | "disabled";
  amount: number;
  currency?: string;
  onPayment: () => Promise<void>;
  disabled?: boolean;
  children: React.ReactNode;
}

export function PaymentButton({ 
  variant = "primary", 
  amount, 
  currency = "USDC",
  onPayment,
  disabled = false,
  children 
}: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (disabled || isLoading) return;
    
    setIsLoading(true);
    try {
      await onPayment();
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getButtonStyles = () => {
    if (disabled || variant === "disabled") {
      return "bg-gray-300 text-gray-500 cursor-not-allowed";
    }
    
    switch (variant) {
      case "primary":
        return "bg-primary hover:bg-primary/90 text-white";
      case "secondary":
        return "bg-accent hover:bg-accent/90 text-white";
      default:
        return "bg-primary hover:bg-primary/90 text-white";
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`
        w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 
        flex items-center justify-center space-x-2
        ${getButtonStyles()}
        ${isLoading ? 'opacity-75' : ''}
      `}
    >
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          <span className="text-sm opacity-90">({amount} {currency})</span>
        </>
      )}
    </button>
  );
}
