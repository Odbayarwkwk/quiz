"use client"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react";
import { supabaseClient } from "@/lib/client";

export default function Page() {
  const router = useRouter();
  const [quizzes, setQuizzes] = useState([])
  const supabase = supabaseClient()

  const createQuiz = () => {
    router.push("/create_quiz")
  }

   useEffect(() => {
    const getData = async () => {
      const response = await supabase.from('quiz').select(
        'name, id, quizQuestions (question, quizId, point, questionOptions (questionId, option, isCorrect))')
      console.log(response)
      setQuizzes(response.data)
    }
    getData()
  }, [])

  return (
    <div>
      <button onClick={createQuiz}>Create Quiz</button>
    </div>
  )
}