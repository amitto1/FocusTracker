'use client'
import React, { useState, useEffect } from 'react';

// --- TYPESCRIPT DEFINITIONS ---
interface SquareProps {
  value: string | null;
  onSquareClick: () => void;
  isDarkMode: boolean;
}

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: string;
  duration: string;
  size: string;
}

interface GraffitiProps {
  winnerName: string;
  winnerAvatar: string | null;
}

// 1. DUMB CHILD COMPONENT
function Square({ value, onSquareClick, isDarkMode }: SquareProps) {
  return (
    <button 
      className="safe-touch-btn active-scale"
      onClick={onSquareClick}
      style={{
        width: '85px',
        height: '85px',
        fontSize: '2.5rem',
        background: isDarkMode ? '#2d3436' : '#fff',
        border: isDarkMode ? '4px solid #1e272e' : '4px solid #f0f0f0',
        borderRadius: '12px',
        cursor: 'pointer',
        boxShadow: isDarkMode ? 'inset 0 -4px 0 #1e272e' : 'inset 0 -4px 0 #e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.1s ease, background 0.3s ease',
      }}
    >
      {value}
    </button>
  );
}

// 2. CONFETTI ENGINE
function ConfettiCelebration() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502', '#ff6b81', '#747d8c'];
    const generatedPieces = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 2}s`,
      duration: `${1.5 + Math.random() * 2}s`,
      size: `${10 + Math.random() * 10}px`
    }));
    setPieces(generatedPieces);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 999, overflow: 'hidden' }}>
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '20%',
            animation: `fall ${p.duration} linear infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

// 3. GRAFFITI OVERLAY
function GraffitiOverlay({ winnerName, winnerAvatar }: GraffitiProps) {
  return (
    <div style={{
      position: 'absolute',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(2px)',
      zIndex: 10,
      pointerEvents: 'none',
      animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards'
    }}>
      <style>{`
        @keyframes popIn {
          0% { transform: scale(0) rotate(-15deg); opacity: 0; }
          100% { transform: scale(1.05) rotate(-5deg); opacity: 1; }
        }
      `}</style>
      <div style={{
        padding: '20px',
        background: 'linear-gradient(135deg, #FFDE4D 0%, #FFB22C 100%)',
        border: '6px solid #FF4C4C',
        borderRadius: '24px',
        boxShadow: '0 12px 0 #FF4C4C, 0 15px 25px rgba(0,0,0,0.3)',
        color: '#fff',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '5px' }}>{winnerAvatar}</div>
        <div style={{
          fontFamily: '"Impact", "Arial Black", sans-serif',
          fontSize: '2rem',
          color: '#333',
          textTransform: 'uppercase',
          textShadow: '2px 2px 0px #fff'
        }}>
          {winnerName} WINS!
        </div>
        <div style={{ fontSize: '1.1rem', marginTop: '5px', color: '#FF4C4C', fontWeight: 'bold' }}>
          🌟 SUPERSTAR! 🌟
        </div>
      </div>
    </div>
  );
}

