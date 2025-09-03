'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  Download, 
  FileText, 
  Grid3X3, 
  List, 
  Eye, 
  Tag, 
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

interface Photo {
  id: string;
  file: File;
  url: string;
  tags: string[];
  isDuplicate: boolean;
  qualityScore: number;
  processedAt: Date;
}

interface PhotoGridProps {
  photos: Photo[];
  onGenerateReport: () => void;
}

export function PhotoGrid({ photos, onGenerateReport }: PhotoGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTag, setSelectedTag] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const allTags = ['all', ...Array.from(new Set(photos.flatMap(p => p.tags)))];
  const filteredPhotos = selectedTag === 'all' 
    ? photos 
    : photos.filter(p => p.tags.includes(selectedTag));

  const stats = {
    total: photos.length,
    duplicates: photos.filter(p => p.isDuplicate).length,
    lowQuality: photos.filter(p => p.qualityScore < 50).length,
    highQuality: photos.filter(p => p.qualityScore >= 80).length,
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 flex items-center justify-between flex-wrap gap-4"
      >
        <div className="flex items-center gap-4">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-white/20 text-white' : 'text-white/60'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-white/20 text-white' : 'text-white/60'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Filter */}
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
          >
            {allTags.map((tag) => (
              <option key={tag} value={tag} className="bg-purple-900">
                {tag === 'all' ? 'All Categories' : tag}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onGenerateReport}
            className="btn-primary flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Photos', value: stats.total, icon: '📸', color: 'from-blue-500 to-blue-600' },
          { label: 'High Quality', value: stats.highQuality, icon: '✨', color: 'from-green-500 to-green-600' },
          { label: 'Duplicates', value: stats.duplicates, icon: '📋', color: 'from-yellow-500 to-yellow-600' },
          { label: 'Quality Issues', value: stats.lowQuality, icon: '⚠️', color: 'from-red-500 to-red-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="glass-card p-4 text-center"
          >
            <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-xl`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-white/60">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Photo Grid/List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-square cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="absolute inset-0 bg-white/5 rounded-lg overflow-hidden group-hover:bg-white/10 transition-colors">
                  <img
                    src={photo.url}
                    alt={`Damage photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="flex items-center gap-1 mb-2">
                        {photo.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-accent/80 text-white px-2 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <Eye className="w-4 h-4 text-white" />
                        {photo.isDuplicate && (
                          <AlertTriangle className="w-4 h-4 text-yellow-400" />
                        )}
                        {photo.qualityScore >= 80 && (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="w-16 h-16 bg-white/10 rounded-lg overflow-hidden">
                  <img
                    src={photo.url}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-white">{photo.file.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    {photo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-white/10 text-white/70 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-white font-medium">{photo.qualityScore.toFixed(0)}%</p>
                  <p className="text-xs text-white/60">Quality Score</p>
                </div>
                
                <div className="flex items-center gap-2">
                  {photo.isDuplicate && (
                    <AlertTriangle className="w-5 h-5 text-yellow-400" title="Duplicate detected" />
                  )}
                  {photo.qualityScore >= 80 && (
                    <CheckCircle2 className="w-5 h-5 text-green-400" title="High quality" />
                  )}
                  {photo.qualityScore < 50 && (
                    <AlertTriangle className="w-5 h-5 text-red-400" title="Low quality" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Photo Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-purple-900/90 backdrop-blur-lg rounded-lg max-w-4xl max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{selectedPhoto.file.name}</h3>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="text-white/60 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <img
                      src={selectedPhoto.url}
                      alt="Selected photo"
                      className="w-full max-h-96 object-contain rounded-lg"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPhoto.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-white mb-2">Quality Score</h4>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-white/10 rounded-full h-2">
                          <div
                            className={`h-full rounded-full ${
                              selectedPhoto.qualityScore >= 80 ? 'bg-green-500' :
                              selectedPhoto.qualityScore >= 50 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${selectedPhoto.qualityScore}%` }}
                          ></div>
                        </div>
                        <span className="text-white font-medium">
                          {selectedPhoto.qualityScore.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-white mb-2">Status</h4>
                      <div className="space-y-2">
                        {selectedPhoto.isDuplicate && (
                          <div className="flex items-center gap-2 text-yellow-400">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-sm">Duplicate detected</span>
                          </div>
                        )}
                        {selectedPhoto.qualityScore >= 80 && (
                          <div className="flex items-center gap-2 text-green-400">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-sm">High quality image</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
