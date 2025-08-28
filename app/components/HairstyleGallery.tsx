"use client";

import { useState } from "react";
import { HairstyleCard } from "./HairstyleCard";
import { LoadingSpinner } from "./LoadingSpinner";

interface Style {
  id: string;
  name: string;
  preview: string;
  price: number;
}

interface HairstyleGalleryProps {
  styles: Style[];
  onStyleSelect: (styleId: string) => void;
  isLoading?: boolean;
}

export function HairstyleGallery({ 
  styles, 
  onStyleSelect, 
  isLoading = false 
}: HairstyleGalleryProps) {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyle(styleId);
    onStyleSelect(styleId);
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading hairstyles..." />;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-text-primary">Choose a Hairstyle</h2>
      <div className="grid grid-cols-2 gap-4">
        {styles.map((style) => (
          <HairstyleCard
            key={style.id}
            styleId={style.id}
            styleName={style.name}
            previewImageUrl={style.preview}
            price={style.price}
            variant={selectedStyle === style.id ? "selected" : "default"}
            onSelect={handleStyleSelect}
          />
        ))}
      </div>
    </div>
  );
}
