"use client";

import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { useAuth } from "@/lib/auth";
import { LOGIN } from "@/lib/graphql";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const [login, { loading, error }] = useMutation(LOGIN);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const { data } = await login({ variables: { email, password } });
      if (data?.login) {
        auth.login(data.login.user.email);
        router.push("/");
      }
    } catch {
      // The failure is displayed through the `error` state of the mutation.
    }
  };

  return (
    <main className={styles.container}>
      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.field}>
          <label>
            Email
            <input
              className={styles.input}
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>
        <div className={styles.field}>
          <label>
            Password
            <input
              className={styles.input}
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>
        <button className={styles.button} type="submit" disabled={loading}>
          Login
        </button>
        {loading && <p>Loading...</p>}
        {error && <p role="alert">Error :( Please try again</p>}
      </form>
    </main>
  );
}
