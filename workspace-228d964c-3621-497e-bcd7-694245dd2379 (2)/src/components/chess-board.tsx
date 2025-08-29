'use client'

import { useState, useCallback } from 'react'
import { Chess } from 'chess.js'

interface ChessBoardProps {
  position?: string
  onSquareClick?: (square: string) => void
  highlightedSquares?: string[]
  possibleMoves?: string[]
  lastMove?: { from: string; to: string }
  onMove?: (from: string, to: string) => void
  interactive?: boolean
  showLegalMoves?: boolean
}

const ChessBoard = ({ 
  position = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR',
  onSquareClick,
  highlightedSquares = [],
  possibleMoves = [],
  lastMove,
  onMove,
  interactive = true,
  showLegalMoves = true
}: ChessBoardProps) => {
  const [game, setGame] = useState(() => new Chess(position))
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null)
  const [legalMoves, setLegalMoves] = useState<string[]>([])
  
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1']
  
  const getPieceUnicode = (piece: string) => {
    const pieceMap: { [key: string]: string } = {
      'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
      'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
    }
    return pieceMap[piece] || ''
  }
  
  const getSquareColor = (square: string) => {
    const file = square.charCodeAt(0) - 'a'.charCodeAt(0)
    const rank = parseInt(square[1]) - 1
    return (file + rank) % 2 === 0 ? 'bg-amber-100' : 'bg-amber-800'
  }
  
  const getSquareHighlight = (square: string) => {
    if (highlightedSquares.includes(square)) {
      return 'bg-yellow-400 bg-opacity-50'
    }
    if (possibleMoves.includes(square)) {
      return 'bg-green-400 bg-opacity-30'
    }
    if (selectedSquare === square) {
      return 'bg-blue-400 bg-opacity-50'
    }
    if (legalMoves.includes(square)) {
      return 'bg-green-300 bg-opacity-40'
    }
    if (lastMove && (lastMove.from === square || lastMove.to === square)) {
      return 'bg-blue-400 bg-opacity-30'
    }
    return ''
  }
  
  const updateGamePosition = useCallback((newPosition: string) => {
    const newGame = new Chess(newPosition)
    setGame(newGame)
    setSelectedSquare(null)
    setLegalMoves([])
  }, [])
  
  const handleSquareClick = (square: string) => {
    if (!interactive) {
      onSquareClick?.(square)
      return
    }
    
    const piece = game.get(square)
    
    // If no square is selected and there's a piece of the current player
    if (!selectedSquare && piece && piece.color === game.turn()) {
      setSelectedSquare(square)
      const moves = game.moves({ square, verbose: true })
      setLegalMoves(moves.map(move => move.to))
      return
    }
    
    // If a square is already selected
    if (selectedSquare) {
      // If clicking the same square, deselect it
      if (selectedSquare === square) {
        setSelectedSquare(null)
        setLegalMoves([])
        return
      }
      
      // If clicking on another piece of the same color, select it instead
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square)
        const moves = game.moves({ square, verbose: true })
        setLegalMoves(moves.map(move => move.to))
        return
      }
      
      // Try to make the move
      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q' // Always promote to queen for simplicity
        })
        
        if (move) {
          setGame(new Chess(game.fen()))
          setSelectedSquare(null)
          setLegalMoves([])
          onMove?.(move.from, move.to)
        }
      } catch (error) {
        // Invalid move, just deselect
        setSelectedSquare(null)
        setLegalMoves([])
      }
    }
    
    onSquareClick?.(square)
  }
  
  const renderSquare = (file: string, rank: string) => {
    const square = file + rank
    const piece = game.get(square)
    const baseColor = getSquareColor(square)
    const highlight = getSquareHighlight(square)
    
    return (
      <div
        key={square}
        className={`
          relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center
          cursor-pointer transition-all duration-200 hover:opacity-80
          ${baseColor} ${highlight}
          ${interactive ? 'hover:shadow-lg' : ''}
        `}
        onClick={() => handleSquareClick(square)}
      >
        {piece && (
          <span className="text-3xl md:text-4xl select-none">
            {getPieceUnicode(piece.type === 'knight' ? piece.color === 'w' ? 'N' : 'n' : piece.type[0])}
          </span>
        )}
        {legalMoves.includes(square) && (
          <div className="absolute w-3 h-3 bg-green-600 rounded-full opacity-70"></div>
        )}
        <div className="absolute bottom-0 right-0 text-xs text-gray-600 opacity-50 pointer-events-none">
          {file}{rank}
        </div>
      </div>
    )
  }
  
  // Expose method to update position
  const updatePosition = useCallback((newPosition: string) => {
    updateGamePosition(newPosition)
  }, [updateGamePosition])
  
  // Reset to initial position
  const reset = useCallback(() => {
    const newGame = new Chess()
    setGame(newGame)
    setSelectedSquare(null)
    setLegalMoves([])
  }, [])
  
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid grid-cols-8 border-2 border-gray-800 rounded-lg overflow-hidden shadow-lg">
        {ranks.map(rank => (
          files.map(file => renderSquare(file, rank))
        ))}
      </div>
      
      {interactive && (
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-400 bg-opacity-50"></div>
            <span>Selected</span>
          </div>
          {showLegalMoves && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-300 bg-opacity-40"></div>
              <span>Legal Moves</span>
            </div>
          )}
          {lastMove && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-400 bg-opacity-30"></div>
              <span>Last Move</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ChessBoard