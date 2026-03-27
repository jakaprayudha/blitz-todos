"use client"

import { AuthenticationError, PromiseReturnType } from "blitz"
import Link from "next/link"
import { LabeledTextField } from "src/app/components/LabeledTextField"
import { Form, FORM_ERROR } from "src/app/components/Form"
import login from "../mutations/login"
import { Login } from "../validations"
import { useMutation } from "@blitzjs/rpc"
import { useSearchParams, useRouter } from "next/navigation"
import type { Route } from "next"

type LoginFormProps = {
  onSuccess?: (user: PromiseReturnType<typeof login>) => void
}

export const LoginForm = (props: LoginFormProps) => {
  const [loginMutation] = useMutation(login)
  const router = useRouter()
  const next = useSearchParams()?.get("next")

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1 className="auth-title">🔐 Login to your account</h1>

        <Form
          schema={Login}
          initialValues={{ email: "", password: "" }}
          onSubmit={async (values) => {
            try {
              await loginMutation(values)
              router.refresh()

              if (next) {
                router.push(next as Route)
              } else {
                router.push("/")
              }
            } catch (error: any) {
              if (error instanceof AuthenticationError) {
                return { [FORM_ERROR]: "Email / password salah" }
              } else {
                return {
                  [FORM_ERROR]:
                    "Terjadi error, coba lagi ya 🙏 - " + error.toString(),
                }
              }
            }
          }}
        >
          <div className="auth-group">
            <LabeledTextField name="email" label="Email" placeholder="you@email.com" />
          </div>

          <div className="auth-group">
            <LabeledTextField name="password" label="Password" type="password" />
          </div>

          <div style={{ textAlign: "right", marginBottom: "12px" }}>
            <Link href="/forgot-password" className="auth-link">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>
        </Form>

        <div className="auth-footer">
          Belum punya akun?{" "}
          <Link href="/signup" className="auth-link">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  )
}