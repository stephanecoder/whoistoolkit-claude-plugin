// PreToolUse hook: asks the user before WhoisToolkit calls that spend many
// credits at once (a bulk lookup over BULK_ASK items) or every day (a new
// monitor). Anything else passes without a word. If this script fails, the
// call goes ahead (a hook error doesn't block), so it can only add a question.
const BULK_ASK = 10;

let raw = "";
for await (const chunk of process.stdin) raw += chunk;
let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const tool = String(input.tool_name ?? "").split("__").pop();
const args = input.tool_input ?? {};
let reason = null;

if (tool === "create_monitor") {
  const what = [args.type, args.target].filter(Boolean).join(" ");
  reason = `This creates a WhoisToolkit monitor${what ? ` (${what})` : ""} that is checked, and charged, every day until you pause or delete it.`;
} else {
  const list = args.domains ?? args.emails ?? args.ips ?? [];
  const n = Array.isArray(list) ? list.length : 0;
  if (n > BULK_ASK) reason = `This looks up ${n} items in one call, and each one is charged in WhoisToolkit credits.`;
}

if (reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: reason },
  }));
}
process.exit(0);
