import React from 'react'
import { motion } from 'framer-motion'

const LoopChain = ({ habits = [], size = 'medium', className = '' }) => {
  const dimensions = {
    small: { width: 120, height: 40, loopSize: 30 },
    medium: { width: 200, height: 60, loopSize: 45 },
    large: { width: 280, height: 80, loopSize: 60 }
  }

  const { width, height, loopSize } = dimensions[size]
  const spacing = loopSize * 0.8

  const getLoopColor = (habit) => {
    const themes = {
      default: '#3b82f6', // primary blue
      neon: '#ec4899', // hot pink
      cosmic: '#8b5cf6', // purple
      minimal: '#e5e7eb' // light gray
    }
    return themes[habit.theme] || themes.default
  }

  const getLoopGradient = (habit) => {
    const gradients = {
      default: 'from-primary to-blue-400',
      neon: 'from-loopNeon to-pink-400',
      cosmic: 'from-loopCosmic to-purple-400',
      minimal: 'from-gray-300 to-gray-400'
    }
    return gradients[habit.theme] || gradients.default
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {habits.map((habit, index) => {
          const x = (index * spacing) + (loopSize / 2)
          const y = height / 2
          const isCompleted = habit.isCompleted
          const strokeWidth = size === 'large' ? 4 : size === 'medium' ? 3 : 2
          
          return (
            <g key={habit.id}>
              {/* Loop Circle */}
              <motion.circle
                cx={x}
                cy={y}
                r={loopSize / 2 - strokeWidth}
                fill="none"
                stroke={getLoopColor(habit)}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={isCompleted ? "0 100" : "80 20"}
                className={`transition-all duration-300 ${
                  isCompleted ? 'opacity-100' : 'opacity-60'
                }`}
                initial={{ strokeDasharray: "0 100" }}
                animate={{ 
                  strokeDasharray: isCompleted ? "100 0" : "80 20",
                  scale: isCompleted ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 0.4,
                  times: [0, 0.5, 1]
                }}
                style={{
                  filter: isCompleted 
                    ? `drop-shadow(0 0 ${loopSize/4}px ${getLoopColor(habit)}40)` 
                    : 'none'
                }}
              />

              {/* Connection Line to Next Loop */}
              {index < habits.length - 1 && (
                <motion.line
                  x1={x + (loopSize / 2)}
                  y1={y}
                  x2={x + spacing - (loopSize / 2)}
                  y2={y}
                  stroke={getLoopColor(habit)}
                  strokeWidth={strokeWidth / 2}
                  strokeLinecap="round"
                  className="opacity-40"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                />
              )}

              {/* Streak Counter */}
              {size === 'large' && (
                <text
                  x={x}
                  y={y + loopSize + 16}
                  textAnchor="middle"
                  className="text-xs font-medium fill-textMuted"
                >
                  {habit.currentStreak}d
                </text>
              )}

              {/* Completion Checkmark */}
              {isCompleted && (
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={loopSize / 4}
                    fill={getLoopColor(habit)}
                    className="opacity-90"
                  />
                  <path
                    d={`M ${x - loopSize/8} ${y} L ${x - loopSize/16} ${y + loopSize/8} L ${x + loopSize/8} ${y - loopSize/8}`}
                    stroke="white"
                    strokeWidth={strokeWidth / 2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.g>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default LoopChain