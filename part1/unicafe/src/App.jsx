import { useState } from 'react'

const Heading = ({title}) => {
  console.log('title', title)
  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}

const Button = ({onClick, text}) => {
  console.log('Button', onClick, text)
  return (
      <button onClick={onClick}>{text}</button>
  )
}

const Statistics = ({ good, bad, neutral }) => {
  console.log('Statistics:', good, bad, neutral)
  const all = good + bad + neutral
  if (all === 0) return <p>No feedback given</p>

  const average = (good - bad) / all
  const positive = good * 100 / all

  return (
    <table>
      <tbody>
        <StatisticLine text='good' value={good} />
        <StatisticLine text='neutral' value={neutral} />
        <StatisticLine text='bad' value={bad} />
        <StatisticLine text='all' value={all} />
        <StatisticLine text='average' value={average} />
        <StatisticLine text='positive' value={`${positive}%`} />
      </tbody>
    </table>
  )
}

const StatisticLine = ({text, value}) => {
  console.log('StatisticsLine:', text, value)

  return (
    <tr>
      <td>{text}:</td>
      <td>{value}</td>
    </tr>
  )
}

function App() {
  
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div> 
      <Heading title='Give Feedback' />
      <div>
        <Button onClick={() => setGood(good + 1)} text={'Good'} />
        <Button onClick={() => setNeutral(neutral + 1)} text={'Neutral'} />
        <Button onClick={() => setBad(bad + 1)} text={'Bad'} />
      </div>
      <Heading title='Statistics' />
      <div>
        <Statistics good={good} bad={bad} neutral={neutral} />
      </div>
    </div>
  )
}

export default App
