import type { MockLink } from "@apollo/client/testing";
import { MockedProvider } from "@apollo/client/testing/react";
import { render } from "@testing-library/react";
import { type ReactElement, type ReactNode, useState } from "react";
import { AuthProvider, useAuth } from "@/lib/auth";

/** Renders the logged-in user, so tests can observe the auth context. */
export function WhoAmI() {
  const { email } = useAuth();
  return <output>{email ?? "anonymous"}</output>;
}

/** Logs `email` in before its children first render. */
function LoginAs({ email, children }: { email: string; children: ReactNode }) {
  const { login } = useAuth();
  useState(() => login(email));
  return <>{children}</>;
}

type Options = { mocks?: MockLink.MockedResponse[]; email?: string };

export function renderWithProviders(ui: ReactElement, { mocks = [], email }: Options = {}) {
  return render(
    <MockedProvider mocks={mocks}>
      <AuthProvider>{email ? <LoginAs email={email}>{ui}</LoginAs> : ui}</AuthProvider>
    </MockedProvider>,
  );
}
