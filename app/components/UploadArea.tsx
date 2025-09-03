'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, Image, FileX, Loader2 } from 'lucide-react';

interface UploadAreaProps {
  onUpload: (files: File[]) => void;
  isProcessing: boolean;
}

export function UploadArea({ onUpload, isProcessing }: UploadAreaProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onUpload(acceptedFiles);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 50,
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: isProcessing
  });

  if (isProcessing) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 text-center max-w-md"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto mb-4 text-accent"
          >
            <Loader2 className="w-full h-full" />
          </motion.div>
          <h2 className="heading mb-2">Processing Photos</h2>
          <p className="body">AI is analyzing your photos for damage patterns and organizing them automatically...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8"
      >
        <div className="text-center mb-8">
          <h2 className="heading mb-2">Upload Property Damage Photos</h2>
          <p className="body">Upload images of property damage for AI-powered analysis and organization</p>
        </div>

        <motion.div
          {...getRootProps()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all duration-200
            ${isDragActive 
              ? 'border-accent bg-accent/10' 
              : 'border-white/30 hover:border-white/50 hover:bg-white/5'
            }
          `}
        >
          <input {...getInputProps()} />
          
          <motion.div
            animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
            className="space-y-4"
          >
            <Upload className={`w-16 h-16 mx-auto ${isDragActive ? 'text-accent' : 'text-white/60'}`} />
            
            <div>
              <p className="text-xl font-semibold text-white mb-2">
                {isDragActive ? 'Drop photos here' : 'Drag & drop photos here'}
              </p>
              <p className="text-white/60 mb-4">or click to browse files</p>
              <p className="text-sm text-white/50">
                Supports JPG, PNG, WebP • Max 50 files • 10MB each
              </p>
            </div>
            
            <button className="btn-primary mx-auto">
              Choose Files
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* File Previews */}
      {acceptedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              Selected Files ({acceptedFiles.length})
            </h3>
            <button
              onClick={() => onUpload(acceptedFiles)}
              className="btn-primary flex items-center gap-2"
            >
              <Image className="w-4 h-4" />
              Process Photos
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {acceptedFiles.map((file, index) => (
              <motion.div
                key={`${file.name}-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/5 rounded-lg p-3 text-center"
              >
                <Image className="w-8 h-8 mx-auto mb-2 text-white/60" />
                <p className="text-xs text-white/70 truncate" title={file.name}>
                  {file.name}
                </p>
                <p className="text-xs text-white/50 mt-1">
                  {(file.size / 1024 / 1024).toFixed(1)} MB
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* File Rejections */}
      {fileRejections.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 border-red-500/50"
        >
          <div className="flex items-center gap-2 mb-4">
            <FileX className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-semibold text-red-400">
              Rejected Files ({fileRejections.length})
            </h3>
          </div>
          
          <div className="space-y-2">
            {fileRejections.map(({ file, errors }, index) => (
              <div key={`${file.name}-${index}`} className="bg-red-500/10 rounded p-3">
                <p className="text-white font-medium">{file.name}</p>
                <ul className="text-sm text-red-300 mt-1">
                  {errors.map((error) => (
                    <li key={error.code}>• {error.message}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Features Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">What happens next?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '🤖',
              title: 'AI Analysis',
              description: 'Photos are analyzed for damage types, severity, and location'
            },
            {
              icon: '🏷️',
              title: 'Auto Tagging',
              description: 'Each image gets relevant insurance-specific tags and categories'
            },
            {
              icon: '📊',
              title: 'Quality Check',
              description: 'Duplicates and low-quality images are automatically flagged'
            }
          ].map((feature, index) => (
            <div key={feature.title} className="text-center">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
              <p className="text-sm text-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
