"use client";

import { useMutation } from "@apollo/client/react";
import { type FormEvent, useState } from "react";
import { ARTICLES, CREATE_ARTICLE } from "@/lib/graphql";
import styles from "./ArticleCreation.module.css";

type Props = {
  /** Email of the author, sent to the API. */
  email: string;
  /** Called when the form is cancelled or the article was created. */
  onDone: () => void;
};

export function ArticleCreation({ email, onDone }: Props) {
  const [createArticle, { loading, error }] = useMutation(CREATE_ARTICLE, {
    refetchQueries: [ARTICLES],
  });
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await createArticle({ variables: { title, content, author: { email } } });
      onDone();
    } catch {
      // The failure is displayed through the `error` state of the mutation.
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        Title
        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Content
        <textarea required value={content} onChange={(e) => setContent(e.target.value)} />
      </label>
      <div className={styles.actions}>
        <button type="button" onClick={onDone}>
          Cancel
        </button>
        <button type="submit" disabled={loading}>
          Validate
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">Error :( Please try again</p>}
    </form>
  );
}
