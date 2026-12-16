import styled from "styled-components";

export const CharacterRoot = styled.div`
  position: relative;
  width: 180px;
  height: 270px;
  flex-shrink: 0;

  --head-angle: 0deg;
  --arm-angle: 0deg;
  --feet-angle: 0deg;

  .arm {
    position: absolute;
    top: 91px;
    left: 83px;
    width: 3px;
    height: 77px;

    transform-origin: top center;

    .arm__line {
      width: 100%;
      height: 100%;
      background: #111;
      border-radius: 4px;
      transform-origin: top center;
    }
  }

  .arm--left {
    transform: rotate(calc(-65deg + var(--arm-angle)));
  }

  .arm--right {
    transform: rotate(calc(35deg - var(--arm-angle)));
  }

  .leg {
    position: absolute;
    top: 185px;
    left: 109px;
    width: 3px;
    height: 57px;

    transform-origin: top center;

    .leg__line {
      width: 100%;
      height: 100%;
      background: #111;
      border-radius: 4px;
    }
  }

  .leg--left {
    transform: rotate(calc(38deg + var(--feet-angle)));
  }

  .leg--right {
    transform: rotate(calc(-45deg - var(--feet-angle)));
  }

  /* Character animation */

  .head {
    animation: head-movement 3s ease-in-out infinite;
  }

  .character__arm-animation {
    animation: arm-movement 2.5s ease-in-out infinite;
  }

  @keyframes head-movement {
    0%,
    100% {
      translate: 0 0;
    }

    50% {
      translate: 0 -2px;
    }
  }

  @keyframes arm-movement {
    0%,
    100% {
      transform: rotate(0deg);
    }

    50% {
      transform: rotate(-8deg);
    }
  }

  /* Second character */

  &.character--right {
    .head {
      left: 53px;
    }

    .torso {
      left: 80px;
      transform: rotate(14deg);
    }

    .arm {
      left: 86px;
    }

    .arm--left {
      display: none;
    }

    .arm--right {
      transform: rotate(calc(110deg - var(--arm-angle)));
    }

    .leg {
      left: 110px;
    }

    .leg--left {
      transform: rotate(calc(42deg + var(--feet-angle)));
    }

    .leg--right {
      transform: rotate(calc(-35deg - var(--feet-angle)));
    }
  }
`;

export const Head = styled.div`
  position: absolute;
  top: 5px;
  left: 47px;
  width: 62px;
  height: 62px;

  border: 2.5px solid #111;
  border-radius: 50%;
  background: white;
  z-index: 2;

  transform: rotate(var(--head-angle));
  transform-origin: center bottom;
`;

export const Torso = styled.div`
  position: absolute;
  top: 60px;
  left: 78px;
  width: 13px;
  height: 133px;

  background: #080808;
  border-radius: 10px;

  transform: rotate(-14deg);
  transform-origin: top center;
`;
