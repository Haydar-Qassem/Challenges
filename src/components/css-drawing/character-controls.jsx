import styled from "styled-components";

const ControlsWrapper = styled.section`
  width: 100%;
  max-width: 550px;
  padding: 24px;
  background: white;
  border-radius: 12px;
  color: #222;

  h2 {
    margin: 0 0 24px;
    font-size: 20px;
  }

  .control {
    margin-bottom: 22px;

    &:last-of-type {
      margin-bottom: 0;
    }
  }

  .control__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 14px;
  }

  .control__value {
    color: #777;
    font-variant-numeric: tabular-nums;
  }

  input {
    width: 100%;
    accent-color: #222;
    cursor: pointer;
  }

  .reset-button {
    margin-top: 22px;
    padding: 8px 16px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: white;
    cursor: pointer;

    &:hover {
      background: #f5f5f5;
    }
  }
`;

const sliders = [
  {
    key: "head",
    label: "Head Rotation",
    min: -30,
    max: 30,
  },
  {
    key: "arms",
    label: "Arms Rotation",
    min: -60,
    max: 60,
  },
  {
    key: "feet",
    label: "Feet Rotation",
    min: -45,
    max: 45,
  },
];

function CharacterControls({ controls, onChange, onReset }) {
  return (
    <ControlsWrapper>
      <h2>Movement Controls</h2>

      {sliders.map((slider) => (
        <div className="control" key={slider.key}>
          <div className="control__header">
            <label htmlFor={slider.key}>{slider.label}</label>

            <span className="control__value">{controls[slider.key]}°</span>
          </div>

          <input
            id={slider.key}
            type="range"
            min={slider.min}
            max={slider.max}
            value={controls[slider.key]}
            onChange={(event) =>
              onChange(slider.key, Number(event.target.value))
            }
          />
        </div>
      ))}

      <button className="reset-button" type="button" onClick={onReset}>
        Reset
      </button>
    </ControlsWrapper>
  );
}

export default CharacterControls;
