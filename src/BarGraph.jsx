import './BarGraph.css'

const MAX_HEIGHT = 200 // px

export default function BarGraph({
  data = [],
  color = '#4f46e5',
  animationDuration = 800,
}) {
  if (!Array.isArray(data) || data.length === 0) {
    return <div className="bargraph__empty">Keine Daten vorhanden</div>
  }

  const max = Math.max(...data.map((d) => d.value))

  return (
    <div className="bargraph" role="img" aria-label="Bar graph">
      {data.map(({ label, value }, i) => {
        const height = max === 0 ? 0 : Math.round((value / max) * MAX_HEIGHT)
        return (
          <div key={i} className="bargraph__bar-wrapper">
            <span className="bargraph__value">{value}</span>
            <div
              className="bargraph__bar"
              style={{
                '--bar-height': `${height}px`,
                '--bar-duration': `${animationDuration}ms`,
                backgroundColor: color,
                animationDelay: `${i * 80}ms`,
              }}
              aria-label={`${label}: ${value}`}
            />
            <span className="bargraph__label">{label}</span>
          </div>
        )
      })}
    </div>
  )
}
