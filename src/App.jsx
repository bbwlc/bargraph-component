import BarGraph from './BarGraph'

const sampleData = [
  { label: 'Jan', value: 30 },
  { label: 'Feb', value: 55 },
  { label: 'Mär', value: 42 },
  { label: 'Apr', value: 70 },
  { label: 'Mai', value: 38 },
  { label: 'Jun', value: 90 },
]

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>BarGraph Component — Dev Preview</h1>
      <BarGraph data={sampleData} color="#4f46e5" animationDuration={800} />
    </div>
  )
}

export default App
