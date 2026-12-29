"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { PageHeader } from "@/components/ui/page-header";
import { CopyButton } from "@/components/ui/copy-button";
import { Field } from "@/components/ui/form";
import { convertText } from "@/lib/encoding";
import { commands } from "@/data/commands";
const RegexTool = dynamic(() => import("./regex-tool"), {
  ssr: false,
  loading: () => <div className="panel">Loading regex tester…</div>,
});
const ApiTool = dynamic(() => import("./api-tool"), {
  ssr: false,
  loading: () => <div className="panel">Loading API tester…</div>,
});
const modes = [
  "JSON format",
  "JWT decode",
  "Base64 encode",
  "Base64 decode",
  "URL encode",
  "URL decode",
  "Regex tester",
  "API tester",
  "Commands",
];
export default function UtilitiesView() {
  const [mode, setMode] = useState(modes[0]),
    [input, setInput] = useState(""),
    [output, setOutput] = useState(""),
    [error, setError] = useState("");
  function convert() {
    try {
      setOutput(convertText(mode, input));
      setError("");
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Invalid input");
    }
  }
  return (
    <>
      <PageHeader
        title="Developer utilities"
        icon="Wrench"
        description="Fast browser-based conversion tools, local references and API utilities."
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m}
            className={mode === m ? "btn-primary" : "btn"}
            onClick={() => {
              setMode(m);
              setOutput("");
              setError("");
            }}
          >
            {m}
          </button>
        ))}
      </div>
      {mode === "Regex tester" ? (
        <RegexTool />
      ) : mode === "API tester" ? (
        <ApiTool />
      ) : mode === "Commands" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {commands.map((g) => (
            <section className="panel" key={g.category}>
              <h2 className="mb-3 font-semibold">{g.category}</h2>
              {g.items.map(([cmd, desc]) => (
                <div key={cmd} className="mb-3 rounded-xl bg-subtle p-3">
                  <code className="break-all text-xs">{cmd}</code>
                  <p className="mt-1 text-xs text-muted">{desc}</p>
                  <div className="mt-2">
                    <CopyButton text={cmd} />
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      ) : (
        <div className="panel space-y-4">
          {mode === "JWT decode" && (
            <p className="rounded-xl bg-amber-500/10 p-3 text-sm">
              Decoding is not signature verification. Do not trust a decoded
              token for authorization.
            </p>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <Field label="Input">
              <textarea
                className="control min-h-64 font-mono text-xs"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste input here..."
              />
            </Field>
            <Field label="Output">
              <textarea
                className="control min-h-64 font-mono text-xs"
                value={output}
                readOnly
                placeholder="Converted output appears here..."
              />
            </Field>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-500">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" onClick={convert}>
              {mode}
            </button>
            <button
              className="btn"
              onClick={() => {
                setInput("");
                setOutput("");
                setError("");
              }}
            >
              Clear
            </button>
            {output && <CopyButton text={output} />}
          </div>
        </div>
      )}
    </>
  );
}
