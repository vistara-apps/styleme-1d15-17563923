"use client";

interface LoadingSpinnerProps {
  variant?: "default";
  size?: "sm" | "md" | "lg";
  message?: string;
}

export function LoadingSpinner({ 
  variant = "default", 
  size = "md",
  message = "Loading..."
}: LoadingSpinnerProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "w-4 h-4";
      case "lg":
        return "w-8 h-8";
      default:
        return "w-6 h-6";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3 py-8">
      <div 
        className={`
          ${getSizeClasses()} 
          border-2 border-primary border-t-transparent 
          rounded-full animate-spin
        `}
      />
      {message && (
        <p className="text-sm text-text-secondary">{message}</p>
      )}
    </div>
  );
}
