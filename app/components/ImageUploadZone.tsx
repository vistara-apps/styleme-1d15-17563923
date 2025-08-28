"use client";

import { useState, useRef } from "react";

interface ImageUploadZoneProps {
  onImageUpload: (file: File) => void;
  variant?: "default" | "withPreview";
  uploadedImage?: string;
}

export function ImageUploadZone({ 
  onImageUpload, 
  variant = "default", 
  uploadedImage 
}: ImageUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onImageUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onImageUpload(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  if (variant === "withPreview" && uploadedImage) {
    return (
      <div className="relative w-full h-64 rounded-lg overflow-hidden bg-surface border border-gray-200">
        <img 
          src={uploadedImage} 
          alt="Uploaded selfie" 
          className="w-full h-full object-cover"
        />
        <button
          onClick={handleClick}
          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity duration-200"
        >
          <span className="text-sm font-medium">Change Photo</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div
      className={`
        w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200
        ${isDragOver 
          ? 'border-primary bg-primary/5' 
          : 'border-gray-300 hover:border-primary hover:bg-primary/5'
        }
        flex flex-col items-center justify-center space-y-4 bg-surface
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-lg font-medium text-text-primary">Upload your selfie</p>
        <p className="text-sm text-text-secondary">Drag & drop or click to select</p>
        <p className="text-xs text-text-secondary mt-1">PNG, JPG up to 10MB</p>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
