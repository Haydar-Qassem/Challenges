import { RoadSurface } from "./styles";

export default function Road({ direction, children }) {
  return <RoadSurface $direction={direction}>{children}</RoadSurface>;
}
