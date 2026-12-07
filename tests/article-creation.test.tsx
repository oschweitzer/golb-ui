import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ArticleCreation } from "@/components/ArticleCreation";
import { CREATE_ARTICLE } from "@/lib/graphql";
import { renderWithProviders } from "./utils";

const variables = { title: "My title", content: "My content", author: { email: "alice@x.io" } };

describe("ArticleCreation", () => {
  it("posts the article as the given author, then closes", async () => {
    const user = userEvent.setup();
    const onDone = vi.fn();
    const created = vi.fn(() => ({
      data: {
        postArticle: {
          __typename: "Article",
          id: "3",
          title: "My title",
          content: "My content",
          author: { __typename: "User", id: "1", name: "Alice", email: "alice@x.io" },
        },
      },
    }));
    renderWithProviders(<ArticleCreation email="alice@x.io" onDone={onDone} />, {
      mocks: [{ request: { query: CREATE_ARTICLE, variables }, result: created }],
    });

    await user.type(screen.getByLabelText("Title"), "My title");
    await user.type(screen.getByLabelText("Content"), "My content");
    await user.click(screen.getByRole("button", { name: "Validate" }));

    await vi.waitFor(() => expect(onDone).toHaveBeenCalledOnce());
    expect(created).toHaveBeenCalledOnce();
  });

  it("shows an error and stays open when the API fails", async () => {
    const user = userEvent.setup();
    const onDone = vi.fn();
    renderWithProviders(<ArticleCreation email="alice@x.io" onDone={onDone} />, {
      mocks: [{ request: { query: CREATE_ARTICLE, variables }, error: new Error("boom") }],
    });

    await user.type(screen.getByLabelText("Title"), "My title");
    await user.type(screen.getByLabelText("Content"), "My content");
    await user.click(screen.getByRole("button", { name: "Validate" }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();
  });

  it("cancels without calling the API", async () => {
    const user = userEvent.setup();
    const onDone = vi.fn();
    renderWithProviders(<ArticleCreation email="alice@x.io" onDone={onDone} />);

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onDone).toHaveBeenCalledOnce();
  });
});
