import useTrafficController from "../../hooks/useTrafficController";

import Intersection from "../../components/TrafficChallenge/Intersection";
import TrafficControls from "../../components/TrafficChallenge/TrafficControls";

import {
  TrafficLightStyles,
  Header,
  Subtitle,
  SimulationSection,
} from "./styles";

export default function TrafficChallenge() {
  const traffic = useTrafficController();

  return (
    // <TrafficLightStyles></TrafficLightStyles>
    <TrafficLightStyles>
      {/* <Header>
        <span>INTERACTIVE SIMULATION</span>
        <h1>Traffic Intersection</h1>
        <Subtitle>A little patience goes a long way.</Subtitle>
      </Header> */}

      <SimulationSection>
        <Intersection
          phase={traffic.phase}
          drivers={traffic.drivers}
          waitingTimes={traffic.waitingTimes}
        />
      </SimulationSection>

      <TrafficControls
        isAuto={traffic.isAuto}
        isRunning={traffic.isRunning}
        secondsLeft={traffic.secondsLeft}
        cycle={traffic.cycle}
        next={traffic.next}
        toggleAuto={traffic.toggleAuto}
        toggleRunning={traffic.toggleRunning}
        reset={traffic.reset}
      />
    </TrafficLightStyles>
  );
}
