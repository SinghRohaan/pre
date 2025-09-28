import React, { useState, useRef, useCallback } from 'react';
import { Upload, Download, RotateCcw } from 'lucide-react';

interface PfpCapEditorProps {}

export const PfpCapEditor: React.FC<PfpCapEditorProps> = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [capPosition, setCapPosition] = useState({ x: 50, y: 20 });
  const [capScale, setCapScale] = useState(1);
  const [capRotation, setCapRotation] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleCapPositionChange = useCallback((axis: 'x' | 'y', value: number) => {
    setCapPosition(prev => ({ ...prev, [axis]: value }));
  }, []);

  const resetCap = useCallback(() => {
    setCapPosition({ x: 50, y: 20 });
    setCapScale(1);
    setCapRotation(0);
  }, []);

  const downloadImage = useCallback(async () => {
    if (!uploadedImage) return;
    
    setIsGenerating(true);
    const canvas = canvasRef.current;
    if (!canvas) {
      setIsGenerating(false);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setIsGenerating(false);
      return;
    }

    try {
      // Load the uploaded image
      const userImg = new Image();
      userImg.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        userImg.onload = resolve;
        userImg.onerror = reject;
        userImg.src = uploadedImage;
      });

      // Load the cap image
      const capImg = new Image();
      capImg.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        capImg.onload = resolve;
        capImg.onerror = reject;
        capImg.src = '/cap-removebg-preview copy.png';
      });

      // Set canvas size to match the user's image
      canvas.width = userImg.width;
      canvas.height = userImg.height;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw the user's image
      ctx.drawImage(userImg, 0, 0);

      // Calculate cap position and size
      const capWidth = capImg.width * capScale * 0.3; // Scale down the cap
      const capHeight = capImg.height * capScale * 0.3;
      const capX = (capPosition.x / 100) * canvas.width - capWidth / 2;
      const capY = (capPosition.y / 100) * canvas.height - capHeight / 2;

      // Save context for rotation
      ctx.save();
      
      // Move to cap center and rotate
      ctx.translate(capX + capWidth / 2, capY + capHeight / 2);
      ctx.rotate((capRotation * Math.PI) / 180);
      
      // Draw the cap
      ctx.drawImage(capImg, -capWidth / 2, -capHeight / 2, capWidth, capHeight);
      
      // Restore context
      ctx.restore();

      // Download the image
      const link = document.createElement('a');
      link.download = 'pfp-with-cap.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [uploadedImage, capPosition, capScale, capRotation]);

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
              Upload Your Profile Picture
            </h3>
            
            {!uploadedImage ? (
              <div 
                className="border-2 border-dashed border-gray-600 rounded-lg p-8 cursor-pointer hover:border-gray-400 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">Click to upload your image</p>
                <p className="text-gray-500 text-sm mt-2">PNG, JPG up to 10MB</p>
              </div>
            ) : (
              <div className="relative">
                <img 
                  src={uploadedImage} 
                  alt="Uploaded profile" 
                  className="w-full max-w-sm mx-auto rounded-lg shadow-lg"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                >
                  <Upload className="w-4 h-4" />
                </button>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* Controls */}
          {uploadedImage && (
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                Adjust Cap Position
              </h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Horizontal Position</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={capPosition.x}
                    onChange={(e) => handleCapPositionChange('x', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Vertical Position</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={capPosition.y}
                    onChange={(e) => handleCapPositionChange('y', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Size</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={capScale}
                    onChange={(e) => setCapScale(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Rotation</label>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    value={capRotation}
                    onChange={(e) => setCapRotation(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={resetCap}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                
                <button
                  onClick={downloadImage}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" />
                  {isGenerating ? 'Generating...' : 'Download'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Canvas for final image generation */}
        {/* Preview Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white text-center" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
            Preview
          </h3>
          
          <div className="relative bg-gray-900 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
            {uploadedImage ? (
              <div className="relative">
                <img 
                  src={uploadedImage} 
                  alt="Preview" 
                  className="max-w-full max-h-80 rounded-lg"
                />
                
                {/* Cap overlay - will be positioned based on controls */}
                <div 
                  className="absolute pointer-events-none z-10"
                  style={{
                    left: `${capPosition.x}%`,
                    top: `${capPosition.y}%`,
                    transform: `translate(-50%, -50%) scale(${capScale}) rotate(${capRotation}deg)`,
                  }}
                >
                  <img 
                    src="/cap-removebg-preview copy.png" 
                    alt="Cap" 
                    className="w-20 h-auto opacity-90"
                    onError={(e) => {
                      console.error('Cap image failed to load');
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => console.log('Cap image loaded successfully')}
                  />
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500">
                <p>Upload an image to see the preview</p>
              </div>
            )}
          </div>
          
          {/* Hidden canvas for final image generation */}
          <canvas ref={canvasRef} className="hidden" />
        </div>
      </div>
    </div>
  );
};