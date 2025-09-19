'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

const HowToPlay = () => {
  const router = useRouter()

  return (
    <div className="w-full h-screen bg-[#1E1E2E] text-green-400 font-mono flex flex-col justify-center items-center p-6">
      <h1 className="text-3xl font-bold mb-6">💡 How to Play</h1>

      <ol className="list-decimal list-inside mb-8 space-y-2 text-lg text-green-300 max-w-xl">
        <li>Explore the room by clicking on objects you see.</li>
        <li>Check shelves and notes to find hidden codes and clues.</li>
        <li>Solve the tasks in order: <strong>Shelf → Note → Frame → Desk & Shelf2</strong>.</li>
        <li>Enter the codes or answers you find to unlock items.</li>
        <li>Once all tasks are solved, you will see a final congratulations popup!</li>
      </ol>

      <button
        onClick={() => router.back()}
        className="px-6 py-2 border border-red-400 rounded hover:bg-red-400/10 transition-colors text-green-200"
      >
        ← Back
      </button>
    </div>
  )
}

export default HowToPlay
