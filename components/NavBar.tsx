"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import styles from "./NavBar.module.css";

export function NavBar() {
  const { email, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.mainTitle}>
        <h1>
          Golb
          <span className={styles.subTitle}> - A blog story...</span>
        </h1>
      </Link>
      <div className={styles.account}>
        {email ? (
          <>
            <span>{email}</span>
            <button type="button" className={styles.logout} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link href="/login" className={styles.link}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
