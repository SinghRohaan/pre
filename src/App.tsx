import React, { useState } from 'react';
import { SparklesCore } from '@/components/ui/sparkles';
import { PfpCapEditor } from '@/components/PfpCapEditor';
import { Twitter } from 'lucide-react';
import './App.css';

function App() {
  return (
    <>
    <div className="w-full h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Twitter button - top right */}
      <div className="absolute top-6 right-6 z-30">
        <a
          href="https://x.com/i/communities/1972294872259281308"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full transition-all duration-300 backdrop-blur-sm border border-white border-opacity-20"
        >
          <Twitter className="w-6 h-6 text-white" />
        </a>
      </div>
      
      {/* Full-screen sparkles background */}
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
      
      {/* Content overlay */}
      <div className="relative z-20 flex items-center justify-center h-full">
        <h1 className="md:text-7xl text-3xl lg:text-6xl font-bold text-white text-center" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Pre-Trillionaire.
        </h1>
      </div>
      
      {/* Radial gradient mask for smooth edges */}
      <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
    </div>
    
    {/* Second Section */}
    <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center px-8">
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-center" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
        Become a part of us.
      </h2>
    </div>
    
    {/* Third Section - PFP Cap Editor */}
    <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center px-8 py-16">
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-12" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
        Get Your Cap.
      </h2>
      <PfpCapEditor />
    </div>
    
    {/* Fourth Section - Contract Address */}
    <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center px-8 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-12" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Contract Address
        </h2>
        
        <div className="bg-white bg-opacity-5 backdrop-blur-sm border border-white border-opacity-20 rounded-2xl p-8 hover:bg-opacity-10 transition-all duration-300">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-gray-400 text-sm mb-2 uppercase tracking-wider">Token Contract</p>
              <p className="text-white font-mono text-lg md:text-xl break-all">
                0x11Fad00E214ea6Acc026A0B2Eb90d37B34C057f0
              </p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText('0x11Fad00E214ea6Acc026A0B2Eb90d37B34C057f0');
              }}
              className="flex items-center justify-center w-12 h-12 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full transition-all duration-300 backdrop-blur-sm border border-white border-opacity-20 flex-shrink-0"
              title="Copy to clipboard"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mt-6">
          Click the copy button to copy the contract address to your clipboard
        </p>
      </div>
    </div>
    
    </>
  );
}

export default App;