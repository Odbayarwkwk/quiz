"use client"
import { useParams } from "next/navigation"
import { supabaseClient } from "@/lib/client"
import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"

export default function QuizPage() {
const params = useParams()
const supabase = supabaseClient()

const [questions, setQuestions] = useState([])
const [answers, setAnswers] = useState('')
const [isSubmitted, setIsSubmitted] = useState(false)

useEffect(() => {
    if (params.quizId) {
        const getQuiz = async() => {
            const response = await supabase.from("quizQuestions").select("*, questionOptions(*)").eq("quizId", params.quizId)
            console.log(response)
            setQuestions(response.data)
        }
        getQuiz()
    }
}, [params.quizId])

const handleAnswer = (questionId, optionId) => {
    setAnswers({...answers, [questionId]: optionId})
}
console.log(answers)

let score = 0
let total = 0


    for(let i = 0; i < questions.length; i++ ){
        total = total + questions[i].point
        const questionId = questions[i].id
        const chosenOptionId = answers[questionId]
        const correctOption = questions[i].questionOptions.find(
            (option) => option.isCorrect
        )
        if(chosenOptionId === correctOption.id) {
            score = score + questions[i].point
        }
    }
    console.log(score, total)
    
const submit = async() => {
  setIsSubmitted(true)
  const response = await supabase.from("attempts").insert({
    quizId: params.quizId,
    totalPoint: total,
    score
  }).select("*")
  const attemptId = response.data[0].id

  for(let i = 0; i < questions.length; i++) {
    const correctOption = questions[i].questionOptions.find(
      (option) => option.isCorrect,
    )
  
   const res = await supabase.from("attemptAnswers").insert({
      attemptId: attemptId,
      answerId: answers[questions[i].id],
      questionId: questions[i].id,
      wasCorrect: correctOption.id === answers[questions[i].id],
    })
  }

}

    return (
        <div className="min-h-screen bg-[#0f172a] py-10 px-4 sm:px-6">
          <div className="mx-auto max-w-2xl space-y-6">

            <div className="space-y-2">

            </div>

            {questions.map((q, qIndex) => (
              <div key={qIndex} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-yellow-600">Question {qIndex + 1}</h2>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                    <span>Points</span>
                    <span className="text-slate-900">{q.point}</span>
                  </div>
                </div>

                <div className="text-lg font-medium text-slate-900"> {q.question}</div>

                <div className="space-y-3 pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Pick the correct answer
                  </p>
                  <div className="space-y-2">
                    {q.questionOptions.map((option, oIndex) => {
                      const isChecked = answers[q.id] === option.id

                      return (
                        <label 
                          key={oIndex} 
                          className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-all ${
                            isChecked 
                              ? "border-yellow-400 bg-yellow-50 ring-1 ring-yellow-400/40" 
                              : "border-slate-200 bg-slate-50 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`correct-${qIndex}`}
                            checked={isChecked}
                            onChange={() => handleAnswer(q.id, option.id)}
                            className="h-4 w-4 text-yellow-500 focus:ring-yellow-500 cursor-pointer accent-yellow-500"
                          />
                          <p className="text-sm font-medium text-slate-900">{option.option}</p>
                        </label>
                      )
                    })}
                  </div>
                </div>
              </div>
            ))}

            <button 
              onClick={submit}
              className="w-full rounded-xl bg-yellow-400 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-300 active:scale-98"
            >
              Check your score
            </button>
            {isSubmitted && <div></div>}
          </div>
        </div>
    )
}