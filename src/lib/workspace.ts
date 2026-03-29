import fs from "node:fs/promises";
import path from "node:path";
import { isMarkdownPath, type WorkspaceNode } from "@/lib/workspace-shared";

const WORKSPACE_ROOT = "/Users/positoy/.openclaw/workspace";
const WORKSPACE_ROOT_NAME = path.basename(WORKSPACE_ROOT);
const HIDDEN_DIRECTORIES = new Set([".git", "node_modules", ".openclaw"]);
const TEXT_FILE_EXTENSIONS = new Set([
  ".c",
  ".cc",
  ".conf",
  ".cpp",
  ".css",
  ".csv",
  ".env",
  ".gitignore",
  ".go",
  ".html",
  ".java",
  ".js",
  ".json",
  ".jsx",
  ".log",
  ".md",
  ".mdx",
  ".mjs",
  ".py",
  ".rb",
  ".rs",
  ".sh",
  ".sql",
  ".svg",
  ".toml",
  ".ts",
  ".tsx",
  ".txt",
  ".xml",
  ".yaml",
  ".yml",
]);
const TEXT_FILE_BASENAMES = new Set([
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  "Dockerfile",
  "LICENSE",
  "Makefile",
  "README",
  "README.md",
]);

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

export { WORKSPACE_ROOT_NAME };

function isTextFileName(fileName: string) {
  const extension = path.extname(fileName).toLowerCase();
  return TEXT_FILE_EXTENSIONS.has(extension) || TEXT_FILE_BASENAMES.has(fileName);
}

export async function readWorkspaceTree(dir = ""): Promise<WorkspaceNode[]> {
  const fullPath = resolveWorkspacePath(dir);
  const entries = await fs.readdir(fullPath, { withFileTypes: true });

  const mappedNodes: Array<WorkspaceNode | null> = await Promise.all(
    entries
      .filter((entry) => !(entry.isDirectory() && HIDDEN_DIRECTORIES.has(entry.name)))
      .map(async (entry) => {
        const relativePath = path.posix.join(dir, entry.name);
        if (entry.isDirectory()) {
          const children = await readWorkspaceTree(relativePath);
          if (children.length === 0) {
            return null;
          }
          return {
            name: entry.name,
            path: relativePath,
            isDirectory: true,
            children,
          } satisfies WorkspaceNode;
        }

        if (!isTextFileName(entry.name)) {
          return null;
        }

        return {
          name: entry.name,
          path: relativePath,
          isDirectory: false,
        } satisfies WorkspaceNode;
      }),
  );

  const nodes = mappedNodes.filter((node): node is WorkspaceNode => node !== null);

  return nodes.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export async function readWorkspaceFile(relativePath: string) {
  const fullPath = resolveWorkspacePath(relativePath);
  const stats = await fs.stat(fullPath);

  if (!stats.isFile()) {
    throw new Error("Not a file");
  }

  if (!isTextFileName(path.basename(fullPath))) {
    throw new Error("Only text files are allowed");
  }

  const content = await fs.readFile(fullPath, "utf8");
  const extension = path.extname(fullPath).toLowerCase();
  return { content, fullPath, extension };
}

export { isMarkdownPath };
