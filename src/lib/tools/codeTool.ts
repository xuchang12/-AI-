import type { GeneratedFile, Requirement } from "@/lib/agent/types";

function toTitle(value: string) {
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function createFrontendDraft(requirement: Requirement): GeneratedFile {
  const pageNames = requirement.pages.map(toTitle).join(", ");
  const componentNames = requirement.components.map(toTitle).join(", ");

  return {
    path: "frontend/app-page-draft.tsx",
    purpose: "Safe draft of a generated frontend page.",
    written: false,
    content: `export default function GeneratedAppPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Generated plan</p>
          <h1 className="mt-4 text-4xl font-semibold">Pages: ${pageNames}</h1>
          <p className="mt-4 max-w-2xl text-neutral-300">${requirement.summary}</p>
        </div>
        <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-lg font-medium">Core components</h2>
          <p className="mt-3 text-sm text-neutral-300">${componentNames}</p>
        </aside>
      </section>
    </main>
  );
}
`,
  };
}

export function createApiRouteDraft(requirement: Requirement): GeneratedFile {
  return {
    path: "backend/route-draft.ts",
    purpose: "Safe draft of a generated API route.",
    written: false,
    content: `import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    success: true,
    data: {
      received: body,
      requirement: ${JSON.stringify(requirement.summary)},
    },
    error: null,
    logs: ["Generated API draft handled the request safely."],
  });
}
`,
  };
}

export function createDatabaseSchemaDraft(requirement: Requirement): GeneratedFile {
  const tables = requirement.dataRequirements.length > 0 ? requirement.dataRequirements : ["agent_runs"];

  return {
    path: "database/schema-draft.sql",
    purpose: "Safe draft of a generated database schema.",
    written: false,
    content: tables
      .map(
        (table) => `create table if not exists ${table} (
  id text primary key,
  created_at text not null default current_timestamp,
  updated_at text not null default current_timestamp,
  metadata_json text not null default '{}'
);`,
      )
      .join("\n\n"),
  };
}

export function createTestDraft(requirement: Requirement): GeneratedFile {
  return {
    path: "tests/generated-agent.test.mjs",
    purpose: "Safe draft of a generated Node test.",
    written: false,
    content: `import assert from "node:assert/strict";
import test from "node:test";

test("generated requirement has acceptance criteria", () => {
  const criteria = ${JSON.stringify(requirement.acceptanceCriteria)};
  assert.ok(criteria.length >= 1);
});
`,
  };
}
