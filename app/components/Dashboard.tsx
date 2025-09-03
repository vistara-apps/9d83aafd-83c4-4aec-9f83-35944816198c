'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  FileImage,
  BarChart3,
  DollarSign
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    {
      title: 'Photos Processed',
      value: '1,234',
      change: '+12.5%',
      icon: FileImage,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Claims Organized',
      value: '89',
      change: '+8.2%',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Processing Time Saved',
      value: '156h',
      change: '+15.3%',
      icon: Clock,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Cost Savings',
      value: '$12.5K',
      change: '+22.1%',
      icon: DollarSign,
      color: 'from-amber-500 to-amber-600'
    }
  ];

  const recentClaims = [
    {
      id: 'C-001',
      property: '1247 Oak Street',
      damage: 'Water Damage',
      photos: 23,
      status: 'Processed',
      value: '$15.5K'
    },
    {
      id: 'C-002',
      property: '856 Pine Avenue',
      damage: 'Storm Damage',
      photos: 18,
      status: 'Processing',
      value: '$8.2K'
    },
    {
      id: 'C-003',
      property: '429 Maple Drive',
      damage: 'Fire Damage',
      photos: 31,
      status: 'Complete',
      value: '$45.8K'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="metric-card group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white/60 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">{stat.change}</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-150`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Claims */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="heading">Recent Claims</h3>
            <button className="text-accent hover:text-accent/80 transition-colors">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentClaims.map((claim, index) => (
              <motion.div
                key={claim.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <FileImage className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{claim.property}</p>
                    <p className="text-sm text-white/60">{claim.damage} • {claim.photos} photos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">{claim.value}</p>
                  <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                    claim.status === 'Complete' ? 'bg-green-500/20 text-green-400' :
                    claim.status === 'Processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      claim.status === 'Complete' ? 'bg-green-400' :
                      claim.status === 'Processing' ? 'bg-yellow-400' :
                      'bg-blue-400'
                    }`}></div>
                    {claim.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Processing Stats */}
          <div className="glass-card p-6">
            <h3 className="heading mb-4">Processing Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70">Damage Categories</span>
                <span className="text-white font-medium">8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Duplicates Found</span>
                <span className="text-white font-medium">23</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Quality Issues</span>
                <span className="text-white font-medium">5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Processing Time</span>
                <span className="text-white font-medium">2.3s avg</span>
              </div>
            </div>
          </div>

          {/* Damage Categories */}
          <div className="glass-card p-6">
            <h3 className="heading mb-4">Damage Types</h3>
            <div className="space-y-3">
              {[
                { type: 'Water', count: 45, color: 'bg-blue-500' },
                { type: 'Structural', count: 32, color: 'bg-red-500' },
                { type: 'Fire', count: 18, color: 'bg-orange-500' },
                { type: 'Storm', count: 25, color: 'bg-purple-500' },
              ].map((category, index) => (
                <motion.div 
                  key={category.type}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                  <span className="text-white/70 flex-1">{category.type}</span>
                  <span className="text-white font-medium">{category.count}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
