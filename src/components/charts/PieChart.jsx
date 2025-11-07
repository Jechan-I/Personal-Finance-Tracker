import React from 'react'
import './Chart.css'

// Helper to get coordinates for a pie slice
const getPieSliceCoords = (percentage, radius) => {
  const x = radius + radius * Math.cos(2 * Math.PI * percentage)
  const y = radius + radius * Math.sin(2 * Math.PI * percentage)
  return [x, y]
}

// Generate random bright colors (for demo)
const COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8',
  '#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#A133FF'
];

const PieChart = ({ data, radius = 100 }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">No data to display</p>
  }

  const total = data.reduce((acc, d) => acc + d.value, 0)
  if (total === 0) {
     return <p className="chart-empty">No expenses to display</p>
  }

  const chartSize = radius * 2 + 40 // Add padding
  const center = chartSize / 2

  let cumulativePercentage = 0

  const slices = data
    .filter(d => d.value > 0)
    .map((item, index) => {
    const percentage = item.value / total
    const [startX, startY] = getPieSliceCoords(cumulativePercentage, radius)
    cumulativePercentage += percentage
    const [endX, endY] = getPieSliceCoords(cumulativePercentage, radius)

    // A large arc flag is 1 if the arc is > 180 degrees, 0 otherwise
    const largeArcFlag = percentage > 0.5 ? 1 : 0

    const pathData = [
      `M ${center},${center}`, // Move to center
      `L ${startX},${startY}`, // Line to start of arc
      `A ${radius},${radius} 0 ${largeArcFlag} 1 ${endX},${endY}`, // Arc
      'Z', // Close path
    ].join(' ')

    return {
      path: pathData,
      color: COLORS[index % COLORS.length],
      name: item.name,
      value: item.value,
      percentage: (percentage * 100).toFixed(1)
    }
  })

  return (
    <div className="pie-chart-container">
      <svg
        viewBox={`0 0 ${chartSize} ${chartSize}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Pie chart of expense categories"
        role="graphics-document"
      >
        <g transform={`translate(0, 0) rotate(-90 ${center} ${center})`}>
          {slices.map((slice) => (
            <path
              key={slice.name}
              d={slice.path}
              fill={slice.color}
              role="presentation"
            >
              <title>{`${slice.name}: ${slice.percentage}%`}</title>
            </path>
          ))}
        </g>
      </svg>
      <ul className="chart-legend pie-legend">
        {slices.map((slice) => (
          <li key={slice.name}>
            <span
              className="legend-color-box"
              style={{ backgroundColor: slice.color }}
            ></span>
            <span className="legend-label">{slice.name} ({slice.percentage}%)</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PieChart