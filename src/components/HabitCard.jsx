import React from 'react'
import { motion } from 'framer-motion'
import { Flame, Share2, Calendar, TrendingUp } from 'lucide-react'
import LoopChain from './LoopChain'

const HabitCard = ({ habit, onComplete, onShare }) => {
  const {
    name,
    description,
    currentStreak,
    longestStreak,
    isCompleted,
    theme,
    completions = []
  } = habit

  const completionRate = completions.length > 0 
    ? Math.round((completions.filter(c => c.completed).length / completions.length) * 100)
    : 0

  const getThemeColors = () => {
    const themes = {
      default: 'from-primary/20 to-blue-500/20',
      neon: 'from-loopNeon/20 to-pink-500/20',
      cosmic: 'from-loopCosmic/20 to-purple-500/20',
      minimal: 'from-gray-400/20 to-gray-500/20'
    }
    return themes[theme] || themes.default
  }

  return (
    <motion.div
      layout
      className={`bg-gradient-to-br ${getThemeColors()} backdrop-blur-sm border border-border rounded-lg p-4 shadow-card`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg leading-tight">{name}</h3>
          <p className="text-textMuted text-sm mt-1">{description}</p>
        </div>
        <div className="flex items-center gap-1 ml-3">
          <Flame className="w-4 h-4 text-warning" />
          <span className="font-bold text-warning">{currentStreak}</span>
        </div>
      </div>

      {/* Loop Visualization */}
      <div className="flex justify-center mb-4">
        <LoopChain habits={[habit]} size="medium" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center">
          <div className="text-lg font-bold text-success">{completionRate}%</div>
          <div className="text-xs text-textMuted">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-primary">{currentStreak}</div>
          <div className="text-xs text-textMuted">Current</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-warning">{longestStreak}</div>
          <div className="text-xs text-textMuted">Best</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <motion.button
          onClick={onComplete}
          disabled={isCompleted}
          className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${
            isCompleted
              ? 'bg-success/20 text-success cursor-not-allowed'
              : 'bg-primary hover:bg-blue-600 text-white shadow-button'
          }`}
          whileHover={!isCompleted ? { scale: 1.02 } : {}}
          whileTap={!isCompleted ? { scale: 0.98 } : {}}
        >
          {isCompleted ? '✓ Completed' : 'Complete'}
        </motion.button>
        
        <motion.button
          onClick={onShare}
          className="py-2.5 px-3 bg-surface hover:bg-surfaceHover rounded-lg text-textMuted hover:text-text transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Share2 className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Completion Calendar (mini) */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-3 h-3 text-textMuted" />
          <span className="text-xs text-textMuted">Last 7 days</span>
        </div>
        <div className="flex gap-1">
          {completions.slice(-7).map((completion, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-sm ${
                completion.completed 
                  ? 'bg-success' 
                  : 'bg-border'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default HabitCard