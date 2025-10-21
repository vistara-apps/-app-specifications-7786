import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Zap, Trophy, Users, Share2, Plus, Settings, Crown, Target, Flame } from 'lucide-react'
import HabitCard from './components/HabitCard'
import LoopChain from './components/LoopChain'
import BadgeCollection from './components/BadgeCollection'
import ChallengesList from './components/ChallengesList'
import CreateHabitModal from './components/CreateHabitModal'
import { usePaymentContext } from './hooks/usePaymentContext'

const mockHabits = [
  {
    id: 1,
    name: 'Morning Meditation',
    description: '10 minutes of mindfulness',
    currentStreak: 12,
    longestStreak: 28,
    isCompleted: false,
    theme: 'cosmic',
    completions: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000),
      completed: Math.random() > 0.3
    }))
  },
  {
    id: 2,
    name: 'Read 30 Pages',
    description: 'Daily reading habit',
    currentStreak: 7,
    longestStreak: 15,
    isCompleted: true,
    theme: 'neon',
    completions: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000),
      completed: Math.random() > 0.4
    }))
  },
  {
    id: 3,
    name: 'Workout',
    description: '45 minutes exercise',
    currentStreak: 5,
    longestStreak: 21,
    isCompleted: false,
    theme: 'default',
    completions: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000),
      completed: Math.random() > 0.5
    }))
  }
]

const mockBadges = [
  { id: 1, type: '7day', habit: 'Reading', unlocked: true, date: '2024-01-15' },
  { id: 2, type: '30day', habit: 'Meditation', unlocked: true, date: '2024-01-20' },
  { id: 3, type: '100day', habit: 'Workout', unlocked: false, date: null },
  { id: 4, type: 'challenge_winner', habit: 'Fitness February', unlocked: true, date: '2024-02-28' }
]

const mockChallenges = [
  {
    id: 1,
    name: 'Meditation March',
    description: '30 days of mindfulness',
    duration: 30,
    entryFee: 0.002,
    potTotal: 0.05,
    participants: 25,
    daysLeft: 18,
    isActive: true,
    isJoined: false
  },
  {
    id: 2,
    name: 'Reading Sprint',
    description: '7 days of daily reading',
    duration: 7,
    entryFee: 0.001,
    potTotal: 0.015,
    participants: 15,
    daysLeft: 3,
    isActive: true,
    isJoined: true
  }
]

function App() {
  const [activeTab, setActiveTab] = useState('habits')
  const [habits, setHabits] = useState(mockHabits)
  const [badges, setBadges] = useState(mockBadges)
  const [challenges, setChallenges] = useState(mockChallenges)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showBadgeUnlock, setShowBadgeUnlock] = useState(null)
  
  const { createSession } = usePaymentContext()

  const completeHabit = (habitId) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId && !habit.isCompleted) {
        const newStreak = habit.currentStreak + 1
        
        // Check for badge unlock
        if (newStreak === 7 || newStreak === 30 || newStreak === 100) {
          setTimeout(() => {
            setShowBadgeUnlock({
              type: `${newStreak}day`,
              habit: habit.name
            })
          }, 800)
        }

        return {
          ...habit,
          isCompleted: true,
          currentStreak: newStreak,
          longestStreak: Math.max(habit.longestStreak, newStreak)
        }
      }
      return habit
    }))
  }

  const joinChallenge = async (challengeId) => {
    try {
      await createSession()
      setChallenges(prev => prev.map(challenge => 
        challenge.id === challengeId 
          ? { ...challenge, isJoined: true, participants: challenge.participants + 1 }
          : challenge
      ))
    } catch (error) {
      console.error('Payment failed:', error)
    }
  }

  const shareStreak = (habit) => {
    // In a real app, this would generate a Farcaster frame
    const message = `🔥 ${habit.currentStreak}-day streak on ${habit.name}! Can you beat it?`
    console.log('Sharing to Farcaster:', message)
  }

  const totalStreaks = habits.reduce((acc, habit) => acc + habit.currentStreak, 0)
  const completedToday = habits.filter(h => h.isCompleted).length
  const longestStreak = Math.max(...habits.map(h => h.longestStreak))

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold">LoopHabit</h1>
              <p className="text-xs text-textMuted">Turn goals into loops</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Stats Overview */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">{totalStreaks}</div>
            <div className="text-xs text-textMuted">Total Streaks</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-success">{completedToday}/{habits.length}</div>
            <div className="text-xs text-textMuted">Today</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-warning">{longestStreak}</div>
            <div className="text-xs text-textMuted">Best Streak</div>
          </div>
        </div>

        {/* Main Loop Visualization */}
        <div className="relative mb-8">
          <div className="flex items-center justify-center py-8">
            <LoopChain 
              habits={habits} 
              size="large"
              className="loop-glow"
            />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Daily Goals</h2>
            <p className="text-textMuted text-sm">
              {completedToday === habits.length 
                ? "🎉 All loops closed today!" 
                : `${habits.length - completedToday} loops waiting to close`
              }
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-surface rounded-lg p-1 mb-6">
          {[
            { id: 'habits', label: 'Habits', icon: Target },
            { id: 'badges', label: 'Badges', icon: Trophy },
            { id: 'challenges', label: 'Challenges', icon: Users }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? 'bg-primary text-white shadow-button' 
                  : 'text-textMuted hover:text-text'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'habits' && (
            <motion.div
              key="habits"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {habits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onComplete={() => completeHabit(habit.id)}
                  onShare={() => shareStreak(habit)}
                />
              ))}
              
              <button
                onClick={() => setShowCreateModal(true)}
                className="w-full bg-surface hover:bg-surfaceHover border-2 border-dashed border-border rounded-lg p-6 flex items-center justify-center gap-2 text-textMuted hover:text-text transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add New Habit
              </button>
            </motion.div>
          )}

          {activeTab === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <BadgeCollection badges={badges} />
            </motion.div>
          )}

          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ChallengesList 
                challenges={challenges} 
                onJoin={joinChallenge}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <CreateHabitModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={(habit) => {
          setHabits(prev => [...prev, { ...habit, id: Date.now() }])
          setShowCreateModal(false)
        }}
      />

      {/* Badge Unlock Modal */}
      <AnimatePresence>
        {showBadgeUnlock && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowBadgeUnlock(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-surface rounded-lg p-6 max-w-sm w-full text-center"
              onClick={e => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-warning to-accent rounded-full flex items-center justify-center"
              >
                <Crown className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">Badge Unlocked!</h3>
              <p className="text-textMuted mb-4">
                You earned the {showBadgeUnlock.type} Warrior badge for {showBadgeUnlock.habit}!
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowBadgeUnlock(null)}
                  className="flex-1 py-2 px-4 bg-border rounded-lg text-sm font-medium"
                >
                  Later
                </button>
                <button
                  onClick={async () => {
                    try {
                      await createSession()
                      setShowBadgeUnlock(null)
                    } catch (error) {
                      console.error('Mint failed:', error)
                    }
                  }}
                  className="flex-1 py-2 px-4 bg-primary rounded-lg text-sm font-medium text-white shadow-button"
                >
                  Mint NFT
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App