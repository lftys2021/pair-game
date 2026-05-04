import React from 'react';
import './Rank.css';

const Rank = ({ rankList }) => {
  // 정렬 로직: 턴 수가 같으면 시간으로 비교
  const sortedRank = [...rankList].sort((a, b) => {
    if (a.turns === b.turns) {
      return a.time - b.time; // 턴이 같으면 시간이 적은 순
    }
    return a.turns - b.turns; // 턴이 적은 순
  });

  return (
    <div className="rank-container">
      <div className="rank-header">
        <h2>🏆 Ranking</h2>
        {/* 기록이 있을 때만 리셋 버튼 표시 */}
        {rankList.length > 0 && (
          <button className="reset-btn" onClick={onReset}>Reset</button>
        )}
      </div>

      {sortedRank.length === 0 ? (
        <p className="empty-msg">기록이 없습니다.</p>
      ) : (
        <ul>
          {sortedRank.map((record, index) => (
            <li key={record.id} className={index === 0 ? "top-rank" : ""}>
              <span className="medal">{index === 0 ? "🥇" : index + 1}</span>
              <div className="record-info">
                <span className="score">{record.turns} 턴 / {record.formattedTime}</span>
                <span className="date">{record.date}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Rank;