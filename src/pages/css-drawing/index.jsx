import { useState } from "react";

import Character from "../../components/css-drawing/character";
import CharacterControls from "../../components/css-drawing/character-controls";

import { PageWrapper, Header, Stage, Characters } from "./styles";

const initialControls = {
  head: 0,
  arms: 0,
  feet: 0,
};

function CssDrawing() {
  const [controls, setControls] = useState(initialControls);

  const handleChange = (key, value) => {
    setControls((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setControls(initialControls);
  };

  return (
    <PageWrapper>
      <Stage>
        <Characters>
          <Character variant="left" controls={controls} />

          <Character variant="right" controls={controls} />
        </Characters>
      </Stage>

      <CharacterControls
        controls={controls}
        onChange={handleChange}
        onReset={handleReset}
      />
    </PageWrapper>
  );
}

export default CssDrawing;
