import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Home } from "@/components/Home";
import { ARTICLES } from "@/lib/graphql";
import { renderWithProviders } from "./utils";

const variables = { take: 8, orderBy: { createdAt: "desc" } } as const;

const articlesMock = {
  request: { query: ARTICLES, variables },
  result: {
    data: {
      articles: {
        count: 2,
        articles: [
          {
            __typename: "Article",
            id: "1",
            title: "Hello GraphQL",
            content: "first post",
            author: { __typename: "User", id: "1", name: "Alice", email: "alice@x.io" },
          },
          {
            __typename: "Article",
            id: "2",
            title: "Orphan",
            content: null,
            author: null,
          },
        ],
      },
    },
  },
};

describe("Home", () => {
  it("lists the recent articles with their author", async () => {
    renderWithProviders(<Home />, { mocks: [articlesMock] });

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Hello GraphQL" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Alice" })).toHaveAttribute(
      "href",
      "mailto:alice@x.io",
    );
    // An article without author or content still renders.
    expect(screen.getByRole("heading", { name: "Orphan" })).toBeInTheDocument();
  });

  it("shows an error when the API fails", async () => {
    renderWithProviders(<Home />, {
      mocks: [{ request: { query: ARTICLES, variables }, error: new Error("boom") }],
    });

    expect(await screen.findByRole("alert")).toHaveTextContent("Error");
  });

  it("asks anonymous visitors to log in before writing", async () => {
    renderWithProviders(<Home />, { mocks: [articlesMock] });

    expect(screen.getByText("Login to write a new article.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Write new article" })).not.toBeInTheDocument();
    await screen.findByRole("heading", { name: "Hello GraphQL" });
  });

  it("opens the creation form for a logged-in user and closes it on cancel", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Home />, { mocks: [articlesMock], email: "alice@x.io" });

    await user.click(screen.getByRole("button", { name: "Write new article" }));
    expect(screen.getByLabelText("Title")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByLabelText("Title")).not.toBeInTheDocument();
    await screen.findByRole("heading", { name: "Hello GraphQL" });
  });
});
