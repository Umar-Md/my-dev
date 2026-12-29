"use client";
import { useState, useRef } from "react";
import { Download, Upload, Moon, Sun } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { useWorkspace } from "@/lib/workspace-provider";
import { parseWorkspace } from "@/lib/storage";
export default function SettingsView() {
  const { data, setData, ready } = useWorkspace();
  const [status, setStatus] = useState(""),
    [failed, setFailed] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      "developer-os-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Workspace backup downloaded.");
    setFailed(false);
  }
  async function importData(file: File) {
    try {
      if (file.size > 10_000_000)
        throw Error("Backup is too large (maximum 10 MB).");
      const parsed = parseWorkspace(await file.text());
      if (
        !confirm(
          "Replace the current workspace with this backup? Export your current data first if necessary.",
        )
      )
        return;
      setData(() => parsed);
      setStatus("Workspace restored.");
      setFailed(false);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Invalid backup");
      setFailed(true);
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  return (
    <>
      <PageHeader
        title="Settings & backup"
        icon="Settings"
        description="Manage your personal workspace appearance and data portability."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel">
          <h2 className="font-semibold">Appearance</h2>
          <p className="mt-2 text-sm text-muted">
            Choose the theme for your workspace.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              className={data.theme === "light" ? "btn-primary" : "btn"}
              onClick={() => setData((d) => ({ ...d, theme: "light" }))}
            >
              <Sun className="size-4" /> Light
            </button>
            <button
              className={data.theme === "dark" ? "btn-primary" : "btn"}
              onClick={() => setData((d) => ({ ...d, theme: "dark" }))}
            >
              <Moon className="size-4" /> Dark
            </button>
          </div>
        </section>
        <section className="panel">
          <h2 className="font-semibold">Backup & restore</h2>
          <p className="mt-2 text-sm text-muted">
            Export your personal records and preferences as JSON. Import
            replaces your current workspace after confirmation.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              className="btn-primary"
              disabled={!ready}
              onClick={exportData}
            >
              <Download className="size-4" /> Export backup
            </button>
            <button
              className="btn"
              onClick={() => fileInput.current?.click()}
              disabled={!ready}
            >
              <Upload className="size-4" /> Import backup
            </button>
            <input
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) void importData(e.target.files[0]);
              }}
            />
          </div>
          {status && (
            <p
              role="status"
              className={
                "mt-3 text-sm " + (failed ? "text-red-500" : "text-emerald-500")
              }
            >
              {status}
            </p>
          )}
        </section>
        <section className="panel md:col-span-2">
          <h2 className="font-semibold">Privacy & storage</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            This workspace stores editable information in browser local storage.
            It is not encrypted, does not sync across devices, and has no login
            system. Do not store passwords, API keys or sensitive customer data.
            Clearing site data can erase records; export backups regularly. If
            deployed remotely, configure private access before storing personal
            information. Search-engine no-index settings are not access control.
          </p>
        </section>
      </div>
    </>
  );
}
