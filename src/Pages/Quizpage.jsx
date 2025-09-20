import React, { useState,useMemo } from "react";
import rawQuestions from "../data/Question"; 
import  "./Quizpage.css"
const App = () => {
  const[showQuiz,setShowQuiz]=useState(false);
  
  const questions =useMemo(()=>{ 
  return rawQuestions.map((q) => {
    const allAnswers = [
      ...q.incorrect_answers.map((ans) => ({
        answerText: ans,
        isCorrect: false,
      })),
      {
        answerText: q.correct_answer,
        isCorrect: true,
      },
    ];

    const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);

    return {
      questionText: q.question,
      answerOptions: shuffledAnswers,
    };
  });
  },[])
const [currentQuestion, setCurrentQuestion] = useState(0);

  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);
const[selectedAnswer,setSelectedAnswer]=useState(null);
  
  const handleAnswerClick = (isCorrect,index) => {
    setSelectedAnswer(index);
    if (isCorrect) {
      setScore(score + 1);
    }
    
  };
    const nextQuestion = () => {
    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
      setSelectedAnswer(null);
    } else {
      setShowScore(true);
    }
  };

  const prevQuestion = () => {
    const prev = currentQuestion - 1;
    if (prev >= 0) {
      setCurrentQuestion(prev);
      setSelectedAnswer(null);
}
};
return (

  <div className="container">
    {!showQuiz ? (
        
        <div className="welcome-screen">
          <h1>WELCOME TO QUIZ APP🤝</h1>
          <button className="start-btn" onClick={() => setShowQuiz(true)}>
            Start
          </button>
        </div>
):(
    <>
      {showScore ? (
        <div className="score">
          🎉 You scored {score} out of {questions.length}
        </div>
      ) : (
        <div className="quizSection">
          <div className="quiz">
            <div className="scount">
              <span>Question {currentQuestion + 1}</span>/{questions.length}
            </div>
            <div className="text">
              {questions[currentQuestion].questionText}
            </div>
          </div>
          <div className="result">
           {questions[currentQuestion].answerOptions.map((answer, index) => {
  let btnClass = "ans";

  if (selectedAnswer !== null) {
    if (index === selectedAnswer && answer.isCorrect) {
      btnClass = "ans correct"; 
    } else if (index === selectedAnswer && !answer.isCorrect) {
      btnClass = "ans wrong"; 
    }
  }

  return (
    <button
      key={index}
      className={btnClass}
      onClick={() => handleAnswerClick(answer.isCorrect, index)}
      disabled={selectedAnswer !== null} 
    >
      {answer.answerText}
    </button>
);
})}
          </div>
          <div className="navigation-buttons">
            <button className="pre" onClick={prevQuestion} disabled={currentQuestion === 0}>
              Previous
            </button>
            <button className="nxt" onClick={nextQuestion}>
              {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            </button>
            </div>
        </div>
      )}
      </>
)}
    </div>
  )};
export default App;
