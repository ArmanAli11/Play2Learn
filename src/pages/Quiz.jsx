/**
 * Quiz page - MCQ questions with timer and instant feedback.
 */
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizByTopic } from '../data/quizData'
import topicsBySubject from '../data/topics'

function Quiz() {
  const { topicId } = useParams()
  const navigate = useNavigate()
  const questions = quizByTopic[topicId] || []
  const topic = Object.values(topicsBySubject)
    .flat()
    .find((t) => t.id === topicId)

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [answers, setAnswers] = useState([])

  useEffect(() => {
    if (questions.length === 0) {
      navigate('/subjects', { replace: true })
      return
    }
  }, [questions, navigate])

  useEffect(() => {
    if (timeLeft > 0 && !showFeedback) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showFeedback) {
      handleAnswer(-1) // Timeout
    }
  }, [timeLeft, showFeedback])

  function handleAnswer(answerIndex) {
    if (showFeedback) return
    const question = questions[currentQuestion]
    const isCorrect = answerIndex === question.correct
    const answerData = {
      questionId: question.id,
      selected: answerIndex,
      correct: question.correct,
      isCorrect,
      timeSpent: 30 - timeLeft,
    }
    setAnswers([...answers, answerData])
    setSelectedAnswer(answerIndex)
    setShowFeedback(true)
    if (isCorrect) {
      setScore(score + 1)
    }
  }

  function handleNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
      setTimeLeft(30)
    } else {
      finishQuiz()
    }
  }

  function finishQuiz() {
    const totalPoints = Math.round((score / questions.length) * 100)
    navigate(`/result/${topicId}`, {
      state: {
        score,
        totalQuestions: questions.length,
        answers,
        points: totalPoints,
      },
    })
  }

  if (questions.length === 0) {
    return null
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="quiz-page">
      <div className="container">
        <div className="quiz-header">
          <div className="quiz-topic">
            {topic?.name || 'Quiz'}
          </div>
          <div className="quiz-progress">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        <div className="quiz-progress-bar">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="quiz-timer">
          <span className="quiz-timer-icon">⏱️</span>
          <span className="quiz-timer-text">{timeLeft}s</span>
        </div>

        <div className="quiz-question-card card">
          <h2 className="quiz-question">{question.question}</h2>
          <div className="quiz-options">
            {question.options.map((option, index) => {
              let optionClass = 'quiz-option'
              if (showFeedback) {
                if (index === question.correct) {
                  optionClass += ' quiz-option-correct'
                } else if (index === selectedAnswer && index !== question.correct) {
                  optionClass += ' quiz-option-wrong'
                }
              }
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showFeedback}
                  className={optionClass}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {showFeedback && (
            <div className="quiz-feedback">
              <div className={`quiz-feedback-message ${selectedAnswer === question.correct ? 'quiz-feedback-correct' : 'quiz-feedback-wrong'}`}>
                {selectedAnswer === question.correct ? (
                  <>
                    <span className="quiz-feedback-icon">✓</span>
                    <span>Correct! Well done!</span>
                  </>
                ) : (
                  <>
                    <span className="quiz-feedback-icon">✗</span>
                    <span>Incorrect. The correct answer is: {question.options[question.correct]}</span>
                  </>
                )}
              </div>
              <p className="quiz-explanation">{question.explanation}</p>
              <button onClick={handleNext} className="btn btn-primary quiz-next">
                {currentQuestion < questions.length - 1 ? 'Next Question →' : 'See Results →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Quiz
