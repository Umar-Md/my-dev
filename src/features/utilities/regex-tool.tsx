"use client";
import { useState, useRef, useEffect } from "react";
import { Field } from "@/components/ui/form";
export default function RegexTool() {
  const [pattern, setPattern] = useState("\\b\\w+\\b"),
    [flags, setFlags] = useState("g"),
    [input, setInput] = useState("Hello developer!"),
    [result, setResult] = useState(""),
    [busy, setBusy] = useState(false);
  const worker = useRef<Worker | null>(null),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      worker.current?.terminate();
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function run() {
    worker.current?.terminate();
    if (timer.current) clearTimeout(timer.current);
    if (input.length > 50000 || pattern.length > 1000) {
      setResult("Input exceeds the local tester limit.");
      return;
    }
    setBusy(true);
    setResult("");
    const url = URL.createObjectURL(
      new Blob(
        [
          `self.onmessage=({data})=>{try{const re=new RegExp(data.pattern,data.flags);const matches=[];if(re.global){for(const m of data.input.matchAll(re)){matches.push({match:m[0],index:m.index});if(matches.length>=1000)break}}else{const m=re.exec(data.input);if(m)matches.push({match:m[0],index:m.index})}self.postMessage(JSON.stringify(matches,null,2))}catch(e){self.postMessage("Error: "+e.message)}}`,
        ],
        { type: "application/javascript" },
      ),
    );
    try {
      const w = new Worker(url);
      worker.current = w;
      w.onmessage = (e) => {
        if (timer.current) clearTimeout(timer.current);
        setResult(String(e.data));
        setBusy(false);
        w.terminate();
      };
      w.onerror = () => {
        if (timer.current) clearTimeout(timer.current);
        setResult("Regex worker failed.");
        setBusy(false);
        w.terminate();
      };
      timer.current = setTimeout(() => {
        w.terminate();
        setBusy(false);
        setResult("Regex execution timed out. Simplify your pattern.");
      }, 500);
      w.postMessage({ pattern, flags, input });
    } catch {
      setBusy(false);
      setResult("Browser blocked the regex worker.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return (
    <div className="panel space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_100px]">
        <Field label="Pattern">
          <input
            className="control"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
          />
        </Field>
        <Field label="Flags">
          <input
            className="control"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
          />
        </Field>
      </div>
      <Field label="Test text">
        <textarea
          className="control min-h-28"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </Field>
      <button className="btn-primary" onClick={run} disabled={busy}>
        {busy ? "Testing…" : "Test regex"}
      </button>
      <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-subtle p-4 text-xs">
        {result || "Results appear here."}
      </pre>
    </div>
  );
}
