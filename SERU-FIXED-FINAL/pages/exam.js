
import { useState } from 'react'
import { QUESTIONS } from './questions'

export default function Exam() {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const handleAnswer = (i) => {
    if (i === QUESTIONS[index].correctIndex) {
      setScore(score + 1)
    }

    if (index + 1 < QUESTIONS.length) {
      setIndex(index + 1)
    } else {
      setFinished(true)
    }
  }

  if (finished) {
    const percentage = Math.round((score / QUESTIONS.length) * 100)
    const passed = percentage >= 70

    return (
      <div style={{fontFamily:'Arial',padding:40,textAlign:'center'}}>
        <h1>Exam Finished</h1>
        <h2>Your Score: {score} / {QUESTIONS.length}</h2>
        <h2>Percentage: {percentage}%</h2>
        <h1 style={{color: passed ? 'green' : 'red'}}>
          {passed ? "PASS" : "FAIL"}
        </h1>
      </div>
    )
  }

  const q = QUESTIONS[index]

  return (
    <div style={{fontFamily:'Arial',padding:40}}>
      <h3>Question {index + 1} of {QUESTIONS.length}</h3>
      <h2>{q.question}</h2>
      {q.options.map((opt, i) => (
        <button key={i}
          onClick={() => handleAnswer(i)}
          style={{display:'block',margin:'10px 0',padding:'10px',width:'100%'}}>
          {opt}
        </button>
      ))}
    </div>
  )
}
