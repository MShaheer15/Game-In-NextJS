import React from 'react'
import { solveFrame } from '../store/gameSlice'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { playClick, playSuccess,playWrong } from './SoundPlayer'
import Image from 'next/image'

interface FrameProps {
  onClose: () => void
}

const Frame: React.FC<FrameProps> = ({ onClose }) => {

    const dispatch = useDispatch()
      const [input, setInput] = useState('')

      const checkFrameCode = () => {
        playClick()
        if(input.toLocaleLowerCase() === '979t'){
            dispatch(solveFrame())
            playSuccess()
            setTimeout(() => {
                alert('You discovered the hidden clue in the frame!')
                onClose()
            }, 100);
        } else {
            playWrong()
            setTimeout(() => {
                alert('Nothing happens. Maybe the code is wrong...')
            }, 100);
        }
        }
  return (<div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                bg-black text-green-400 font-mono p-6 rounded-lg 
                border border-green-500 w-[320px] z-50 overflow-hidden">
  {/* Image slightly bigger than frame */}
  <div className="absolute -top-4 -left-4 w-[340px] h-[200px]">
    <Image
      src="/img/frame.jpg"
      alt="mysterious frame"
      fill
      className="object-cover"
    />
  </div>

  {/* Push text below image */}
  <p className="mt-[180px] mb-4">
   Something seems off… maybe there’s a hidden code?
  </p>

  <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder="Enter the code"
    className="w-full p-2 mb-3 bg-black border border-green-400 text-green-300 font-mono"
  />

  <div className="flex justify-between">
    <button
      onClick={checkFrameCode}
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
export default Frame