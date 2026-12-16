import { CharacterRoot, Head, Torso } from "./styles";

function Character({ variant, controls }) {
  const style = {
    "--head-angle": `${controls.head}deg`,
    "--arm-angle": `${controls.arms}deg`,
    "--feet-angle": `${controls.feet}deg`,
  };

  return (
    <CharacterRoot className={`character character--${variant}`} style={style}>
      <Head />

      <Torso />

      <div className="arm arm--left">
        <div className="arm__line" />
      </div>

      <div className="arm arm--right">
        <div className="arm__line character__arm-animation" />
      </div>

      <div className="leg leg--left">
        <div className="leg__line" />
      </div>

      <div className="leg leg--right">
        <div className="leg__line" />
      </div>
    </CharacterRoot>
  );
}

export default Character;
