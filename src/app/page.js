"use client"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { supabaseClient } from "@/lib/client"

export default function Page() {
  const router = useRouter()
  const [quizzes, setQuizzes] = useState([])
  const supabase = supabaseClient()
  const [email, setEmail] = useState("")

  const createQuiz = () => {
    router.push("/create_quiz")
  }

  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      setEmail(user.email)
    }
  }

  useEffect(() => {
    const getData = async () => {
      const response = await supabase.from('quiz').select(
        'name, id, quizQuestions (question, quizId, point, questionOptions (questionId, option, isCorrect))')
      console.log(response)
      setQuizzes(response.data)
    }
    getData()
    getUser()
  }, [])

  const goToQuiz = (quizId) => {
    router.push(`/quiz/${quizId}`)
  }

  return (
    <div className="min-h-screen bg-[#0f172a] py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome!
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-0.5">
              {email ? email : "Guest User"}
            </p>
          </div>

          <button
            onClick={createQuiz}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-300 active:scale-98"
          >
            <span className="text-base font-normal">+</span> Create Quiz
          </button>
        </div>

        {/* Quiz List Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-semibold text-white">
              Available Quizzes
            </h2>
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {quizzes ? quizzes.length : 0} {quizzes?.length === 1 ? 'Quiz' : 'Quizzes'}
            </span>
          </div>

          {quizzes && quizzes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quizzes.map((quiz, i) => {
                const questionCount = quiz.quizQuestions?.length || 0;
                
                return (
                  <div
                    key={i}
                    onClick={() => goToQuiz(quiz.id)}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-md transition-all duration-200 hover:border-yellow-400 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-slate-900 group-hover:text-yellow-600 transition-colors">
                          {quiz.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {questionCount} {questionCount === 1 ? 'question' : 'questions'}
                        </p>
                      </div>

                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-50 text-yellow-600 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-colors">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-md">
              <p className="text-sm font-medium text-slate-500">
                No quizzes available yet. Create one to get started!
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}