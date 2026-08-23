"use client"

import { useRouter } from 'next/navigation'
import { useState } from "react"
import { supabaseClient } from '@/lib/client'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"


export default function LogInPage() {
  const router = useRouter()
  const supabase = supabaseClient();
  const [loading, setLoading] = useState(false)

  const [info, setInfo] = useState({
    email: "",
    password: "",
  })

  const signUp = () => {
    router.push("/signup")
  }

  const logIn = async () => {
    setLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({
      email: info.email,
      password: info.password,
    })
    
    setLoading(false)

    if (error) {
      console.log('Error logging in:', error.message)
      return
    }

    if (data?.user) {
      router.push("/")
    }
  }

  const handleInfo = (event) => {
    setInfo({ ...info, [event.target.name]: event.target.value })
  }

  return (
    <div>
      <FieldSet>
        <FieldLegend>Log In</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel>E-mail</FieldLabel>
            <Input name="email" value={info.email} onChange={handleInfo} />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            {/* FIXED: name set to "password" and type set to "password" */}
            <Input type="password" name="password" value={info.password} onChange={handleInfo} />
          </Field>
          <button onClick={logIn} disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
          <div>
            Don't have an account? <button onClick={signUp}>sign up</button>
          </div>
        </FieldGroup>
      </FieldSet>
    </div>
  )
}