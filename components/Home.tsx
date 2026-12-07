"use client";

import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { ARTICLES } from "@/lib/graphql";
import { ArticleCard } from "./ArticleCard";
import { ArticleCreation } from "./ArticleCreation";
import styles from "./Home.module.css";

export function Home() {
  const { email } = useAuth();
  const [creating, setCreating] = useState(false);

  const { loading, error, data } = useQuery(ARTICLES, {
    variables: { take: 8, orderBy: { createdAt: "desc" } },
    // The API is only reachable from the browser: skip the server render.
    ssr: false,
  });

  let articles: React.ReactNode = null;
  if (loading) {
    articles = <div>Loading...</div>;
  } else if (error) {
    articles = <div role="alert">Error</div>;
  } else if (data) {
    articles = data.articles.articles.map((article) => (
      <ArticleCard
        key={article.id}
        title={article.title}
        content={article.content}
        author={article.author}
      />
    ));
  }

  return (
    <main>
      <div className={styles.toolbar}>
        {email ? (
          <button type="button" onClick={() => setCreating(true)} disabled={creating}>
            Write new article
          </button>
        ) : (
          <p>Login to write a new article.</p>
        )}
        {creating && email ? (
          <ArticleCreation email={email} onDone={() => setCreating(false)} />
        ) : null}
      </div>
      <h2 className={styles.toolbar}>Recent articles</h2>
      <div className={styles.articles}>{articles}</div>
    </main>
  );
}
