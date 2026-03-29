import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WorkspaceTree } from "@/components/workspace-tree";
import { WORKSPACE_ROOT_NAME, isMarkdownPath, readWorkspaceFile, readWorkspaceTree } from "@/lib/workspace";

export default async function Home({ searchParams }: { searchParams: Promise<{ file?: string }> }) {
  const { file } = await searchParams;
  const tree = await readWorkspaceTree();
  const treeRoot = [{ name: WORKSPACE_ROOT_NAME, path: "", isDirectory: true, children: tree }];

  let content: string | null = null;
  let selectedFile: string | null = null;

  if (file) {
    try {
      const result = await readWorkspaceFile(file);
      content = result.content;
      selectedFile = file;
    } catch {
      notFound();
    }
  }

  return (
    <main className="h-screen overflow-hidden bg-background text-foreground">
      <div className="grid h-full grid-cols-[320px_1fr]">
        <aside className="flex h-full flex-col border-r bg-card/30">
          <div className="border-b px-4 py-3">
            <h1 className="text-base font-semibold">OpenClaw Dashboard</h1>
            <p className="text-xs text-muted-foreground">workspace navigation</p>
          </div>
          <nav className="flex-1 overflow-auto p-3">
            <WorkspaceTree nodes={treeRoot} selectedFile={selectedFile} />
          </nav>
        </aside>

        <section className="flex h-full flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-3">
            <div className="flex flex-col gap-1">
              <Badge variant="secondary" className="w-fit">Read only</Badge>
              <div className="text-sm text-muted-foreground">/Users/positoy/.openclaw/workspace</div>
            </div>
            {selectedFile ? <div className="text-sm text-muted-foreground">{selectedFile}</div> : null}
          </div>

          <div className="flex-1 overflow-auto p-5">
            {selectedFile && content ? (
              <Card className="min-h-full">
                <CardHeader>
                  <CardTitle className="text-base">{selectedFile}</CardTitle>
                </CardHeader>
                <CardContent>
                  {isMarkdownPath(selectedFile) ? (
                    <div className="prose prose-zinc max-w-none dark:prose-invert">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                    </div>
                  ) : (
                    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-muted/40 p-4 text-sm leading-6 text-foreground">
                      {content}
                    </pre>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="flex h-full items-center justify-center rounded-xl border border-dashed">
                <div className="max-w-md text-center">
                  <h2 className="text-xl font-semibold">파일을 선택해 주세요</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    왼쪽 파일 트리에서 텍스트 파일을 선택하면 오른쪽 뷰어에 읽기 전용으로 표시됩니다.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
