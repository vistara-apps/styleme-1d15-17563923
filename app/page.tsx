
"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState } from "react";
import { UserProfileHeader } from "./components/UserProfileHeader";
import { ImageUploadZone } from "./components/ImageUploadZone";
import { HairstyleGallery } from "./components/HairstyleGallery";
import { SavedStyles } from "./components/SavedStyles";
import { LoadingSpinner } from "./components/LoadingSpinner";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedImage, setProcessedImage] = useState<string | null>(null);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = async () => {
    const result = await addFrame();
    setFrameAdded(Boolean(result));
  };

  const handlePhotoUpload = (photoUrl: string) => {
    setUserPhoto(photoUrl);
    setActiveTab("styles");
  };

  const handleStyleSelect = async (styleId: string) => {
    if (!userPhoto) return;
    
    setSelectedStyle(styleId);
    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      setProcessedImage(`/processed-${styleId}.jpg`);
      setIsProcessing(false);
    }, 3000);
  };

  const saveFrameButton = context && !context.client.added ? (
    <button
      onClick={handleAddFrame}
      className="bg-accent hover:bg-accent/90 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
    >
      + Add App
    </button>
  ) : frameAdded ? (
    <div className="flex items-center space-x-1 text-sm font-medium text-primary animate-fade-in">
      <span>✓ Saved</span>
    </div>
  ) : null;

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-primary">
      <div className="container py-4">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <div>
              <h1 className="heading text-primary">StyleMe</h1>
              <p className="caption text-text-secondary">Virtual hairstyle try-on</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Wallet>
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            {saveFrameButton}
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex space-x-1 mb-6 bg-surface rounded-lg p-1 border border-gray-200">
          {[
            { id: "home", label: "Upload", icon: "📷" },
            { id: "styles", label: "Styles", icon: "✂️" },
            { id: "saved", label: "Saved", icon: "💾" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              <span>{tab.icon}</span>
              <span className="caption">{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === "home" && (
            <div className="space-y-6">
              <UserProfileHeader />
              <ImageUploadZone onPhotoUpload={handlePhotoUpload} />
              {userPhoto && (
                <div className="card">
                  <h3 className="heading mb-4">Your Photo</h3>
                  <img
                    src={userPhoto}
                    alt="User photo"
                    className="w-full h-48 object-cover rounded-md"
                  />
                  <button
                    onClick={() => setActiveTab("styles")}
                    className="btn-primary w-full mt-4"
                  >
                    Try Hairstyles →
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "styles" && (
            <div className="space-y-6">
              {!userPhoto ? (
                <div className="card text-center">
                  <p className="body text-text-secondary mb-4">
                    Please upload a photo first to try hairstyles
                  </p>
                  <button
                    onClick={() => setActiveTab("home")}
                    className="btn-secondary"
                  >
                    Upload Photo
                  </button>
                </div>
              ) : (
                <>
                  {isProcessing && (
                    <div className="card text-center">
                      <LoadingSpinner />
                      <p className="body text-text-secondary mt-4">
                        Processing your new look...
                      </p>
                    </div>
                  )}
                  
                  {processedImage && (
                    <div className="card">
                      <h3 className="heading mb-4">Your New Look</h3>
                      <img
                        src={processedImage}
                        alt="Processed hairstyle"
                        className="w-full h-64 object-cover rounded-md mb-4"
                      />
                      <div className="flex space-x-2">
                        <button className="btn-primary flex-1">
                          💾 Save Style
                        </button>
                        <button className="btn-secondary flex-1">
                          🔄 Try Another
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <HairstyleGallery
                    onStyleSelect={handleStyleSelect}
                    selectedStyle={selectedStyle}
                    userPhoto={userPhoto}
                  />
                </>
              )}
            </div>
          )}

          {activeTab === "saved" && <SavedStyles />}
        </main>

        {/* Footer */}
        <footer className="mt-6 pt-4 flex justify-center">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-text-secondary text-xs hover:text-text-primary transition-colors"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
