import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { solveNote } from '../store/gameSlice'
import { playSuccess, playWrong } from './SoundPlayer'


interface NoteProps {
  onClose: () => void
}

const Note: React.FC<NoteProps> = ({ onClose }) => {
  const [answer, setAnswer] = useState('')
  const dispatch = useDispatch()

  const checkAnswer = () => {
    if (answer.toLowerCase() === 'escape') {
      dispatch(solveNote())
      playSuccess()
      setTimeout(() => {
        alert("Correct! The note is solved.")
        onClose()
      }, 100);
    } else {
        playWrong()
        setTimeout(() => {
            alert("Wrong answer, try again.")
        }, 100);
    }
  }

  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 bg-black text-green-400 font-mono p-6 rounded-lg border border-green-500 w-[300px]">
      <p className="mb-4">
        Riddle: I am the way out, but never the way in. What am I?(look around)
      </p>

      <input
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full p-2 mb-3 bg-black border border-green-400 text-green-300 font-mono"
      />

      <div className="flex justify-between">
        <button
          onClick={checkAnswer}
          className="px-3 py-1 border border-green-400 rounded hover:bg-green-400/10 transition-colors"
        >
          Submit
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

export default Note
