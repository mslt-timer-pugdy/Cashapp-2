import { createFileRoute } from "@tanstack/react-router";
import { HarborApp } from "@/components/harbor/harbor-app";
import { LedgerProvider } from "@/components/harbor/ledger";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <LedgerProvider>
      <HarborApp />
    </LedgerProvider>
  );
}
