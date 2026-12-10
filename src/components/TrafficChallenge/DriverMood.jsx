import styled, { keyframes } from "styled-components";

const appear = keyframes`
  from {
    opacity: 0;
    transform: translateY(5px) scale(0.8);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const MoodContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;

  .drivers {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    max-width: 120px;
    gap: 2px;
  }
`;

export const DriverCount = styled.span`
  font-size: 11px;
  color: #777;
  white-space: nowrap;
`;

export const DriverEmoji = styled.span`
  font-size: 20px;
  animation: ${appear} 0.35s ease both;
  animation-delay: ${({ $index }) => $index * 0.05}s;
`;

const getMood = (state, waitingTime) => {
  if (state === "green") return "🤩";
  if (state === "yellow") return "🤨";

  if (waitingTime < 4) return "😌";
  if (waitingTime < 7) return "😐";
  if (waitingTime < 10) return "😟";

  return "😤";
};

export default function DriverMood({ count, state, waitingTime }) {
  const emoji = getMood(state, waitingTime);

  return (
    <MoodContainer>
      {/* <DriverCount>{count} waiting</DriverCount> */}

      <div className="drivers">
        {Array.from({ length: count }, (_, index) => (
          <DriverEmoji key={index} $index={index}>
            {emoji}
          </DriverEmoji>
        ))}
      </div>
    </MoodContainer>
  );
}
