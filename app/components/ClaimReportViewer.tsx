'use client';

import { motion } from 'framer-motion';
import { 
  Download, 
  Share2, 
  Print, 
  FileText, 
  Calendar,
  MapPin,
  DollarSign,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { format } from 'date-fns';

interface Photo {
  id: string;
  file: File;
  url: string;
  tags: string[];
  isDuplicate: boolean;
  qualityScore: number;
  processedAt: Date;
}

interface ClaimData {
  id: string;
  name: string;
  createdAt: Date;
}

interface ClaimReportViewerProps {
  photos: Photo[];
  claimData: ClaimData;
}

export function ClaimReportViewer({ photos, claimData }: ClaimReportViewerProps) {
  const damageByCategory = photos.reduce((acc, photo) => {
    photo.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const totalValue = 45850; // Mock value
  const duplicates = photos.filter(p => p.isDuplicate).length;
  const lowQuality = photos.filter(p => p.qualityScore < 50).length;

  const reportSections = [
    {
      title: 'Executive Summary',
      content: `This report contains analysis of ${photos.length} property damage photos processed on ${format(claimData.createdAt, 'MMMM dd, yyyy')}. AI analysis identified ${Object.keys(damageByCategory).length} distinct damage categories with an estimated total claim value of $${totalValue.toLocaleString()}.`
    },
    {
      title: 'Damage Assessment',
      content: `Primary damage types include ${Object.entries(damageByCategory).slice(0, 3).map(([type, count]) => `${type} (${count} photos)`).join(', ')}. Quality analysis flagged ${duplicates} duplicate images and ${lowQuality} images requiring additional documentation.`
    },
    {
      title: 'Recommendations',
      content: 'Based on AI analysis, recommend immediate attention to structural damage areas. All photos have been categorized and tagged for efficient claims processing. Export data is available in standard insurance formats.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Claims Report</h1>
            <div className="flex items-center gap-4 text-white/70">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Claim ID: {claimData.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{format(claimData.createdAt, 'MMMM dd, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Property Assessment</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Print className="w-4 h-4" />
              Print
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { 
            label: 'Total Photos', 
            value: photos.length.toString(), 
            icon: '📸', 
            color: 'from-blue-500 to-blue-600' 
          },
          { 
            label: 'Damage Categories', 
            value: Object.keys(damageByCategory).length.toString(), 
            icon: '🏷️', 
            color: 'from-purple-500 to-purple-600' 
          },
          { 
            label: 'Estimated Value', 
            value: `$${(totalValue / 1000).toFixed(0)}K`, 
            icon: '💰', 
            color: 'from-green-500 to-green-600' 
          },
          { 
            label: 'Processing Time', 
            value: '2.3s avg', 
            icon: '⚡', 
            color: 'from-yellow-500 to-yellow-600' 
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="metric-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/60 text-sm font-medium">{metric.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${metric.color} flex items-center justify-center text-xl`}>
                {metric.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Report Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Report */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Report Sections */}
          <div className="glass-card p-6">
            <h2 className="heading mb-6">Damage Analysis Report</h2>
            <div className="space-y-6">
              {reportSections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <h3 className="text-lg font-semibold text-white mb-3">{section.title}</h3>
                  <p className="body leading-relaxed">{section.content}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Photo Gallery Summary */}
          <div className="glass-card p-6">
            <h2 className="heading mb-4">Photo Documentation</h2>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {photos.slice(0, 8).map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="aspect-square bg-white/5 rounded-lg overflow-hidden relative group"
                >
                  <img
                    src={photo.url}
                    alt={`Damage photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xs text-white mb-1">
                        {photo.qualityScore.toFixed(0)}% Quality
                      </div>
                      <div className="flex justify-center gap-1">
                        {photo.isDuplicate && (
                          <AlertTriangle className="w-3 h-3 text-yellow-400" />
                        )}
                        {photo.qualityScore >= 80 && (
                          <CheckCircle2 className="w-3 h-3 text-green-400" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              {photos.length > 8 && (
                <div className="aspect-square bg-white/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">+{photos.length - 8}</p>
                    <p className="text-xs text-white/70">more photos</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Damage Breakdown */}
          <div className="glass-card p-6">
            <h3 className="heading mb-4">Damage Categories</h3>
            <div className="space-y-3">
              {Object.entries(damageByCategory).map(([category, count], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-red-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-orange-500' :
                      'bg-purple-500'
                    }`}></div>
                    <span className="text-white capitalize">{category}</span>
                  </div>
                  <span className="text-white font-medium">{count}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quality Metrics */}
          <div className="glass-card p-6">
            <h3 className="heading mb-4">Quality Assessment</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70">Average Quality</span>
                <span className="text-white font-medium">
                  {Math.round(photos.reduce((acc, p) => acc + p.qualityScore, 0) / photos.length)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">High Quality</span>
                <span className="text-white font-medium">
                  {photos.filter(p => p.qualityScore >= 80).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Duplicates</span>
                <span className="text-white font-medium">{duplicates}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Flagged Issues</span>
                <span className="text-white font-medium">{lowQuality}</span>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="glass-card p-6">
            <h3 className="heading mb-4">Export Options</h3>
            <div className="space-y-3">
              {[
                { label: 'PDF Report', format: 'PDF' },
                { label: 'Excel Spreadsheet', format: 'XLSX' },
                { label: 'JSON Data', format: 'JSON' },
                { label: 'CSV Summary', format: 'CSV' },
              ].map((option, index) => (
                <motion.button
                  key={option.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="w-full text-left p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-between"
                >
                  <span className="text-white">{option.label}</span>
                  <span className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded">
                    {option.format}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
