import { formatTime } from "../../helpers/time";
import { Display } from "./styles";

export default function TimerDisplay({ remaining }) {
  return <Display>{formatTime(remaining)}</Display>;
}
