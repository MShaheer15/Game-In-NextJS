/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useSelector } from 'react-redux'
import Note from '@/app/components/Note'
import Shelf from '@/app/components/Shelf'
import Frame from '@/app/components/Frame'
import Desk from '@/app/components/desk'
import Shelf2 from '@/app/components/Shelf2'
import { useRouter } from 'next/navigation'
import { playClick,playClap } from '@/app/components/SoundPlayer'


const Room = () => {
  const { noteSolved, deskSolved, frameSolved } = useSelector(
    (state: any) => state.game || {}
  )

  const [noteModal, setNoteModal] = useState(false)
  const [deskModal, setDeskModal] = useState(false)
  const [bookShelfModal, setBookShelfModal] = useState(false)
  const [bookShelf2Modal, setBookShelf2Modal] = useState(false)
  const [frameModal, setFrameModal] = useState(false)
  const [doorPopup, setDoorPopup] = useState(false)
  const [doorMessage, setDoorMessage] = useState('')
  const [allTasksComplete, setAllTasksComplete] = useState(false)
  const router = useRouter()

  // Check for completion
  useEffect(() => {
    if (noteSolved && frameSolved && deskSolved) {
      setAllTasksComplete(true)
    }
  }, [noteSolved, frameSolved, deskSolved])

  useEffect(() => {
  if (allTasksComplete) {
    playClap() 
  }
}, [allTasksComplete])

  return (
    <div className='relative w-full h-screen'>
      <Image
        src='/dec.jpg'
        alt='room'
        priority
        fill
        className='object-cover'
      />

      {/* clickable note */}
      {!noteSolved && (
        <div
          className="absolute top-[63%] left-[40%] w-[8%] h-[12%] cursor-pointer"
          onClick={() => {
            playClick()
            setNoteModal(true)
          }}
        />
      )}

      {/* first shelf (always available) */}
      <div
        className="absolute top-[40%] left-[5%] w-[8%] h-[12%] cursor-pointer"
        onClick={() => {
          playClick()
          setBookShelfModal(true)
        }}
      />

      {/* clickable frame (after note solved) */}
      {noteSolved && !frameSolved && (
        <div
          className="absolute top-[20%] left-[40%] w-[8%] h-[12%] cursor-pointer"
          onClick={() => {
            playClick()
            setFrameModal(true)
          }}
        />
      )}

      {/* clickable desk (after frame solved) */}
      {frameSolved && !deskSolved && (
        <div
          className="absolute top-[68%] left-[50%] w-[8%] h-[12%] cursor-pointer"
          onClick={() => setDeskModal(true)}
        />
      )}

      {/* clickable Shelf2 (after frame solved) */}
      {frameSolved && (
        <div
          className="absolute top-[70%] left-[5%] w-[8%] h-[3%] cursor-pointer"
          onClick={() => {
            playClick()
            setBookShelf2Modal(true)
          }}
        />
      )}

      {/* clickable door */}
      <div
        className="absolute top-[40%] left-[80%] w-[8%] h-[12%] cursor-pointer"
        onClick={() => {
          if (noteSolved && frameSolved && deskSolved) {
            setDoorMessage('🎉 Door unlocked! You escaped!')
          } else {
            setDoorMessage('Solve all tasks to unlock the door.')
          }
          setDoorPopup(true)
        }}
      />

      {/* door popup */}
      {doorPopup && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-[#1E1E2E] text-cyan-300 p-6 rounded-xl shadow-lg w-[320px] text-center">
            <p className="text-lg mb-4">{doorMessage}</p>
            <button
              className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600 font-mono"
              onClick={() => setDoorPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* all tasks complete popup */}
      {allTasksComplete && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-[#1E1E2E] text-cyan-300 p-6 rounded-xl shadow-lg w-[320px] text-center">
            <p className="text-lg mb-4">🎉 Congratulations! You have completed all the tasks!</p>
            <button
              className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600 font-mono"
              onClick={() =>{ 
                setAllTasksComplete(false)
              router.push('/')
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* modals */}
      {noteModal && <Note onClose={() => setNoteModal(false)} />}
      {bookShelfModal && <Shelf onClose={() => setBookShelfModal(false)} />}
      {frameModal && <Frame onClose={() => setFrameModal(false)} />}
      {deskModal && <Desk onClose={() => setDeskModal(false)} />}
      {bookShelf2Modal && <Shelf2 onClose={() => setBookShelf2Modal(false)} />}
    </div>
  )
}

export default Room
