import React from 'react'
import { motion } from 'framer-motion'
import { Users, Clock, DollarSign, Trophy, CheckCircle } from 'lucide-react'

const ChallengesList = ({ challenges, onJoin }) => {
  const formatETH = (amount) => `${amount.toFixed(3)} ETH`

  return (
    <div className="space-y-4">
      {challenges.map((challenge, index) => (
        <motion.div
          key={challenge.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`bg-surface rounded-lg p-4 shadow-card border ${
            challenge.isJoined ? 'border-success/50' : 'border-border'
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{challenge.name}</h3>
                {challenge.isJoined && (
                  <CheckCircle className="w-4 h-4 text-success" />
                )}
              </div>
              <p className="text-textMuted text-sm">{challenge.description}</p>
            </div>
            <div className={`px-2 py-1 rounded-md text-xs font-medium ${
              challenge.isActive 
                ? 'bg-success/20 text-success' 
                : 'bg-textMuted/20 text-textMuted'
            }`}>
              {challenge.isActive ? 'Active' : 'Ended'}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-bg/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-warning" />
                <span className="text-sm text-textMuted">Prize Pool</span>
              </div>
              <div className="font-bold text-warning">
                {formatETH(challenge.potTotal)}
              </div>
            </div>
            
            <div className="bg-bg/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm text-textMuted">Participants</span>
              </div>
              <div className="font-bold text-primary">
                {challenge.participants}
              </div>
            </div>
          </div>

          {/* Duration & Time Left */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-textMuted" />
              <span className="text-sm text-textMuted">
                {challenge.duration} days
              </span>
            </div>
            <div className="text-sm">
              <span className="text-textMuted">Time left: </span>
              <span className="font-medium text-warning">
                {challenge.daysLeft} days
              </span>
            </div>
          </div>

          {/* Action Button */}
          <motion.button
            onClick={() => onJoin(challenge.id)}
            disabled={challenge.isJoined || !challenge.isActive}
            className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${
              challenge.isJoined
                ? 'bg-success/20 text-success cursor-not-allowed'
                : challenge.isActive
                ? 'bg-primary hover:bg-blue-600 text-white shadow-button'
                : 'bg-border text-textMuted cursor-not-allowed'
            }`}
            whileHover={!challenge.isJoined && challenge.isActive ? { scale: 1.02 } : {}}
            whileTap={!challenge.isJoined && challenge.isActive ? { scale: 0.98 } : {}}
          >
            {challenge.isJoined 
              ? '✓ Joined' 
              : challenge.isActive 
              ? `Join for ${formatETH(challenge.entryFee)}`
              : 'Challenge Ended'
            }
          </motion.button>

          {/* Entry Fee Info */}
          {!challenge.isJoined && challenge.isActive && (
            <p className="text-xs text-textMuted text-center mt-2">
              Winners split the pot based on completion rate
            </p>
          )}
        </motion.div>
      ))}

      {/* Empty State */}
      {challenges.length === 0 && (
        <div className="text-center py-8">
          <Trophy className="w-12 h-12 text-textMuted mx-auto mb-3 opacity-50" />
          <h3 className="text-lg font-semibold text-textMuted mb-2">No Active Challenges</h3>
          <p className="text-textMuted text-sm">
            Check back soon for new community challenges to join!
          </p>
        </div>
      )}
    </div>
  )
}

export default ChallengesList