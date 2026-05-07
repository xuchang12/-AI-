"use client";

import { useEffect, useMemo, useState } from "react";
import type { ApiResponse } from "@/lib/api/response";
import type { AgentReport, AgentStage, ProjectContext } from "@/lib/agent/types";
import { OutputPanel } from "@/components/agent/OutputPanel";
import { RequestPanel } from "@/components/agent/RequestPanel";
import { StatusBar } from "@/components/agent/StatusBar";
import { StepList } from "@/components/agent/StepList";

const sampleRequest = "帮我做一个带登录、作品展示、后台管理和基础 API 的艺术家个人网站，并生成数据库结构和测试。";

export function AgentWorkbench() {
  const [request, setRequest] = useState(sampleRequest);
  const [stage, setStage] = useState<AgentStage>("idle");
  const [report, setReport] = useState<AgentReport | null>(null);
  const [project, setProject] = useState<ProjectContext | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const isRunning = !["idle", "completed", "failed"].includes(stage);

  useEffect(() => {
    fetch("/api/project/summary")
      .then((response) => response.json() as Promise<ApiResponse<ProjectContext>>)
      .then((payload) => {
        if (payload.success && payload.data) {
          setProject(payload.data);
          setLogs(payload.logs);
        }
      })
      .catch((error: unknown) => {
        setLogs([error instanceof Error ? error.message : String(error)]);
      });
  }, []);

  const statusMessage = useMemo(() => {
    if (stage === "idle") return "Ready to analyze a development request.";
    if (stage === "completed") return "Agent run completed.";
    if (stage === "failed") return "Agent run failed. Check logs for details.";
    return `Agent is ${stage}.`;
  }, [stage]);

  async function submit(mode: "run" | "plan") {
    setStage(mode === "run" ? "analyzing" : "planning");
    setReport(null);
    setLogs([`${mode === "run" ? "Running" : "Planning"} request...`]);

    const endpoint = mode === "run" ? "/api/agent/run" : "/api/agent/plan";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: request,
        writeDraftFiles: true,
        executeValidation: false,
      }),
    });
    const payload = (await response.json()) as ApiResponse<AgentReport | unknown>;

    if (!payload.success) {
      setStage("failed");
      setLogs(payload.logs.length > 0 ? payload.logs : [payload.error ?? "Unknown error"]);
      return;
    }

    if (mode === "run") {
      setReport(payload.data as AgentReport);
      setStage("completed");
    } else {
      setReport({
        id: "plan-only",
        status: "completed",
        requirementSummary: (payload.data as { requirement?: { summary?: string } }).requirement?.summary ?? request,
        planSummary: (payload.data as { plan?: { overview?: string } }).plan?.overview ?? "Plan generated.",
        tasks: (payload.data as { plan?: { tasks?: AgentReport["tasks"] } }).plan?.tasks ?? [],
        filesChanged: [],
        generatedFiles: [],
        reviewFindings: [],
        validation: { success: true, results: [], summary: "Plan-only mode did not run validation." },
        skillUsage: [],
        candidateSkills:
          (payload.data as { skillMatches?: Array<{ skillName: string; confidence: number }> }).skillMatches?.map(
            (match) => `${match.skillName}:${match.confidence}`,
          ) ?? [],
        logs: payload.logs,
        nextSteps: [],
        reservedInterfaces: [],
      });
      setStage("completed");
    }

    setLogs(payload.logs);
  }

  return (
    <main className="flex min-h-screen flex-col bg-neutral-950 text-neutral-100">
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[280px_minmax(360px,1fr)_420px]">
        <StepList report={report} currentStage={stage} />
        <RequestPanel
          value={request}
          isRunning={isRunning}
          onChange={setRequest}
          onRun={() => void submit("run")}
          onPlan={() => void submit("plan")}
        />
        <OutputPanel report={report} project={project} logs={logs} />
      </div>
      <StatusBar stage={stage} message={statusMessage} />
    </main>
  );
}
