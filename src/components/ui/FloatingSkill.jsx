import { getIcon } from "../../utils/icons";

// One skill chip that orbits the hero image.
// The outer wrapper rotates with the orbit, the chip counter-rotates so it stays upright.
export default function FloatingSkill({ skill, angle }) {
  const Icon = getIcon(skill.icon);

  return (
    <div className="orbit-item" style={{ "--a": `${angle}deg` }}>
      <div className="orbit-center">
        <div className="orbit-chip">
          <Icon aria-hidden="true" />
          <span>{skill.name}</span>
        </div>
      </div>
    </div>
  );
}
