import React from 'react';
import './Card.css'; // CSS 애니메이션을 넣으면 더 좋습니다.

const Card = ({ card, handleChoice, flipped, disabled }) => {
  const handleClick = () => {
    if (!disabled) {
      handleChoice(card);
    }
  };

  return (
    <div className="card">
      <div className={flipped ? "flipped" : ""}>
        {/* 앞면: 사용자가 업로드할 이미지 자리 */}
        <img className="front" src={card.src} alt="card front" />
        
        {/* 뒷면: 카드 뒷면 이미지 (공통 이미지) */}
        <img 
          className="back" 
          src="/assets/images/hero.png" 
          onClick={handleClick} 
          alt="card back" 
        />
      </div>
    </div>
  );
};

export default Card;