import React, { useState } from 'react';
import {
  Stethoscope,
  Upload,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  ShieldCheck,
  FileText,
  Info,
  ChevronRight,
} from 'lucide-react';
import { CropDoctorScan } from '../types';
import { SAMPLE_CROP_IMAGES } from '../data/mockData';

interface CropDoctorProps {
  onAddScan: (scan: CropDoctorScan) => void;
  recentScans: CropDoctorScan[];
}

export const CropDoctor: React.FC<CropDoctorProps> = ({ onAddScan, recentScans }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_CROP_IMAGES[0].dataUrl);
  const [cropHint, setCropHint] = useState<string>('Tomato');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [currentScan, setCurrentScan] = useState<CropDoctorScan | null>(recentScans[0] || null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Handle image upload from file picker
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setErrorMsg(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run AI Diagnosis via server API route
  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ai/crop-doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          cropHint,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to complete crop diagnosis');
      }

      const result = await response.json();

      const newScan: CropDoctorScan = {
        id: `scan-${Date.now()}`,
        date: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
        imageUrl: selectedImage,
        cropName: cropHint || result.affectedCrop || 'Crop Leaf',
        diseaseName: result.diseaseName || 'Unidentified Leaf Spot',
        healthy: Boolean(result.healthy),
        confidenceScore: result.confidenceScore || 90,
        severity: result.severity || 'Moderate',
        description: result.description || 'Symptoms identified by Gemini Computer Vision model.',
        organicRemedies: result.organicRemedies || ['Spray Neem oil (5ml/L)'],
        chemicalRemedies: result.chemicalRemedies || ['Apply Mancozeb fungicide as per guidance'],
        preventiveMeasures: result.preventiveMeasures || ['Maintain proper spacing between plants'],
        estimatedYieldImpact: result.estimatedYieldImpact || '5-10% potential impact',
      };

      setCurrentScan(newScan);
      onAddScan(newScan);
    } catch (err: any) {
      console.error('Crop Doctor Error:', err);
      setErrorMsg(err.message || 'An error occurred during AI analysis. Please check your network or try another image.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Module Title Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" /> Computer Vision Pathologist
            </div>
            <h1 className="text-2xl font-black text-white">
              AI Crop Doctor – Instant Disease Diagnosis
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Upload or snap a photo of infected leaves to instantly identify plant pathogens, organic remedies, and precise chemical dosages.
            </p>
          </div>

          <div className="bg-[#1e2e25]/90 px-3.5 py-2 rounded-xl border border-[#3b614b] text-xs text-white shrink-0">
            <span className="text-[#a3b8aa]">Model Engine:</span>{' '}
            <strong className="text-[#a4d65e]">Gemini 3.6 Vision</strong>
          </div>
        </div>
      </div>

      {/* Main Diagnostic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Upload & Preview Card */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-5 space-y-4 shadow-xs">
            <h3 className="font-extrabold text-[#1e2e25] text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#2d4f3c]" />
              1. Select or Upload Crop Leaf Photo
            </h3>

            {/* Image Preview Box */}
            <div className="relative aspect-square max-h-72 w-full bg-[#f8faf9] rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center group">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt="Crop preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-6 text-gray-400">
                  <Camera className="w-12 h-12 mx-auto mb-2 opacity-50 text-[#2d4f3c]" />
                  <p className="text-xs">No image selected. Click below to upload or choose a sample.</p>
                </div>
              )}
            </div>

            {/* Quick Sample Picks */}
            <div>
              <label className="text-xs font-bold text-[#5c6f62] block mb-2">
                Quick Sample Images:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_CROP_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setSelectedImage(sample.dataUrl);
                      setCropHint(sample.crop);
                      setErrorMsg(null);
                    }}
                    className={`p-1.5 rounded-xl border text-left transition-all ${
                      selectedImage === sample.dataUrl
                        ? 'border-[#2d4f3c] bg-[#f0f9ea]'
                        : 'border-gray-200 hover:border-gray-300 bg-[#f8faf9]'
                    }`}
                  >
                    <img
                      src={sample.dataUrl}
                      alt={sample.title}
                      className="w-full h-14 rounded-lg object-cover mb-1"
                    />
                    <div className="text-[10px] font-bold text-[#1e2e25] truncate">{sample.title}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Upload File Button */}
            <div className="flex items-center gap-3">
              <label className="flex-1 py-2.5 px-3 bg-[#e8ede9] hover:bg-[#dce3dd] text-[#1e2e25] text-xs font-bold rounded-xl cursor-pointer flex items-center justify-center space-x-2 transition-colors border border-[#d2dcd4]">
                <Upload className="w-4 h-4 text-[#2d4f3c]" />
                <span>Upload Custom Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {/* Crop Hint Selector */}
              <select
                value={cropHint}
                onChange={(e) => setCropHint(e.target.value)}
                className="py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
              >
                <option value="Tomato">Tomato</option>
                <option value="Cotton">Cotton</option>
                <option value="Rice / Paddy">Rice / Paddy</option>
                <option value="Wheat">Wheat</option>
                <option value="Soybean">Soybean</option>
                <option value="Corn / Maize">Corn / Maize</option>
                <option value="Sugarcane">Sugarcane</option>
              </select>
            </div>

            {/* Run Analysis CTA Button */}
            <button
              onClick={handleAnalyze}
              disabled={!selectedImage || isAnalyzing}
              className="w-full py-3 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-sm flex items-center justify-center space-x-2 transition-all shadow-xs disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin text-[#1e2e25]" />
                  <span>Analyzing Plant Pathology with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-[#1e2e25]" />
                  <span>Run AI Pathology Diagnosis</span>
                </>
              )}
            </button>

            {errorMsg && (
              <div className="p-3 bg-[#fff9f0] border border-[#fee7c8] rounded-xl text-xs text-[#b45309] flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Output Diagnostic Card (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {currentScan ? (
            <div className="bg-white border border-gray-200/90 rounded-2xl p-6 space-y-6 shadow-xs relative overflow-hidden">
              {/* Header Status & Disease Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200/80 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-[#5c6f62] font-semibold">Diagnosed Crop:</span>
                    <span className="text-xs font-extrabold text-[#2d4f3c] bg-[#f0f9ea] px-2.5 py-0.5 rounded-full border border-[#c4e8aa]">
                      {currentScan.cropName}
                    </span>
                    <span className="text-xs text-gray-400">• {currentScan.date}</span>
                  </div>
                  <h2 className="text-xl font-black text-[#1e2e25] mt-1">
                    {currentScan.diseaseName}
                  </h2>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-[10px] text-[#5c6f62] uppercase font-bold tracking-wider">Confidence</div>
                    <div className="text-lg font-black text-[#2d4f3c]">
                      {currentScan.confidenceScore}%
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      currentScan.healthy
                        ? 'bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa]'
                        : 'bg-[#fff9f0] text-[#b45309] border border-[#fee7c8]'
                    }`}
                  >
                    {currentScan.severity} Risk
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-[#f8faf9] p-4 rounded-xl border border-gray-200/80 text-xs text-[#2d3a31] leading-relaxed font-medium">
                <h4 className="font-extrabold text-[#1e2e25] mb-1 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-sky-600" />
                  Symptom Analysis:
                </h4>
                {currentScan.description}
              </div>

              {/* Yield Impact Warning */}
              <div className="flex items-center justify-between bg-[#fff9f0] border border-[#fee7c8] p-3 rounded-xl text-xs text-[#b45309]">
                <span className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-[#b45309]" />
                  Estimated Yield Impact:
                </span>
                <span className="font-extrabold text-[#92400e]">{currentScan.estimatedYieldImpact}</span>
              </div>

              {/* Remedies Tabs / Accordions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Organic Remedies */}
                <div className="bg-[#f0f9ea] border border-[#c4e8aa] rounded-xl p-4">
                  <h4 className="font-extrabold text-[#2d4f3c] text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#2d4f3c]" />
                    Organic & Bio Remedies
                  </h4>
                  <ul className="space-y-2 text-xs text-[#2d3a31] font-medium">
                    {currentScan.organicRemedies?.map((remedy, i) => (
                      <li key={i} className="flex items-start space-x-1.5">
                        <span className="text-[#2d4f3c] font-bold">•</span>
                        <span>{remedy}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Chemical Remedies */}
                <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl p-4">
                  <h4 className="font-extrabold text-[#166534] text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#166534]" />
                    Recommended Fungicides & Dosage
                  </h4>
                  <ul className="space-y-2 text-xs text-[#2d3a31] font-medium">
                    {currentScan.chemicalRemedies?.map((remedy, i) => (
                      <li key={i} className="flex items-start space-x-1.5">
                        <span className="text-[#166534] font-bold">•</span>
                        <span>{remedy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Preventive Measures */}
              <div className="bg-[#f8faf9] border border-gray-200/80 rounded-xl p-4">
                <h4 className="font-extrabold text-[#1e2e25] text-xs uppercase tracking-wider mb-2">
                  Prevention & Field Hygiene Best Practices:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2d3a31] font-medium">
                  {currentScan.preventiveMeasures?.map((measure, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2d4f3c] shrink-0" />
                      <span>{measure}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-gray-200/90 rounded-2xl p-12 text-center text-[#5c6f62]">
              <Stethoscope className="w-16 h-16 mx-auto mb-3 text-[#2d4f3c]/40" />
              <h3 className="text-lg font-bold text-[#1e2e25]">No Active Diagnosis Selected</h3>
              <p className="text-xs text-[#5c6f62] mt-1 max-w-sm mx-auto">
                Select a sample photo or upload a custom plant leaf image on the left to run AI Computer Vision pathology.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