// 4. MAIN GAME COMPONENT
export default function TicTacToe() {
  const [darkMode, setDarkMode] = useState(false);

  const [player1Name, setPlayer1Name] = useState('Hero 1');
  const [player1Avatar, setPlayer1Avatar] = useState('❌');
  
  const [player2Name, setPlayer2Name] = useState('Hero 2');
  const [player2Avatar, setPlayer2Avatar] = useState('⭕');

  const [isGameStarted, setIsGameStarted] = useState(false);

  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const avatarOptions = ['❌', '⭕', '🚀', '👾', '🦁', '🦖', '🦄', '👻', '🍕', '🤖'];

  const winData = calculateWinner(squares);
  const winner = winData ? winData.player : null;
  const winningLineIndex = winData ? winData.lineIndex : null;

  function handleClick(index: number) {
    if (squares[index] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? player1Avatar : player2Avatar;
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  let status;
  if (winner) {
    status = `🎉 Victory Royale! 🎉`;
  } else if (!squares.includes(null)) {
    status = "🤝 Friendly Tie Game!";
  } else {
    status = `It is ${xIsNext ? player1Name : player2Name}'s Turn! ${xIsNext ? player1Avatar : player2Avatar}`;
  }

  const strikeStyles = [
    { width: '255px', height: '8px', top: '38px', left: '0px', transform: 'none' },
    { width: '255px', height: '8px', top: '123px', left: '0px', transform: 'none' },
    { width: '255px', height: '8px', top: '208px', left: '0px', transform: 'none' },
    { width: '8px', height: '255px', top: '0px', left: '38px', transform: 'none' },
    { width: '8px', height: '255px', top: '0px', left: '123px', transform: 'none' },
    { width: '8px', height: '255px', top: '0px', left: '208px', transform: 'none' },
    { width: '320px', height: '8px', top: '123px', left: '-32px', transform: 'rotate(45deg)' },
    { width: '320px', height: '8px', top: '123px', left: '-32px', transform: 'rotate(-45deg)' }
  ];

  return (
    <div style={{ 
      backgroundColor: darkMode ? '#1e272e' : '#ffffff', 
      minHeight: '100vh', 
      width: '100%',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '20px'
    }}>
      
      {/* GLOBAL CSS: FORCES OLD IPADS TO REGISTER CLICKS INSTANTLY */}
      <style>{`
        .safe-touch-btn {
          touch-action: manipulation !important;
          -webkit-tap-highlight-color: transparent !important;
          outline: none !important;
        }
        .active-scale:active { transform: scale(0.92) !important; }
        .active-bounce:active { transform: translateY(4px) !important; }
      `}</style>

      {/* THEME TOGGLE BUTTON */}
      <button 
        className="safe-touch-btn"
        onClick={() => setDarkMode(!darkMode)}
        style={{
          alignSelf: 'flex-end',
          marginRight: '30px',
          padding: '10px 15px',
          fontSize: '1.2rem',
          background: darkMode ? '#2d3436' : '#f0f0f0',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      {/* PHASE 1: SETUP WINDOW */}
      {!isGameStarted ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px', fontFamily: '"Comic Sans MS", sans-serif', padding: '10px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '25px', color: '#FFB22C', textShadow: darkMode ? '2px 2px 0px #000' : '2px 2px 0px #333', textAlign: 'center' }}>🎮 Choose Your Hero!</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', width: '320px' }}>
            <div style={{ background: darkMode ? '#2d3436' : '#FFF7D6', padding: '15px', borderRadius: '16px', border: darkMode ? '3px solid #7f8c8d' : '3px solid #FFDE4D', color: darkMode ? '#fff' : '#000' }}>
              <label style={{ fontWeight: 'bold', color: darkMode ? '#FFDE4D' : '#B57C00' }}>Player X Name:</label>
              <input 
                type="text" 
                value={player1Name} 
                onChange={(e) => setPlayer1Name(e.target.value)} 
                style={{ width: '100%', padding: '8px', marginTop: '5px', fontSize: '1rem', borderRadius: '8px', border: '2px solid #FFDE4D', background: darkMode ? '#1e272e' : '#fff', color: darkMode ? '#fff' : '#000' }}
              />
              <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '8px' }}>
                {avatarOptions.filter(emoji => emoji !== player2Avatar).map(emoji => (
                  <button 
                    key={emoji} 
                    className="safe-touch-btn"
                    onClick={() => setPlayer1Avatar(emoji)}
                    style={{ fontSize: '1.4rem', padding: '5px', background: player1Avatar === emoji ? '#FFB22C' : (darkMode ? '#1e272e' : '#fff'), border: '2px solid #FFDE4D', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
            
            <div style={{ background: darkMode ? '#2d3436' : '#E3F2FD', padding: '15px', borderRadius: '16px', border: darkMode ? '3px solid #7f8c8d' : '3px solid #90CAF9', color: darkMode ? '#fff' : '#000' }}>
              <label style={{ fontWeight: 'bold', color: darkMode ? '#90CAF9' : '#1565C0' }}>Player O Name:</label>
              <input 
                type="text" 
                value={player2Name} 
                onChange={(e) => setPlayer2Name(e.target.value)} 
                style={{ width: '100%', padding: '8px', marginTop: '5px', fontSize: '1rem', borderRadius: '8px', border: '2px solid #90CAF9', background: darkMode ? '#1e272e' : '#fff', color: darkMode ? '#fff' : '#000' }}
              />
              <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '8px' }}>
                {avatarOptions.filter(emoji => emoji !== player1Avatar).map(emoji => (
                  <button 
                    key={emoji} 
                    className="safe-touch-btn"
                    onClick={() => setPlayer2Avatar(emoji)}
                    style={{ fontSize: '1.4rem', padding: '5px', background: player2Avatar === emoji ? '#42A5F5' : (darkMode ? '#1e272e' : '#fff'), border: '2px solid #90CAF9', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="safe-touch-btn active-bounce"
              onClick={() => setIsGameStarted(true)}
              style={{ padding: '15px', fontSize: '1.3rem', fontWeight: 'bold', background: '#2ed573', color: '#fff', border: 'none', borderRadius: '16px', boxShadow: '0 6px 0 #218c47', cursor: 'pointer', transition: 'transform 0.1s ease' }}
            >
              LET'S PLAY! ⚔️
            </button>
          </div>
        </div>
      ) : (
        /* PHASE 2: ACTIVE PLAYING BOARD GRID */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: '"Comic Sans MS", sans-serif' }}>
          {winner && <ConfettiCelebration />}

          <h2 style={{ fontSize: '2rem', color: winner ? '#2ed573' : (darkMode ? '#fff' : '#333'), marginBottom: '20px', textShadow: darkMode ? '1px 1px 0px #000' : '1px 1px 0px #eee', textAlign: 'center' }}>{status}</h2>
          
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, 85px)', background: darkMode ? '#2d3436' : '#f0f0f0', padding: '8px', borderRadius: '20px', border: darkMode ? '4px solid #7f8c8d' : '4px solid #ddd' }}>
            
            {winner && <GraffitiOverlay winnerName={winner === player1Avatar ? player1Name : player2Name} winnerAvatar={winner} />}

            <Square value={squares[0]} onSquareClick={() => handleClick(0)} isDarkMode={darkMode} />
            <Square value={squares[1]} onSquareClick={() => handleClick(1)} isDarkMode={darkMode} />
            <Square value={squares[2]} onSquareClick={() => handleClick(2)} isDarkMode={darkMode} />
            <Square value={squares[3]} onSquareClick={() => handleClick(3)} isDarkMode={darkMode} />
            <Square value={squares[4]} onSquareClick={() => handleClick(4)} isDarkMode={darkMode} />
            <Square value={squares[5]} onSquareClick={() => handleClick(5)} isDarkMode={darkMode} />
            <Square value={squares[6]} onSquareClick={() => handleClick(6)} isDarkMode={darkMode} />
            <Square value={squares[7]} onSquareClick={() => handleClick(7)} isDarkMode={darkMode} />
            <Square value={squares[8]} onSquareClick={() => handleClick(8)} isDarkMode={darkMode} />

            {winningLineIndex !== null && (
              <div style={{
                position: 'absolute',
                background: '#ff4757',
                borderRadius: '10px',
                pointerEvents: 'none',
                zIndex: 5,
                width: strikeStyles[winningLineIndex].width,
                height: strikeStyles[winningLineIndex].height,
                top: strikeStyles[winningLineIndex].top,
                left: strikeStyles[winningLineIndex].left,
                transform: strikeStyles[winningLineIndex].transform
              }} />
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '15px', marginTop: '35px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {(winner || !squares.includes(null)) && (
              <button 
                className="safe-touch-btn active-bounce"
                onClick={() => { setSquares(Array(9).fill(null)); setXIsNext(true); }}
                style={{ padding: '12px 24px', fontSize: '1.1rem', fontWeight: 'bold', background: '#FFB22C', color: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 0 #B57C00', cursor: 'pointer', transition: 'transform 0.1s ease' }}
              >
                Play Again! 🔄
              </button>
            )}
            
            <button 
              className="safe-touch-btn active-bounce"
              onClick={() => {
                setSquares(Array(9).fill(null));
                setXIsNext(true);
                setIsGameStarted(false); 
              }}
              style={{ padding: '12px 24px', fontSize: '1.1rem', fontWeight: 'bold', background: '#b2bec3', color: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 0 #636e72', cursor: 'pointer', transition: 'transform 0.1s ease' }}
            >
              Pick Characters ⚙️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function calculateWinner(squares: (string | null)[]) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], lineIndex: i };
    }
  }
  return null;
}