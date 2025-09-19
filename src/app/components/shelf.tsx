interface ShelfProps {
  onClose: () => void
}

const Shelf: React.FC<ShelfProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-[#1E1E2E] text-green-400 font-mono p-6 rounded-lg border border-green-500 w-[300px]">
        <h2 className="text-xl font-bold mb-4 text-center">Bookshelf Hint</h2>
        
        <p className="mb-4 text-center">
          Well let me give you a clue to solve the Riddle: 
          <br />
          <span className="text-cyan-300 font-bold mt-2 inline-block">.   ...  -.-.  .-  .--.  .</span>
        </p>

        <p className="text-sm text-gray-400 mb-4 italic text-center">
          This looks like some kind of code.Try decoding it to find the answer.
        </p>

        <div className="flex justify-center mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-red-400 rounded hover:bg-red-400/10 transition-colors"
          >
            Close Hint
          </button>
        </div>
      </div>
    </div>
  )
}

export default Shelf