'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { UploadArea } from './components/UploadArea';
import { PhotoGrid } from './components/PhotoGrid';
import { ClaimReportViewer } from './components/ClaimReportViewer';
import { Dashboard } from './components/Dashboard';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { motion, AnimatePresence } from 'framer-motion';
import { useAccount } from 'wagmi';

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard');
  const [currentClaim, setCurrentClaim] = useState(null);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const { isConnected } = useAccount();

  const handlePhotoUpload = async (files: File[]) => {
    setIsProcessing(true);
    setActiveView('processing');
    
    // Simulate AI processing
    setTimeout(() => {
      const processedPhotos = files.map((file, index) => ({
        id: `photo-${Date.now()}-${index}`,
        file,
        url: URL.createObjectURL(file),
        tags: ['structural', 'water damage', 'exterior'],
        isDuplicate: index > 3,
        qualityScore: Math.random() * 100,
        processedAt: new Date(),
      }));
      
      setUploadedPhotos(processedPhotos);
      setIsProcessing(false);
      setActiveView('photos');
    }, 3000);
  };

  const handleGenerateReport = () => {
    setActiveView('report');
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center max-w-md"
        >
          <div className="w-16 h-16 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center">
            <span className="text-2xl">📸</span>
          </div>
          <h1 className="heading mb-4">Welcome to ClaimSnap</h1>
          <p className="body mb-6">Connect your wallet to start organizing insurance claim photos with AI</p>
          <ConnectWallet />
        </motion.div>
      </div>
    );
  }

  return (
    <AppShell 
      activeView={activeView} 
      setActiveView={setActiveView}
      photoCount={uploadedPhotos.length}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="h-full"
        >
          {activeView === 'dashboard' && <Dashboard />}
          
          {activeView === 'upload' && (
            <UploadArea 
              onUpload={handlePhotoUpload}
              isProcessing={isProcessing}
            />
          )}
          
          {activeView === 'processing' && (
            <div className="flex items-center justify-center h-full">
              <motion.div 
                className="glass-card p-8 text-center"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-full animate-spin flex items-center justify-center">
                  <span className="text-2xl">🤖</span>
                </div>
                <h2 className="heading mb-2">AI Processing Photos</h2>
                <p className="body">Analyzing damage patterns, organizing by category...</p>
              </motion.div>
            </div>
          )}
          
          {activeView === 'photos' && (
            <PhotoGrid 
              photos={uploadedPhotos}
              onGenerateReport={handleGenerateReport}
            />
          )}
          
          {activeView === 'report' && (
            <ClaimReportViewer 
              photos={uploadedPhotos}
              claimData={{
                id: 'claim-123',
                name: 'Property Damage Claim',
                createdAt: new Date(),
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}
