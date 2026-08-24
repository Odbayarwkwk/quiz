"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { supabaseClient } from "@/lib/client"
import { useRouter } from 'next/navigation'

export default function CreateQuiz() {

  const [questions, setQuestions] = useState([
    {
      question: "",
      point: 1,
      correctIndex: 0,
      options: ["", "", "", ""]
    }
  ])
  const supabase = supabaseClient()
  const [quizName, setQuizName] = useState("")
  const router = useRouter()

  const handleQuizname = (e) => {
    setQuizName(e.target.value)
  }

  const addQuestions = () => {
    setQuestions([...questions, {
      question: "",
      point: 1,
      correctIndex: 0,
      options: ["", "", "", ""]
    }])
  }

  const updateQuestion = (qIndex, field, value) => {
    const updatedQuestion = questions.map((question, index) => {
      return index === qIndex ? { ...question, [field]: value } : question
    })
    setQuestions(updatedQuestion)
  }

  const updateOptions = (qIndex, oIndex, value) => {
    const updatedOptions = questions.map((question, i) =>
      i === qIndex ? {
        ...question, options: question.options.map((option, o) =>
          o === oIndex ? value : option
        ),
      }
        : question
    )
    setQuestions(updatedOptions)
  }

  const CreateQuiz = async () => {

    const response = await supabase.from('quiz').insert({
      name: quizName
    }).select("*")
    const quizId = response.data[0].id

    for (let i = 0; i < questions.length; i++) {
      const response = await supabase.from('quizQuestions').insert({
        quizId: quizId,
        question: questions[i].question,
        point: questions[i].point
      }).select('*')

      const questionId = response.data[0].id

      for (let j = 0; j < questions[i].options.length; j++) {
        const response = await supabase.from("questionOptions").insert({
          questionId: questionId,
          option: questions[i].options[j],
          isCorrect: questions[i].correctIndex === j
        }).select('*')
        console.log(response)
      }
    }
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-[#0f172a] py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-8">
        
        {/* Header Section */}
        <div className="border-b border-slate-700 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Create Quiz
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Build a new quiz by adding questions, point values, and options.
          </p>
        </div>

        {/* Quiz Details Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md space-y-3">
          <label className="text-sm font-semibold text-slate-900">
            Quiz Name
          </label>
          <Input
            placeholder="e.g. Anime Trivia 2026"
            onChange={handleQuizname}
            className="h-11 rounded-xl bg-slate-50 border-slate-300 text-slate-900 focus-visible:ring-yellow-500"
          />
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {questions.map((q, qIndex) => (
            <div
              key={qIndex}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-600">
                  Question {qIndex + 1}
                </span>
                
                {/* Points Input */}
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-slate-600">
                    Points
                  </label>
                  <Input
                    type="number"
                    min="1"
                    className="h-8 w-20 rounded-lg text-center font-semibold bg-slate-50 border-slate-300 text-slate-900"
                    value={q.point}
                    onChange={(e) => updateQuestion(qIndex, 'point', e.target.value)}
                  />
                </div>
              </div>

              {/* Question Text */}
              <div>
                <Input
                  placeholder="What is..."
                  value={q.question}
                  onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                  className="h-11 rounded-xl font-medium bg-slate-50 border-slate-300 text-slate-900 focus-visible:ring-yellow-500"
                />
              </div>

              {/* Options Section */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Pick the correct answer
                </p>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => {
                    const isSelected = q.correctIndex === oIndex

                    return (
                      <div
                        key={oIndex}
                        className={`flex items-center gap-3 rounded-xl border p-2 pl-3 transition-all ${
                          isSelected
                            ? "border-yellow-400 bg-yellow-50 ring-1 ring-yellow-400/40"
                            : "border-slate-200 bg-slate-50 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          id={`q-${qIndex}-opt-${oIndex}`}
                          checked={isSelected}
                          onChange={() => updateQuestion(qIndex, 'correctIndex', oIndex)}
                          className="h-4 w-4 text-yellow-500 focus:ring-yellow-500 cursor-pointer accent-yellow-500"
                        />
                        <Input
                          placeholder={`Option ${oIndex + 1}`}
                          value={option}
                          onChange={(e) => updateOptions(qIndex, oIndex, e.target.value)}
                          className="border-none bg-transparent shadow-none focus-visible:ring-0 text-sm font-medium text-slate-900"
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
          <button
            type="button"
            onClick={addQuestions}
            className="w-full sm:w-1/2 rounded-xl border border-yellow-400 bg-white py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-yellow-50 active:scale-98"
          >
            + Add Question
          </button>
          
          <button
            type="button"
            onClick={CreateQuiz}
            className="w-full sm:w-1/2 rounded-xl bg-yellow-400 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-300 active:scale-98"
          >
            Create Quiz
          </button>
        </div>

      </div>
    </div>
  )
}