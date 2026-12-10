import { useNavigate } from "react-router-dom";
import { nodes } from "../../data/mapData";
import "./ChallengeNodes.css";
import PathConstants from "../../routes/pathConstants";

function ChallengeNode({ node }) {
  const navigate = useNavigate();

  const isLocked = node.status === "locked";

  function handleClick() {
    if (isLocked) return;

    navigate(`${PathConstants.CHALLENGES[node.title]}`);
  }

  return (
    <button
      className={`challenge-node ${isLocked ? "locked" : "available"}`}
      // i should adjust those to make it responsive
      style={{
        left: `${(node.x / 1400) * 100}%`,
        top: `${(node.y / 620) * 100}%`,
      }}
      onClick={handleClick}
      disabled={isLocked}
      title={node.title}
    >
      <span className="node-icon">{isLocked ? "?" : "✦"}</span>

      <span className="node-label">{isLocked ? "?" : `${node.nodeTitle}`}</span>
    </button>
  );
}

export default function ChallengeNodes() {
  return (
    <div className="challenge-nodes">
      {nodes.map((node) => (
        <ChallengeNode key={node.id} node={node} />
      ))}
    </div>
  );
}
