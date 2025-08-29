'use client'

import { useState, useRef, useEffect } from 'react'
import { Chess } from 'chess.js'
import ChessBoard from '@/components/chess-board'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

interface Lesson {
  id: string
  title: string
  description: string
  moves: {
    white: string
    black: string[]
    responses: {
      blackMove: string
      whiteResponse: string
      explanation: string
      principles: string[]
    }[]
  }[]
}

const londonOpeningLessons: Lesson[] = [
  {
    id: 'basic-setup',
    title: 'Basic London Setup',
    description: 'Learn the fundamental moves of the London Opening',
    moves: [
      {
        white: '1.d4',
        black: ['1...d5', '1...Nf6', '1...e6', '1...f5'],
        responses: [
          {
            blackMove: '1...d5',
            whiteResponse: '2.Bf4',
            explanation: 'The key move of the London System. Developing the bishop to f4 controls the center and prepares to support e3.',
            principles: ['Develop pieces', 'Control center', 'Prepare pawn structure']
          },
          {
            blackMove: '1...Nf6',
            whiteResponse: '2.Bf4',
            explanation: 'Same approach regardless of Black\'s first move. The bishop development is the priority.',
            principles: ['Consistent development', 'Flexible response', 'Positional play']
          },
          {
            blackMove: '1...e6',
            whiteResponse: '2.Bf4',
            explanation: 'Black prepares to play d5. We continue with our plan, developing the bishop.',
            principles: ['Stick to the plan', 'Prevent counterplay', 'Solid structure']
          },
          {
            blackMove: '1...f5',
            whiteResponse: '2.Bf4',
            explanation: 'Dutch Defense setup. Our bishop development still works well, challenging Black\'s control of e5.',
            principles: ['Challenge opponent\'s ideas', 'Maintain flexibility', 'Positional pressure']
          }
        ]
      },
      {
        white: '2.Bf4',
        black: ['2...Nf6', '2...e6', '2...c5', '2...Bf5'],
        responses: [
          {
            blackMove: '2...Nf6',
            whiteResponse: '3.e3',
            explanation: 'Preparing to develop the dark-squared bishop and support the d4 pawn.',
            principles: ['Complete development', 'Support center', 'Harmonious piece placement']
          },
          {
            blackMove: '2...e6',
            whiteResponse: '3.e3',
            explanation: 'Continuing our development plan. Black prepares d5, we prepare our bishop development.',
            principles: ['Systematic development', 'Pawn structure preparation', 'Long-term planning']
          },
          {
            blackMove: '2...c5',
            whiteResponse: '3.e3',
            explanation: 'Black challenges the center. We maintain our structure and continue development.',
            principles: ['Maintain center control', 'Ignore provocations', 'Stick to development']
          },
          {
            blackMove: '2...Bf5',
            whiteResponse: '3.e3',
            explanation: 'Bishop trade offer. We decline and continue our development plan.',
            principles: ['Avoid unnecessary trades', 'Maintain piece harmony', 'Positional understanding']
          }
        ]
      },
      {
        white: '3.e3',
        black: ['3...e6', '3...c5', '3...b6', '3...Nc6'],
        responses: [
          {
            blackMove: '3...e6',
            whiteResponse: '4.Nf3',
            explanation: 'Developing the knight to its best square, preparing castling and supporting center control.',
            principles: ['Knight development', 'Kingside preparation', 'Center support']
          },
          {
            blackMove: '3...c5',
            whiteResponse: '4.c3',
            explanation: 'Supporting the d4 pawn and preparing to develop the queen\'s knight.',
            principles: ['Pawn support', 'Prevent counterplay', 'Flexible development']
          },
          {
            blackMove: '3...b6',
            whiteResponse: '4.Nf3',
            explanation: 'Black prepares fianchetto. We continue our standard development.',
            principles: ['Standard development', 'Ignore side operations', 'Center focus']
          },
          {
            blackMove: '3...Nc6',
            whiteResponse: '4.Nf3',
            explanation: 'Black develops knight. We mirror with our own knight development.',
            principles: ['Harmonious development', 'Equal tempo', 'Positional balance']
          }
        ]
      }
    ]
  },
  {
    id: 'main-lines',
    title: 'Main Lines and Variations',
    description: 'Explore the most common responses and how to handle them',
    moves: [
      {
        white: '4.Nf3',
        black: ['4...Be7', '4...c5', '4...b6', '4...O-O'],
        responses: [
          {
            blackMove: '4...Be7',
            whiteResponse: '5.Bd3',
            explanation: 'Completing our development. The bishop on d3 supports e4 and controls key diagonals.',
            principles: ['Complete development', 'Prepare e4 push', 'Control key squares']
          },
          {
            blackMove: '4...c5',
            whiteResponse: '5.c3',
            explanation: 'Supporting the center and preparing to meet cxd4 with cxd4.',
            principles: ['Center maintenance', 'Pawn structure', 'Prevent isolani']
          },
          {
            blackMove: '4...b6',
            whiteResponse: '5.Bd3',
            explanation: 'Black prepares Bb7. We continue our development plan.',
            principles: ['Ignore side operations', 'Complete development', 'Center control']
          },
          {
            blackMove: '4...O-O',
            whiteResponse: '5.Bd3',
            explanation: 'Black castles early. We continue our development, preparing to castle ourselves.',
            principles: ['Development priority', 'King safety preparation', 'Positional play']
          }
        ]
      },
      {
        white: '5.Bd3',
        black: ['5...O-O', '5...c5', '5...b6', '5...Nbd7'],
        responses: [
          {
            blackMove: '5...O-O',
            whiteResponse: '6.O-O',
            explanation: 'King safety first. Now we have a solid position and can consider pawn breaks.',
            principles: ['King safety', 'Complete development', 'Prepare middlegame']
          },
          {
            blackMove: '5...c5',
            whiteResponse: '6.c3',
            explanation: 'Supporting the center and preparing to meet Black\'s central challenge.',
            principles: ['Center maintenance', 'Prevent counterplay', 'Solid structure']
          },
          {
            blackMove: '5...b6',
            whiteResponse: '6.O-O',
            explanation: 'Black prepares Bb7. We castle and prepare our own plans.',
            principles: ['King safety', 'Development completion', 'Positional flexibility']
          },
          {
            blackMove: '5...Nbd7',
            whiteResponse: '6.O-O',
            explanation: 'Black develops knight. We complete our development with castling.',
            principles: ['Development priority', 'King safety', 'Positional balance']
          }
        ]
      }
    ]
  },
  {
    id: 'middlegame-plans',
    title: 'Middlegame Plans',
    description: 'Learn typical plans and pawn breaks in the London System',
    moves: [
      {
        white: '6.O-O',
        black: ['6...c5', '6...b6', '6...Nbd7', '6...h6'],
        responses: [
          {
            blackMove: '6...c5',
            whiteResponse: '7.c3',
            explanation: 'Supporting the center and preparing to challenge Black\'s play on the queenside.',
            principles: ['Center control', 'Queenside preparation', 'Solid structure']
          },
          {
            blackMove: '6...b6',
            whiteResponse: '7.Nbd2',
            explanation: 'Preparing to support the e4 push and developing the last piece.',
            principles: ['Complete development', 'Prepare pawn break', 'Positional flexibility']
          },
          {
            blackMove: '6...Nbd7',
            whiteResponse: '7.Nbd2',
            explanation: 'Completing our development and preparing the standard e4 break.',
            principles: ['Development completion', 'Pawn break preparation', 'Harmonious placement']
          },
          {
            blackMove: '6...h6',
            whiteResponse: '7.Nbd2',
            explanation: 'Black prevents Bxh7+. We continue our development, ignoring the weakening move.',
            principles: ['Ignore weakening moves', 'Complete development', 'Prepare central play']
          }
        ]
      },
      {
        white: '7.Nbd2',
        black: ['7...c5', '7...b6', '7...Qc7', '7...cxd4'],
        responses: [
          {
            blackMove: '7...c5',
            whiteResponse: '8.c3',
            explanation: 'Final preparation before the e4 break. Supporting the center completely.',
            principles: ['Center consolidation', 'Pawn break preparation', 'Positional dominance']
          },
          {
            blackMove: '7...b6',
            whiteResponse: '8.e4',
            explanation: 'The key pawn break! Challenging Black\'s center and opening the position.',
            principles: ['Central pawn break', 'Open position', 'Initiative']
          },
          {
            blackMove: '7...Qc7',
            whiteResponse: '8.e4',
            explanation: 'Black prepares queenside play. We strike in the center immediately.',
            principles: ['Central priority', 'Counterattacking play', 'Initiative']
          },
          {
            blackMove: '7...cxd4',
            whiteResponse: '8.exd4',
            explanation: 'Black exchanges in center. We recapture and maintain central control.',
            principles: ['Center maintenance', 'Open file control', 'Positional advantage']
          }
        ]
      }
    ]
  }
]

