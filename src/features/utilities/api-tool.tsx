"use client";
import { useState } from "react";
import { Field } from "@/components/ui/form";
import { CopyButton } from "@/components/ui/copy-button";
import { safeLink } from "@/lib/storage";
export default function ApiTool() {
  const [url, setUrl] = useState(""),
    [method, setMethod] = useState("GET"),
    [body, setBody] = useState(""),
    [result, setResult] = useState(""),
    [busy, setBusy] = useState(false);
  async function run() {
    const target = safeLink(url);
    if (!target) {
      setResult("Enter a valid HTTP or HTTPS URL.");
      return;
    }
    setBusy(true);
    setResult("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const r = await fetch(target, {
        method,
        body: ["POST", "PUT", "PATCH"].includes(method) ? body : undefined,
        headers: ["POST", "PUT", "PATCH"].includes(method)
          ? { "Content-Type": "application/json" }
          : {},
        credentials: "omit",
        signal: controller.signal,
      });
      const reader = r.body?.getReader();
      let output = "";
      if (reader) {
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          output += decoder.decode(value, { stream: true });
          if (output.length > 100000) {
            output = output.slice(0, 100000) + "\n[Response truncated]";
            await reader.cancel();
            break;
          }
        }
        output += decoder.decode();
      }
      setResult(r.status + " " + r.statusText + "\n\n" + output);
    } catch (e) {
      setResult(
        "Request failed. Check URL, network, CORS or timeout. " +
          (e instanceof Error ? e.message : ""),
      );
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }
  return (
    <div className="panel space-y-4">
      <p className="text-sm text-muted">
        Requests go directly from this browser to the specified URL. Only test
        APIs you are authorized to use. CORS restrictions apply; no
        authentication headers are stored.
      </p>
      <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
        <Field label="Method">
          <select
            className="control"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            {["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Field>
        <Field label="Request URL">
          <input
            className="control"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://your-api.example.com/health"
          />
        </Field>
      </div>
      {["POST", "PUT", "PATCH"].includes(method) && (
        <Field label="JSON body">
          <textarea
            className="control min-h-28"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </Field>
      )}
      <button
        className="btn-primary"
        onClick={() => {
          if (
            ["DELETE", "PUT", "PATCH", "POST"].includes(method) &&
            !confirm("Send this potentially modifying request?")
          )
            return;
          void run();
        }}
        disabled={busy}
      >
        {busy ? "Sending…" : "Send request"}
      </button>
      <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-xl bg-subtle p-4 text-xs">
        {result || "Response appears here."}
      </pre>
      {result && <CopyButton text={result} />}
    </div>
  );
}
