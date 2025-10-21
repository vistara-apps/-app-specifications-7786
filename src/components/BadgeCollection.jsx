import React from 'react'
import { motion } from 'framer-motion'
import { Crown, Star, Award, Zap, Lock } from 'lucide-react'

const BadgeCollection = ({ badges }) => {
  const getBadgeIcon = (type) => {
    const icons = {
      '7day': Star,
      '30day': Award,
      '100day': Crown,
      'challenge_winner': Zap
    }
    return icons[type] || Star
  }

  const getBadgeColor = (type, unlocked) => {
    if (!unlocked) return 'from-gray-600 to-gray-700'
    
    const colors = {
      '7day': 'from-green-500 to-emerald-600',
      '30day': 'from-blue-500 to-indigo-600',
      '100day': 'from-yellow-500 to-orange-600',
      'challenge_winner': 'from-purple-500 to-pink-600'
    }
    return colors[type] || 'from-gray-500 to-gray-600'
  }

  const getBadgeTitle = (type) => {
    const titles = {
      '7day': '7-Day Warrior',
      '30day': '30-Day Champion',
      '100day': '100-Day Legend',
      'challenge_winner': 'Challenge Winner'
    }
    return titles[type] || 'Achievement'
  }

  const unlockedBadges = badges.filter(b => b.unlocked)
  const lockedBadges = badges.filter(b => !b.unlocked)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="bg-surface rounded-lg p-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-warning">{unlockedBadges.length}</div>
          <div className="text-sm text-textMuted">Badges Earned</div>
        </div>
      </div>

      {/* Unlocked Badges */}
      {unlockedBadges.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Earned Badges
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {unlockedBadges.map((badge, index) => {
              const Icon = getBadgeIcon(badge.type)
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gradient-to-br ${getBadgeColor(badge.type, true)} rounded-lg p-4 text-center shadow-card`}
                >
                  <motion.div
                    className="w-12 h-12 mx-auto mb-2 bg-white/20 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h4 className="font-semibold text-white text-sm">
                    {getBadgeTitle(badge.type)}
                  </h4>
                  <p className="text-white/80 text-xs mt-1">{badge.habit}</p>
                  {badge.date && (
                    <p className="text-white/60 text-xs mt-1">
                      {new Date(badge.date).toLocaleDateString()}
                    </p>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Locked Badges */}
      {lockedBadges.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-5 h-5 text-textMuted" />
            Available Badges
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {lockedBadges.map((badge, index) => {
              const Icon = getBadgeIcon(badge.type)
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-surface border border-border rounded-lg p-4 text-center opacity-60"
                >
                  <div className="w-12 h-12 mx-auto mb-2 bg-border rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-textMuted" />
                  </div>
                  <h4 className="font-semibold text-textMuted text-sm">
                    {getBadgeTitle(badge.type)}
                  </h4>
                  <p className="text-textMuted text-xs mt-1">{badge.habit}</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Lock className="w-3 h-3 text-textMuted" />
                    <span className="text-xs text-textMuted">Locked</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {badges.length === 0 && (
        <div className="text-center py-8">
          <Trophy className="w-12 h-12 text-textMuted mx-auto mb-3 opacity-50" />
          <h3 className="text-lg font-semibold text-textMuted mb-2">No Badges Yet</h3>
          <p className="text-textMuted text-sm">
            Complete habits for 7 days straight to earn your first badge!
          </p>
        </div>
      )}
    </div>
  )
}

export default BadgeCollection