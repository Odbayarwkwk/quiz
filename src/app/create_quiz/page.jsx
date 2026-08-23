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
        return index === qIndex ? {...question, [field]: value} : question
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
console.log(questions)

const CreateQuiz = async () => {

    const response = await supabase.from('quiz').insert({
        name: quizName
    }).select("*")
    const quizId = response.data[0].id

    for(let i = 0; i < questions.length; i++) {
        const response = await supabase.from('quizQuestions').insert({
            quizId: quizId,
            question: questions[i].question,
            point: questions[i].point
        }).select('*')
        
        const questionId = response.data[0].id

        for(let j = 0; j < questions[i].options.length; j++) {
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
          <div className="mx-auto max-w-2xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Create quiz</h1>

      <div className="space-y-2">
        <label className="text-sm font-medium">Quiz name</label>
        <Input
          placeholder="My first quiz"
          onChange={handleQuizname}
        />

      </div>

      {questions.map((q, qIndex) => (
        <div key={qIndex} className="space-y-4 rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium">Question {qIndex + 1}</h2>
            {/* {questions.length > 1 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeQuestion(qIndex)}
              >
                Remove
              </Button>
            )} */}
          </div>

          <Input
            placeholder="What is..."
            value={q.question}
            onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
          />

          <div className="flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Points</label>
            <Input
              type="number"
              min="1"
              className="w-24"
              value={q.point}
              onChange={(e) => updateQuestion(qIndex, 'point', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Pick the correct answer
            </p>
            {q.options.map((option, oIndex) => (
              <div key={oIndex} className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={q.correctIndex === oIndex}
                  onChange={() => updateQuestion(qIndex, 'correctIndex', oIndex)}
                />
                <Input
                  placeholder={`Option ${oIndex + 1}`}
                  value={option}
                  onChange={(e) => updateOptions(qIndex, oIndex, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-2 flex-col">
        <button variant="outline" onClick={addQuestions}>
          Add question
        </button>
        <button onClick={CreateQuiz}>
        create quiz
        </button>
      </div>

    </div>
    )
}