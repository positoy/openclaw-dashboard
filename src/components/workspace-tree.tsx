"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Tree, TreeItem, TreeItemContent, type Key, type Selection } from "react-aria-components";
import { ChevronRight, Folder, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { isMarkdownPath, type WorkspaceNode } from "@/lib/workspace-shared";

function collectExpandedPaths(nodes: WorkspaceNode[], selectedFile: string | null) {
  const expanded = new Set<Key>([""]);

  function visit(node: WorkspaceNode, ancestors: string[]) {
    if (node.isDirectory) {
      const nextAncestors = [...ancestors, node.path];
      if (selectedFile && (selectedFile === node.path || selectedFile.startsWith(`${node.path}/`))) {
        nextAncestors.forEach((path) => expanded.add(path));
      }

      node.children?.forEach((child) => visit(child, nextAncestors));
    }
  }

  nodes.forEach((node) => visit(node, []));
  return expanded;
}

function collectFilePaths(nodes: WorkspaceNode[]) {
  const filePaths = new Set<string>();

  function visit(node: WorkspaceNode) {
    if (node.isDirectory) {
      node.children?.forEach(visit);
      return;
    }

    filePaths.add(node.path);
  }

  nodes.forEach(visit);
  return filePaths;
}

function FileTreeItem({ node }: { node: WorkspaceNode }) {
  if (node.isDirectory) {
    return (
      <TreeItem
        id={node.path}
        textValue={node.name}
        hasChildItems
        className={({ isFocused, isFocusVisible }) =>
          cn(
            "outline-none",
            isFocused && isFocusVisible && "rounded-md ring-1 ring-ring",
          )
        }
      >
        <TreeItemContent>
          {({ isExpanded, level }) => (
            <div
              className="flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-foreground/80"
              style={{ paddingLeft: `${Math.max(level - 1, 0) * 12}px` }}
            >
              <Button
                slot="chevron"
                className="flex h-4 w-4 items-center justify-center rounded-sm text-muted-foreground outline-none"
              >
                <ChevronRight className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-90")} />
              </Button>
              <Folder className="h-4 w-4 text-amber-500" />
              <span className="truncate">{node.name}</span>
            </div>
          )}
        </TreeItemContent>
        {node.children?.map((child) => <FileTreeItem key={child.path} node={child} />)}
      </TreeItem>
    );
  }

  return (
    <TreeItem
      id={node.path}
      textValue={node.name}
      className={({ isFocused, isFocusVisible, isSelected }) =>
        cn(
          "rounded-md outline-none",
          isSelected && "bg-accent text-accent-foreground",
          isFocused && isFocusVisible && "ring-1 ring-ring",
        )
      }
    >
      <TreeItemContent>
        {({ level, isSelected }) => (
          <div
            className={cn(
              "flex items-center gap-2 rounded-md px-2 py-1 text-sm transition",
              !isSelected && "hover:bg-accent hover:text-accent-foreground",
            )}
            style={{ paddingLeft: `${Math.max(level - 1, 0) * 12}px` }}
          >
            <FileText className={cn("h-4 w-4", isMarkdownPath(node.path) ? "text-sky-500" : "text-emerald-500")} />
            <span className="truncate">{node.name}</span>
          </div>
        )}
      </TreeItemContent>
    </TreeItem>
  );
}

export function WorkspaceTree({ nodes, selectedFile }: { nodes: WorkspaceNode[]; selectedFile: string | null }) {
  const router = useRouter();
  const [expandedKeys, setExpandedKeys] = useState<Set<Key>>(() => collectExpandedPaths(nodes, selectedFile));
  const selectedKeys = useMemo(() => (selectedFile ? new Set<Key>([selectedFile]) : new Set<Key>()), [selectedFile]);
  const filePaths = useMemo(() => collectFilePaths(nodes), [nodes]);

  function handleSelectionChange(keys: Selection) {
    if (keys === "all") return;

    const [key] = keys;
    if (typeof key !== "string" || !filePaths.has(key) || key === selectedFile) {
      return;
    }

    router.push(`/?file=${encodeURIComponent(key)}`);
  }

  return (
    <Tree
      aria-label="Workspace files"
      selectionMode="single"
      selectionBehavior="replace"
      selectedKeys={selectedKeys}
      onSelectionChange={handleSelectionChange}
      expandedKeys={expandedKeys}
      onExpandedChange={(keys) => setExpandedKeys(new Set(keys))}
      className="space-y-0.5 outline-none"
    >
      {nodes.map((node) => <FileTreeItem key={node.path} node={node} />)}
    </Tree>
  );
}
