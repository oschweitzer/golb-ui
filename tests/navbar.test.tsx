import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { NavBar } from "@/components/NavBar";
import { renderWithProviders } from "./utils";

describe("NavBar", () => {
  it("links to the login page when anonymous", () => {
    renderWithProviders(<NavBar />);

    expect(screen.getByRole("link", { name: "Login" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("link", { name: /Golb/ })).toHaveAttribute("href", "/");
  });

  it("shows the user and lets them log out", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NavBar />, { email: "alice@x.io" });

    expect(screen.getByText("alice@x.io")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(screen.getByRole("link", { name: "Login" })).toBeInTheDocument();
  });
});
