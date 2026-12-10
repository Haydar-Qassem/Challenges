import TrafficLight from "./TrafficLight";
import DriverMood from "./DriverMood";
import Road from "./Road";
import {
  IntersectionWrapper,
  IntersectionCenter,
  DirectionUnit,
} from "./styles";

import { getSignalState } from "../../hooks/useTrafficController";

const directions = ["north", "south", "east", "west"];

export default function Intersection({ phase, drivers, waitingTimes }) {
  return (
    <IntersectionWrapper>
      {directions.map((direction) => {
        const state = getSignalState(phase, direction);

        return (
          <Road key={direction} direction={direction}>
            <DirectionUnit $direction={direction}>
              <DriverMood
                count={drivers[direction]}
                state={state}
                waitingTime={waitingTimes[direction]}
              />

              <TrafficLight direction={direction} state={state} />
            </DirectionUnit>
          </Road>
        );
      })}
      <IntersectionCenter aria-hidden="true" />
    </IntersectionWrapper>
  );
}
