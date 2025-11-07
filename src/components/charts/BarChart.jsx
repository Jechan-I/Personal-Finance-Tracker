import React from 'react'
import { formatCurrency } from '../../utils/formatters'
import './Chart.css'

const BAR_COLORS = ['var(--color-success)', 'var(--color-danger)', 'var(--color-info)', 'var(--color-warning)'];

const BarChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="chart-empty">No data to display</p>
  }

  const width = 500
  const height = 300
  const padding = { top: 20, right: 20, bottom: 50, left: 80 }
  
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const maxValue = Math.max(...data.map((d) => d.value), 0)
  if (maxValue === 0) {
     return <p className="chart-empty">No data to display</p>
  }

  const barWidth = chartWidth / data.length
  const barPadding = 10

  // Y-axis ticks (e.g., 0, 25%, 50%, 75%, 100% of max)
  const yTicks = [
    0,
    maxValue * 0.25,
    maxValue * 0.5,
    maxValue * 0.75,
    maxValue,
  ]

  return (
    <div className="bar-chart-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Bar chart"
        role="graphics-document"
      >
        {/* Y-axis */}
        <g
          className="chart-axis y-axis"
          transform={`translate(${padding.left}, ${padding.top})`}
        >
          {yTicks.map((tickValue) => {
            const yPos = chartHeight - (tickValue / maxValue) * chartHeight
            return (
              <g key={tickValue} transform={`translate(0, ${yPos})`}>
                <line x2={chartWidth} className="chart-grid-line" />
                <text x={-10} y={5} textAnchor="end">
                  {formatCurrency(tickValue, 'USD', 'en-US').split('.')[0]}
                </text>
              </g>
            )
          })}
        </g>

        {/* X-axis */}
        <g
          className="chart-axis x-axis"
          transform={`translate(${padding.left}, ${height - padding.bottom})`}
        >
          {data.map((d, i) => {
            const xPos = i * barWidth + barWidth / 2
            return (
              <text key={d.name} x={xPos} y={20} textAnchor="middle">
                {d.name}
              </text>
            )
          })}
        </g>

        {/* Bars */}
        <g transform={`translate(${padding.left}, ${padding.top})`}>
          {data.map((d, i) => {
            const barHeight = (d.value / maxValue) * chartHeight
            const x = i * barWidth + barPadding / 2
            const y = chartHeight - barHeight
            const w = barWidth - barPadding
            const color = BAR_COLORS[i % BAR_COLORS.length];

            return (
              <g key={d.name}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={barHeight}
                  fill={color}
                  className="bar"
                >
                  <title>{`${d.name}: ${formatCurrency(d.value)}`}</title>
                </rect>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export default BarChart