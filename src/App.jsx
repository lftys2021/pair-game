import { useState, useEffect, useRef } from 'react';
import Card from './components/Card';
import cardImages from './data/Cards';
import Rank from './components/Rank';
import './App.css'; // 우측 배치를 위한 스타일

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  
  const [rankList, setRankList] = useState([]); // 랭킹 상태 추가
  const [time, setTime] = useState(0); // 시간(초) 상태
  const [isActive, setIsActive] = useState(false); // 타이머 활성화 여부
  const [isGameOver, setIsGameOver] = useState(false); // 👈 게임 종료 상태 추가

  const [choiceOne, setChoiceOne] = useState(null); // 첫 번째 선택
  const [choiceTwo, setChoiceTwo] = useState(null); // 두 번째 선택
  const [disabled, setDisabled] = useState(false); // 카드 클릭 방지 상태

  const timerRef = useRef(null);

  // 타이머 시작/정지 로직
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isActive]);

  // 시간 포맷 변환 함수 (00:00)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // 게임 시작 및 카드 섞기
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages] // 2개씩 쌍으로 만들기
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
    setTime(0);
    setIsActive(true); // 타이머 시작
    setIsGameOver(false); // 👈 새 게임 시작 시 종료 상태 해제
  };

  // 사용자의 선택 핸들링
  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  // 두 카드가 선택되었을 때 비교
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === choiceOne.src) {
              return { ...card, matched: true };
            } else {
              return card;
            }
          });
        });
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1);
    setDisabled(false);
  };

  const resetRank = () => {
    if (window.confirm("정말로 모든 기록을 삭제하시겠습니까?")) {
      setRankList([]);
      // 만약 localStorage를 사용 중이라면 여기서도 지워줘야 합니다.
      // localStorage.removeItem('rankData'); 
    }
  };

  // 게임 종료 감지
  useEffect(() => {
    // 1. 카드가 있고, 2. 모두 맞춰졌고, 3. 아직 종료 처리가 안 된 경우에만 실행
    if (cards.length > 0 && cards.every(card => card.matched) && !isGameOver) {
      setIsActive(false); // 타이머 정지
      setIsGameOver(true); // 👈 즉시 종료 상태로 변경 (중복 실행 방지)

      const newRecord = {
        id: Date.now(),
        turns: turns,
        time: time, // 초 단위 저장
        formattedTime: formatTime(time),
        date: new Date().toLocaleTimeString()
      };
      setRankList(prev => [...prev, newRecord]); // 데이터 보존

      // alert는 렌더링을 방해하므로 모든 상태 업데이트 후에 띄우는 것이 좋습니다.
      setTimeout(() => {
        alert(`축하합니다! ${turns}턴, ${formatTime(time)} 기록입니다.`);
      }, 100);
    }
  }, [cards, isGameOver]); // 👈 의존성 배열에서 불필요한 turns, time은 제거해도 됩니다.

  return (
    <div className="main-layout"> {/* 전체를 감싸는 레이아웃 */}
      <div className="game-section">
        <h1>Matching Game</h1>
        <button onClick={shuffleCards}>New Game</button>
        <div className="timer-display">⏱ {formatTime(time)}</div>
        <div className="card-grid">
          {cards.map(card => (
            <Card 
              key={card.id} 
              card={card} 
              handleChoice={handleChoice}
              flipped={card === choiceOne || card === choiceTwo || card.matched}
              disabled={disabled}
            />
          ))}
        </div>
        <p>Turns: {turns}</p>
      </div>

      <div className="rank-section">
        {/* 리셋 함수를 props로 전달 */}
        <Rank rankList={rankList} onReset={resetRank} />
      </div>
    </div>
  );
}

export default App;