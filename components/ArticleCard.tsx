import type { ArticleSummary } from "@/lib/graphql";
import styles from "./ArticleCard.module.css";

export function ArticleCard({ title, content, author }: Omit<ArticleSummary, "id">) {
  return (
    <section className={styles.card}>
      <header>
        <h3>{title}</h3>
      </header>
      <article>
        <p className={styles.preview}>{content}</p>
      </article>
      <hr />
      <footer>
        {author ? (
          <p>
            Article written by&nbsp;
            <a href={`mailto:${author.email}`}>{author.name}</a>
          </p>
        ) : null}
      </footer>
    </section>
  );
}
