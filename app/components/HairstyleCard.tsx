"use client";

interface HairstyleCardProps {
  styleId: string;
  styleName: string;
  previewImageUrl: string;
  variant?: "default" | "selected";
  onSelect: (styleId: string) => void;
  price?: number;
}

export function HairstyleCard({ 
  styleId, 
  styleName, 
  previewImageUrl, 
  variant = "default",
  onSelect,
  price = 0.20
}: HairstyleCardProps) {
  const isSelected = variant === "selected";

  return (
    <div
      className={`
        relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 transform hover:scale-105
        ${isSelected 
          ? 'ring-2 ring-primary shadow-lg' 
          : 'shadow-sm hover:shadow-md'
        }
        bg-surface border border-gray-100
      `}
      onClick={() => onSelect(styleId)}
    >
      <div className="aspect-square relative">
        <img 
          src={previewImageUrl} 
          alt={styleName}
          className="w-full h-full object-cover"
        />
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-medium text-text-primary text-sm">{styleName}</h3>
        <p className="text-xs text-text-secondary mt-1">${price} USDC</p>
      </div>
    </div>
  );
}
