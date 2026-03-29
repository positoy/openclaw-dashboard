import Link from "next/link";
import { ChevronRight, Folder, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkspaceNode } from "@/lib/workspace";

function TreeNode({ node, depth = 0 }: { node: WorkspaceNode; depth?: number }) {
  const paddingLeft = { paddingLeft: `${depth * 14}px` };

  if (node.isDirectory) {
    return (
      <div>
        <div className="flex items-center gap-2 py-1 text-sm font-medium text-foreground/80" style={paddingLeft}>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <Folder className="h-4 w-4 text-amber-500" />
          <span>{node.name}</span>
        </div>
        <div className="ml-1 border-l border-border/70 pl-2">
          {node.children?.map((child) => (
            <TreeNode key={child.path} node={child} depth={depth + 1} />
          ))}
        </div>
      </div>
    );
  }

  const isMarkdown = node.name.toLowerCase().endsWith(".md");

  return (
    <div className="py-1" style={paddingLeft}>
      {isMarkdown ? (
        <Link
          href={`/?file=${encodeURIComponent(node.path)}`}
          className={cn(
            "flex items-center gap-2 rounded-md px-2 py-1 text-sm transition hover:bg-accent hover:text-accent-foreground",
          )}
        >
          <FileText className="h-4 w-4 text-sky-500" />
          <span className="truncate">{node.name}</span>
        </Link>
      ) : (
        <div className="flex items-center gap-2 px-2 py-1 text-sm text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span className="truncate">{node.name}</span>
        </div>
      )}
    </div>
  );
}

export function WorkspaceTree({ nodes }: { nodes: WorkspaceNode[] }) {
  return (
    <div className="space-y-1">
      {nodes.map((node) => (
        <TreeNode key={node.path} node={node} />
      ))}
    </div>
  );
}
