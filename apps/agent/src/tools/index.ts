import { MCP_TOOL_PREFIX } from "@talorys/shared";
import type { ToolDefinition } from "./registry";
import { taskTools } from "./tasks";
import { noteTools, projectTools } from "./notes";
import { memoryTools } from "./memories";
import { reminderTools } from "./reminders";
import { searchTools } from "./search";
import { planTools } from "./plans";
import { webTools } from "./web";

/**
 * Every tool available to the agent. To add a capability, create a module with
 * `defineTool(...)` entries and add it here. Tools may touch the owner's own
 * data through the service layer. Besides the built-in `web_search` service,
 * outbound network access exists only in the opt-in web tools
 * (Settings → AI → Web access); there is no shell, code execution or
 * credential access.
 */
export const ALL_TOOLS: ToolDefinition[] = [
  ...taskTools,
  ...planTools,
  ...noteTools,
  ...projectTools,
  ...memoryTools,
  ...reminderTools,
  ...searchTools,
  ...webTools,
] as ToolDefinition[];

const names = new Set<string>();
for (const t of ALL_TOOLS) {
  if (names.has(t.name)) throw new Error(`Duplicate tool name: ${t.name}`);
  // The prefix is reserved for remote MCP tools, so they can never take a built-in tool's name.
  if (t.name.startsWith(MCP_TOOL_PREFIX)) throw new Error(`Built-in tool names can't start with ${MCP_TOOL_PREFIX}: ${t.name}`);
  names.add(t.name);
}

export { runApprovedAction, ToolExecutor, ToolError, type LateToolSettlement, type ToolContext, type ToolDefinition } from "./registry";
