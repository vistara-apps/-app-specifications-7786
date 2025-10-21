/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        textMuted: 'hsl(215, 20%, 65%)',
        accent: 'hsl(280, 85%, 60%)',
        border: 'hsl(217, 33%, 25%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(220, 90%, 56%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(221, 39%, 16%)',
        surfaceHover: 'hsl(221, 39%, 20%)',
        warning: 'hsl(38, 92%, 50%)',
        loopNeon: 'hsl(320, 100%, 60%)',
        loopCosmic: 'hsl(250, 95%, 65%)',
        loopMinimal: 'hsl(0, 0%, 90%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 90%, 10%, 0.25)',
        'button': '0 4px 12px hsla(220, 90%, 30%, 0.3)',
        'loop-glow': '0 0 20px hsla(280, 85%, 60%, 0.4)',
      },
      animation: {
        'loop-complete': 'loopComplete 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        'loop-break': 'loopBreak 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'badge-unlock': 'badgeUnlock 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        'streak-pulse': 'streakPulse 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        loopComplete: {
          '0%': { strokeDasharray: '0 100', opacity: '0.5' },
          '100%': { strokeDasharray: '100 0', opacity: '1' },
        },
        loopBreak: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '25%': { transform: 'scale(1.1) rotate(-2deg)' },
          '75%': { transform: 'scale(0.95) rotate(2deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        badgeUnlock: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        streakPulse: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}