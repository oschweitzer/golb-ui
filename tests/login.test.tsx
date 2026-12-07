import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginForm } from "@/components/LoginForm";
import { LOGIN } from "@/lib/graphql";
import { renderWithProviders, WhoAmI } from "./utils";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const credentials = { email: "alice@x.io", password: "pw1" };

async function fillAndSubmit(password = credentials.password) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Email"), credentials.email);
  await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Login" }));
}

describe("LoginForm", () => {
  beforeEach(() => push.mockClear());

  it("logs the user in and goes back home on success", async () => {
    renderWithProviders(
      <>
        <WhoAmI />
        <LoginForm />
      </>,
      {
        mocks: [
          {
            request: { query: LOGIN, variables: credentials },
            result: {
              data: {
                login: {
                  __typename: "AuthPayload",
                  token: "a.b.c",
                  user: { __typename: "User", id: "1", name: "Alice", email: credentials.email },
                },
              },
            },
          },
        ],
      },
    );
    expect(screen.getByRole("status")).toHaveTextContent("anonymous");

    await fillAndSubmit();

    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/"));
    expect(screen.getByRole("status")).toHaveTextContent(credentials.email);
  });

  it("stays anonymous and shows an error when the credentials are rejected", async () => {
    renderWithProviders(
      <>
        <WhoAmI />
        <LoginForm />
      </>,
      {
        mocks: [
          {
            request: { query: LOGIN, variables: { ...credentials, password: "wrong" } },
            result: { errors: [{ message: "Invalid password" }] },
          },
        ],
      },
    );

    await fillAndSubmit("wrong");

    expect(await screen.findByRole("alert")).toHaveTextContent("Error");
    expect(screen.getByRole("status")).toHaveTextContent("anonymous");
    expect(push).not.toHaveBeenCalled();
  });
});
