import fs from "node:fs/promises";
import path from "node:path";

const WORKSPACE_ROOT = "/Users/positoy/.openclaw/workspace";
const ALLOWED_EXTENSIONS = new Set([".md", ".MD"]);

function normalizeRelativePath(input: string) {
  const cleaned = input.replace(/^\/+/, "");
  const resolved = path.posix.normalize(cleaned);
  if (resolved === "." || resolved === "") return "";
  return resolved;
}

function resolveWorkspacePath(relativePath = "") {
  const normalized = normalizeRelativePath(relativePath);
  const fullPath = path.join(WORKSPACE_ROOT, normalized);
  const safeRoot = path.resolve(WORKSPACE_ROOT);
  const safeFull = path.resolve(fullPath);

  if (!safeFull.startsWith(safeRoot)) {
    throw new Error("Invalid path");
  }

  return safeFull;
}

export type WorkspaceNode = {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: WorkspaceNode[];
};

export async function readWorkspaceTree(dir = ""): Promise<WorkspaceNode[]> {
  const fullPath = resolveWorkspacePath(dir);
  const entries = await fs.readdir(fullPath, { withFileTypes: true });

  const nodes = await Promise.all(
    entries
      .filter((entry) => entry.name !== "node_modules" && entry.name !== ".git")
      .map(async (entry) => {
        const relativePath = path.posix.join(dir, entry.name);
        if (entry.isDirectory()) {
          return {
            name: entry.name,
            path: relativePath,
            isDirectory: true,
            children: await readWorkspaceTree(relativePath),
          } satisfies WorkspaceNode;
        }

        return {
          name: entry.name,
          path: relativePath,
          isDirectory: false,
        } satisfies WorkspaceNode;
      }),
  );

  return nodes.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export async function readMarkdownFile(relativePath: string) {
  const fullPath = resolveWorkspacePath(relativePath);
  const stats = await fs.stat(fullPath);

  if (!stats.isFile()) {
    throw new Error("Not a file");
  }

  if (!ALLOWED_EXTENSIONS.has(path.extname(fullPath))) {
    throw new Error("Only markdown files are allowed");
  }

  const content = await fs.readFile(fullPath, "utf8");
  return { content, fullPath };
}

export function isMarkdownPath(relativePath: string) {
  return ALLOWED_EXTENSIONS.has(path.extname(relativePath));
}
