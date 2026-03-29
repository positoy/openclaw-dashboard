import path from "node:path";

export type WorkspaceNode = {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: WorkspaceNode[];
};

export function isMarkdownPath(relativePath: string) {
  const extension = path.extname(relativePath).toLowerCase();
  return extension === ".md" || extension === ".mdx";
}