export default function Home() {
  const [gameMode, setGameMode] = useState<'tutorial' | 'play'>('tutorial')
  const [currentLesson, setCurrentLesson] = useState(0)
  const [currentMove, setCurrentMove] = useState(0)
  const [selectedResponse, setSelectedResponse] = useState(0)
  const [game, setGame] = useState(new Chess())
  const [playGame, setPlayGame] = useState(new Chess())
  const [highlightedSquares, setHighlightedSquares] = useState<string[]>([])
  const [possibleMoves, setPossibleMoves] = useState<string[]>([])
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null)
  const [moveHistory, setMoveHistory] = useState<{ from: string; to: string; fen: string }[]>([])
  const [gameStatus, setGameStatus] = useState('')

  const lesson = londonOpeningLessons[currentLesson]
  const move = lesson.moves[currentMove]
  const response = move.responses[selectedResponse]

  const updateBoardPosition = () => {
    const newGame = new Chess()
    
    // Play all moves up to current position
    for (let i = 0; i <= currentMove; i++) {
      const whiteMove = lesson.moves[i].white
      try {
        // Remove move number and dots from the move string
        const cleanMove = whiteMove.replace(/^\d+\./, '').replace(/\.\.\./, '')
        const moveResult = newGame.move(cleanMove)
        if (moveResult) {
          setLastMove({ from: moveResult.from, to: moveResult.to })
        }
      } catch (e) {
        console.error('Invalid move:', whiteMove)
      }
      
      if (i < currentMove) {
        // For previous moves, use the first response
        const blackMove = lesson.moves[i].responses[0].blackMove
        try {
          // Remove move number and dots from the move string
          const cleanMove = blackMove.replace(/^\d+\./, '').replace(/\.\.\./, '')
          const moveResult = newGame.move(cleanMove)
          if (moveResult) {
            setLastMove({ from: moveResult.from, to: moveResult.to })
          }
        } catch (e) {
          console.error('Invalid move:', blackMove)
        }
      }
    }
    
    // For current move, show the selected response
    try {
      // Remove move number and dots from the move string
      const cleanMove = response.blackMove.replace(/^\d+\./, '').replace(/\.\.\./, '')
      const moveResult = newGame.move(cleanMove)
      if (moveResult) {
        setLastMove({ from: moveResult.from, to: moveResult.to })
      }
    } catch (e) {
      console.error('Invalid move:', response.blackMove)
    }
    
    setGame(newGame)
  }

  const handleResponseSelect = (index: number) => {
    setSelectedResponse(index)
    setTimeout(updateBoardPosition, 100)
  }

  const handlePreviousMove = () => {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1)
      setSelectedResponse(0)
      setTimeout(updateBoardPosition, 100)
    }
  }

  const handleNextMove = () => {
    if (currentMove < lesson.moves.length - 1) {
      setCurrentMove(currentMove + 1)
      setSelectedResponse(0)
      setTimeout(updateBoardPosition, 100)
    }
  }

  const handlePreviousLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1)
      setCurrentMove(0)
      setSelectedResponse(0)
      setTimeout(updateBoardPosition, 100)
    }
  }

  const handleNextLesson = () => {
    if (currentLesson < londonOpeningLessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
      setCurrentMove(0)
      setSelectedResponse(0)
      setTimeout(updateBoardPosition, 100)
    }
  }

  const handlePlayMove = (from: string, to: string) => {
    const newGame = new Chess(playGame.fen())
    try {
      const move = newGame.move({ from, to, promotion: 'q' })
      if (move) {
        setPlayGame(newGame)
        setLastMove({ from: move.from, to: move.to })
        setMoveHistory([...moveHistory, { from: move.from, to: move.to, fen: newGame.fen() }])
        
        // Check game status
        if (newGame.isCheckmate()) {
          setGameStatus(`Checkmate! ${newGame.turn() === 'w' ? 'Black' : 'White'} wins!`)
        } else if (newGame.isDraw()) {
          setGameStatus('Draw!')
        } else if (newGame.isCheck()) {
          setGameStatus(`${newGame.turn() === 'w' ? 'White' : 'Black'} is in check!`)
        } else {
          setGameStatus(`${newGame.turn() === 'w' ? 'White' : 'Black'} to move`)
        }
      }
    } catch (error) {
      console.error('Invalid move:', error)
    }
  }

  const resetPlayGame = () => {
    setPlayGame(new Chess())
    setMoveHistory([])
    setLastMove(null)
    setGameStatus('White to move')
  }

  const undoMove = () => {
    if (moveHistory.length > 0) {
      const newHistory = moveHistory.slice(0, -1)
      setMoveHistory(newHistory)
      
      if (newHistory.length > 0) {
        const lastPosition = newHistory[newHistory.length - 1].fen
        setPlayGame(new Chess(lastPosition))
        setLastMove({ from: newHistory[newHistory.length - 1].from, to: newHistory[newHistory.length - 1].to })
      } else {
        setPlayGame(new Chess())
        setLastMove(null)
      }
      setGameStatus(playGame.turn() === 'w' ? 'White to move' : 'Black to move')
    }
  }

  // Initialize board position
  useEffect(() => {
    updateBoardPosition()
    setGameStatus('White to move')
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            London Opening Mastery
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Learn the London System as White with all possible responses and strategies
          </p>
          
          {/* Mode Toggle */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <Label htmlFor="mode-toggle" className="text-lg font-medium">
              Tutorial Mode
            </Label>
            <Switch
              id="mode-toggle"
              checked={gameMode === 'play'}
              onCheckedChange={(checked) => setGameMode(checked ? 'play' : 'tutorial')}
            />
            <Label htmlFor="mode-toggle" className="text-lg font-medium">
              Play Mode
            </Label>
          </div>
        </div>

        {gameMode === 'tutorial' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chess Board Section */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="text-2xl">Current Position</CardTitle>
                <CardDescription>
                  Lesson {currentLesson + 1}: {lesson.title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center mb-6">
                  <ChessBoard
                    position={game.fen()}
                    highlightedSquares={highlightedSquares}
                    possibleMoves={possibleMoves}
                    lastMove={lastMove}
                    interactive={false}
                  />
                </div>
                
                <div className="text-center mb-4">
                  <div className="text-lg font-semibold mb-2">
                    Move {currentMove + 1}/{lesson.moves.length}
                  </div>
                  <div className="text-xl font-bold text-blue-600 mb-2">
                    {move.white}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center mb-4">
                  <Button 
                    variant="outline" 
                    onClick={handlePreviousLesson}
                    disabled={currentLesson === 0}
                  >
                    Previous Lesson
                  </Button>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={handlePreviousMove}
                      disabled={currentMove === 0}
                    >
                      Previous
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={handleNextMove}
                      disabled={currentMove === lesson.moves.length - 1}
                    >
                      Next
                    </Button>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={handleNextLesson}
                    disabled={currentLesson === londonOpeningLessons.length - 1}
                  >
                    Next Lesson
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tutorial Content */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="text-2xl">Learning Content</CardTitle>
                <CardDescription>
                  {lesson.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="responses" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="responses">Black Responses</TabsTrigger>
                    <TabsTrigger value="explanation">Explanation</TabsTrigger>
                    <TabsTrigger value="principles">Principles</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="responses" className="space-y-4">
                    <h3 className="text-lg font-semibold mb-3">
                      Black's possible responses to {move.white}:
                    </h3>
                    <div className="grid gap-3">
                      {move.responses.map((response, index) => (
                        <Button
                          key={index}
                          variant={selectedResponse === index ? "default" : "outline"}
                          className="justify-start h-auto p-4"
                          onClick={() => handleResponseSelect(index)}
                        >
                          <div className="text-left">
                            <div className="font-semibold">{response.blackMove}</div>
                            <div className="text-sm text-gray-600 mt-1">
                              {response.whiteResponse}
                            </div>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="explanation" className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Current Position:</h3>
                      <p className="text-gray-700 mb-4">
                        After {move.white} {response.blackMove}
                      </p>
                      
                      <h3 className="text-lg font-semibold mb-2">Your Response:</h3>
                      <div className="text-xl font-bold text-blue-600 mb-3">
                        {response.whiteResponse}
                      </div>
                      
                      <h3 className="text-lg font-semibold mb-2">Explanation:</h3>
                      <p className="text-gray-700 leading-relaxed">
                        {response.explanation}
                      </p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="principles" className="space-y-4">
                    <h3 className="text-lg font-semibold mb-3">Key Principles:</h3>
                    <div className="grid gap-3">
                      {response.principles.map((principle, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Badge variant="secondary" className="mt-1">
                            {index + 1}
                          </Badge>
                          <span className="text-gray-700">{principle}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold mb-2">London System Tips:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Develop pieces to natural squares</li>
                        <li>• Control the center with pawns and pieces</li>
                        <li>• Prepare the e4 pawn break</li>
                        <li>• Maintain a solid pawn structure</li>
                        <li>• Look for opportunities to expand in the center</li>
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Play Mode Chess Board */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="text-2xl">Play Chess</CardTitle>
                <CardDescription>
                  {gameStatus}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center mb-6">
                  <ChessBoard
                    position={playGame.fen()}
                    onMove={handlePlayMove}
                    lastMove={lastMove}
                    interactive={true}
                    showLegalMoves={true}
                  />
                </div>
                
                {/* Game Controls */}
                <div className="flex justify-center gap-4 mb-4">
                  <Button onClick={resetPlayGame} variant="outline">
                    New Game
                  </Button>
                  <Button onClick={undoMove} variant="outline" disabled={moveHistory.length === 0}>
                    Undo Move
                  </Button>
                </div>
                
                {/* Move History */}
                <div className="mt-4">
                  <h3 className="text-lg font-semibold mb-2">Move History</h3>
                  <ScrollArea className="h-32 w-full border rounded p-2">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {moveHistory.map((move, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="font-medium">{Math.floor(index / 2) + 1}{index % 2 === 0 ? '.' : '...'}</span>
                          <span>{move.from}{move.to}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </CardContent>
            </Card>

            {/* Play Mode Info */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="text-2xl">Chess Practice</CardTitle>
                <CardDescription>
                  Play a full game of chess or practice the London Opening
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="tips" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="tips">Playing Tips</TabsTrigger>
                    <TabsTrigger value="london">London Practice</TabsTrigger>
                    <TabsTrigger value="rules">Chess Rules</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="tips" className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">General Chess Tips:</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Control the center of the board</li>
                        <li>• Develop your pieces early</li>
                        <li>• Castle your king to safety</li>
                        <li>• Don't move the same piece multiple times in the opening</li>
                        <li>• Connect your rooks by developing all pieces</li>
                        <li>• Look for tactical opportunities</li>
                        <li>• Think about your opponent's plans</li>
                      </ul>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="london" className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">London System Practice:</h3>
                      <p className="text-gray-700 mb-3">
                        Try to play the London Opening in your games:
                      </p>
                      <div className="space-y-2 text-gray-700">
                        <p><strong>1.d4</strong> - Control the center</p>
                        <p><strong>2.Bf4</strong> - Key London System move</p>
                        <p><strong>3.e3</strong> - Support the center</p>
                        <p><strong>4.Nf3</strong> - Develop knight</p>
                        <p><strong>5.Bd3</strong> - Complete development</p>
                        <p><strong>6.O-O</strong> - King safety</p>
                        <p><strong>7.Nbd2</strong> - Prepare e4 break</p>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="rules" className="space-y-4">
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Basic Chess Rules:</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Pawns move forward one square, capture diagonally</li>
                        <li>• Knights move in an L-shape (2+1 squares)</li>
                        <li>• Bishops move diagonally any distance</li>
                        <li>• Rooks move horizontally or vertically</li>
                        <li>• Queens combine rook and bishop moves</li>
                        <li>• Kings move one square in any direction</li>
                        <li>• Castling: King moves 2 squares toward rook</li>
                        <li>• En passant: Special pawn capture rule</li>
                        <li>• Pawn promotion: Pawn reaches 8th rank</li>
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Progress Overview - Only show in tutorial mode */}
        {gameMode === 'tutorial' && (
          <Card className="mt-8 p-6">
            <CardHeader>
              <CardTitle>Course Progress</CardTitle>
              <CardDescription>
                Track your journey through the London Opening
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {londonOpeningLessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      index === currentLesson
                        ? 'border-blue-500 bg-blue-50'
                        : index < currentLesson
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-300 bg-gray-50'
                    }`}
                  >
                    <h3 className="font-semibold mb-2">{lesson.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{lesson.description}</p>
                    <div className="text-xs text-gray-500">
                      {lesson.moves.length} moves
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}