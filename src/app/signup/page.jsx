"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseClient } from "@/lib/client";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  const router = useRouter();
  const supabase = supabaseClient();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [info, setInfo] = useState({
    email: "",
    password: "",
    username: "",
  });

  const Login = () => {
    router.push("/logIn");
  };

  const SignIn = async () => {
    setLoading(true);
    setErrorMessage("");

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: info.email,
      password: info.password,
      options: {
        data: {
          display_name: info.username,
        },
      },
    });

    setLoading(false);

    if (authError) {
      console.error("Auth Signup Error:", authError.message);
      setErrorMessage(authError.message);
      return;
    }

    if (authData?.user) {
      router.push("/login");
    }
  };

  const handleInfo = (event) => {
    setInfo({
      ...info,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <div>
      <FieldSet>
        <FieldLegend>Sign Up</FieldLegend>
        <FieldGroup>
          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}
          <Field>
            <FieldLabel>Username</FieldLabel>
            <Input
              name="username"
              value={info.username}
              onChange={handleInfo}
            />
          </Field>
          <Field>
            <FieldLabel>E-mail</FieldLabel>
            <Input
              name="email"
              value={info.email}
              onChange={handleInfo}
            />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <Input
              name="password"
              type="password"
              value={info.password}
              onChange={handleInfo}
            />
          </Field>
          <button onClick={SignIn} disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
          <div>
            Already have an account? <button onClick={Login}>Log in</button>
          </div>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}