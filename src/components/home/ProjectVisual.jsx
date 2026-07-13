function hashString(str = '') {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

function ProjectVisual({ project }) {
  const seed = hashString(project.slug || project.title)
  const ringCount = 3 + (seed % 3)
  const baseRotation = seed % 360
  const dotAngle = ((seed % 360) * Math.PI) / 180
  const dotRadius = 26 + (seed % 3) * 4
  const dotX = 50 + Math.cos(dotAngle) * dotRadius
  const dotY = 50 + Math.sin(dotAngle) * dotRadius

  const rings = Array.from({ length: ringCount }).map((_, i) => (
    <circle
      key={i}
      cx="50"
      cy="50"
      r={14 + i * 9}
      fill="none"
      stroke="currentColor"
      strokeOpacity={0.1 + i * 0.03}
      strokeWidth="0.5"
    />
  ))

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full text-fg"
      style={{ transform: `rotate(${baseRotation}deg)` }}
    >
      {rings}
      <line x1="50" y1="6" x2="50" y2="94" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.4" />
      <line x1="6" y1="50" x2="94" y2="50" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.4" />

      <g className="work-sweep">
        <line x1="50" y1="50" x2="50" y2="4" stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="0.6" />
      </g>

      <circle cx={dotX} cy={dotY} r="2.2" className="fill-accent" />
    </svg>
  )
}

export default ProjectVisual