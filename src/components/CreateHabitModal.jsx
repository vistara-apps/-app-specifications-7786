import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Palette } from 'lucide-react'

const CreateHabitModal = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    theme: 'default'
  })

  const themes = [
    { id: 'default', name: 'Ocean', colors: 'from-primary to-blue-400' },
    { id: 'neon', name: 'Neon', colors: 'from-loopNeon to-pink-400' },
    { id: 'cosmic', name: 'Cosmic', colors: 'from-loopCosmic to-purple-400' },
    { id: 'minimal', name: 'Minimal', colors: 'from-gray-300 to-gray-400' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onCreate({
        ...formData,
        currentStreak: 0,
        longestStreak: 0,
        isCompleted: false,
        completions: []
      })
      setFormData({ name: '', description: '', theme: 'default' })
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-surface rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Create New Habit</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-border hover:bg-surfaceHover flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Habit Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Habit Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Morning Meditation"
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text placeholder-textMuted"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description (optional)
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="e.g., 10 minutes of mindfulness"
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text placeholder-textMuted"
              />
            </div>

            {/* Theme Selection */}
            <div>
              <label className="block text-sm font-medium mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Loop Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {themes.map(theme => (
                  <motion.button
                    key={theme.id}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, theme: theme.id }))}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.theme === theme.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-textMuted'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-full h-8 rounded-md bg-gradient-to-r ${theme.colors} mb-2`} />
                    <div className="text-sm font-medium">{theme.name}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full bg-primary hover:bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium shadow-button transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Create Habit
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CreateHabitModal