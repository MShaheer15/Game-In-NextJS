'use client'

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { solveDesk } from '@/app/store/gameSlice'
import { playSuccess, playWrong } from '@/app/components/SoundPlayer'

interface DeskProps {
  onClose: () => void
}

const Desk: React.FC<DeskProps> = ({ onClose }) => {
  const [answer, setAnswer] = useState('')
  const dispatch = useDispatch()

  const checkAnswer = () => {
    
    if (answer.toLowerCase().trim() === 'morning flower') {
      dispatch(solveDesk())
      playSuccess()
      setTimeout(() => {
        alert('The drawer clicks open — you found the key!')
        onClose()
      }, 100)
    } else {
      playWrong()
      setTimeout(() => {
        alert('That doesn’t work. Keep trying.')
      }, 100)
    }
  }

  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 bg-black text-green-400 font-mono p-6 rounded-lg border border-green-500 w-[320px]">
      <p className="mb-4">
        A mysterious drawer is locked tight. Maybe it responds to the name of the song you found — try looking around to find the key.
      </p>

      <input
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Enter the song title..."
        className="w-full p-2 mb-3 bg-black border border-green-400 text-green-300 font-mono"
      />

      <div className="flex justify-between">
        <button
          onClick={checkAnswer}
          className="px-3 py-1 border border-green-400 rounded hover:bg-green-400/10 transition-colors"
        >
          Unlock
        </button>
        <button
          onClick={onClose}
          className="px-4 py-2 border border-red-400 rounded hover:bg-red-400/10 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default Desk
