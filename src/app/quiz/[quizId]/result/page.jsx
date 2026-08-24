"use client"
import { useSearchParams, useRouter, useParams } from "next/navigation"

export default function ResultPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const params = useParams()

  const score = Number(searchParams.get("score")) || 0
  const total = Number(searchParams.get("total")) || 0
  const percentage = Math.round((score / total) * 100) || 0

  const goHome = () => {
    router.push("/")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50/50 p-4 dark:bg-slate-950">
      <div className="w-full max-w-md text-center">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          
          {/* Trophy Icon Badge */}
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Quiz Results
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Here is your final score summary
          </p>

          {/* Score Card */}
          <div className="my-6 rounded-xl bg-slate-50/80 p-6 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {score} <span className="text-2xl font-medium text-slate-400">/ {total}</span>
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              You scored {percentage}%
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => router.push(`/quiz/${params.quizId}`)}
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 active:scale-98 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Retake Quiz
            </button>
            
            <button
              onClick={goHome}
              className="w-full rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-98 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Return to Home
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}