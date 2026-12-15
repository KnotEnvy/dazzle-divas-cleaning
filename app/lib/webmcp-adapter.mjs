// app/lib/webmcp-adapter.mjs
//
// Registers tools with the browser's WebMCP API, whichever shape exists.
// Shapes re-checked 2026-12-15:
// - Chrome (origin trial, docs updated 2026-11-26):
//   document.modelContext.registerTool({ name, description, inputSchema,
//   outputSchema?, annotations?, execute }, { signal })
// - W3C CG draft since 2026-12-14 (#416): window.toolManager.registerTool(
//   { name, execute, naturalLanguageProperties: { title, description,
//   inputSchema, outputSchema, annotations } }, { signal })
// - Pre-July-2026 Chrome: navigator.modelContext.registerTool(flat shape)
// Every call is guarded: a missing or changed API is a silent no-op.

export function webMcpAvailable() {
  if (typeof window === 'undefined') return false;
  const has = (o) => typeof o?.registerTool === 'function';
  return has(document.modelContext) || has(window.toolManager) || has(navigator.modelContext);
}

const exec = (tool) => async (input) => tool.run(input ?? {});

const flat = (tool) => ({
  name: tool.name,
  title: tool.title,
  description: tool.description,
  inputSchema: tool.inputSchema,
  outputSchema: tool.outputSchema,
  annotations: tool.annotations,
  execute: exec(tool),
});

const nested = (tool) => ({
  name: tool.name,
  execute: exec(tool),
  naturalLanguageProperties: {
    title: tool.title,
    description: tool.description,
    inputSchema: tool.inputSchema,
    outputSchema: tool.outputSchema,
    annotations: tool.annotations,
  },
});

export function registerTools(tools, signal) {
  try {
    const dm = document.modelContext;
    const tm = window.toolManager;
    const nm = navigator.modelContext;
    const register =
      typeof dm?.registerTool === 'function' ? (t) => dm.registerTool(flat(t), { signal })
      : typeof tm?.registerTool === 'function' ? (t) => tm.registerTool(nested(t), { signal })
      : typeof nm?.registerTool === 'function' ? (t) => nm.registerTool(flat(t), { signal })
      : null;
    if (!register) return;
    for (const tool of tools) {
      Promise.resolve()
        .then(() => (signal?.aborted ? undefined : register(tool)))
        .catch(() => {});
    }
  } catch {
    // The API changed shape or threw: stay a no-op.
  }
}
