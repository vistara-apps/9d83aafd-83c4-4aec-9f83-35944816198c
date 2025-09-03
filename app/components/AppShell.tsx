'use client';

import { motion } from 'framer-motion';
import { 
  Home, 
  Upload, 
  Image, 
  FileText, 
  Settings, 
  HelpCircle,
  Camera,
  BarChart3
} from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: string) => void;
  photoCount?: number;
}

export function AppShell({ children, activeView, setActiveView, photoCount = 0 }: AppShellProps) {
  const navigationItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'upload', icon: Upload, label: 'Upload Photos' },
    { id: 'photos', icon: Image, label: 'Photo Gallery', badge: photoCount > 0 ? photoCount : undefined },
    { id: 'report', icon: FileText, label: 'Reports' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  ];

  const bottomItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700">
      {/* Sidebar */}
      <motion.div 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 glass-sidebar flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">ClaimSnap</h1>
              <p className="text-sm text-white/60">AI Claims Organizer</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`sidebar-item ${activeView === item.id ? 'active' : ''}`}
                    onClick={() => setActiveView(item.id)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto bg-accent text-white text-xs px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-white/10">
          <div className="space-y-2">
            {bottomItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`sidebar-item ${activeView === item.id ? 'active' : ''}`}
                    onClick={() => setActiveView(item.id)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <motion.header 
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          className="glass-card m-4 mb-0 p-4 flex items-center justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold text-white capitalize">{activeView}</h2>
            <p className="text-white/60">
              {activeView === 'dashboard' && 'Overview of your claims processing'}
              {activeView === 'upload' && 'Upload photos for AI analysis'}
              {activeView === 'photos' && 'View and manage processed photos'}
              {activeView === 'report' && 'Generate standardized reports'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-full"></div>
          </div>
        </motion.header>

        {/* Content */}
        <main className="flex-1 p-4 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
