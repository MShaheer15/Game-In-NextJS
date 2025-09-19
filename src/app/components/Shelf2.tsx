'use client'

import React from 'react'
import { playMf, stopSong } from './SoundPlayer'

interface Shelf2 {
  onClose: () => void
}

const Shelf2: React.FC<Shelf2> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-[#1E1E2E] text-green-400 font-mono p-6 rounded-lg border border-green-500 w-[300px] relative">

        {/* Hint Caption */}
        <h2 className="text-xl font-bold mb-4 text-center">Another Clue</h2>

        <p 
          className="text-center text-green-300 font-bold cursor-pointer hover:text-cyan-300 hover:underline transition-colors mb-4"
          onClick={() => alert("Maybe the name is answer to the desk")}
        >
          maybe the name is answer to the desk
        </p>

        {/* Play / Stop Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={playMf}
            className="px-4 py-2 border border-green-400 rounded hover:bg-green-400/10 transition-colors"
          >
            Play Song
          </button>
          <button
            onClick={stopSong}
            className="px-4 py-2 border border-red-400 rounded hover:bg-red-400/10 transition-colors"
          >
            Stop Song
          </button>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => {
              stopSong() // ensure song stops when modal closes
              onClose()
            }}
            className="px-4 py-2 border border-red-400 rounded hover:bg-red-400/10 transition-colors"
          >
            Close 
          </button>
        </div>

      </div>
    </div>
  )
}

export default Shelf2
