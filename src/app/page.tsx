import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { WorkspaceTree } from "@/components/workspace-tree";
import { readMarkdownFile, readWorkspaceTree } from "@/lib/workspace";

export default async function Home({ searchParams }: { searchParams: Promise<{ file?: string }> }) {
  const { file } = await searchParams;
  const tree = await readWorkspaceTree();

  let content: string | null = null;
  let selectedFile: string | null = null;

  if (file) {
    try {
      const result = await readMarkdownFile(file);
      content = result.content;
      selectedFile = file;
    } catch {
      notFound();
    }
  }

  return (
    <main className="h-screen bg-background text-foreground overflow-hidden">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[340px_1fr]">
        <aside className="flex h-full flex-col border-r bg-card/40">
          <div className="border-b p-4">
            <h1 className="text-lg font-semibold">OpenClaw Dashboard</h1>
            <p className="text-sm text-muted-foreground">workspace file tree</p>
          </div>
          <div className="flex-1 overflow-auto p-3">
            <WorkspaceTree nodes={tree} />
          </div>
        </aside>

        <section className="flex h-full flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b p-4">
            <div className="flex flex-col gap-1">
              <Badge variant="secondary" className="w-fit">Read only</Badge>
              <div className="text-sm text-muted-foreground">/Users/positoy/.openclaw/workspace</div>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4">
            {selectedFile && content ? (
              <Card className="min-h-full">
                <CardHeader>
                  <CardTitle className="text-base">{selectedFile}</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-zinc max-w-none dark:prose-invert">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                </CardContent>
              </Card>
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="max-w-md text-center">
                  <h2 className="text-xl font-semibold">파일을 선택해봐</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    왼쪽 파일 트리에서 Markdown 파일을 클릭하면 오른쪽에 읽기 전용 뷰어가 열린다.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
      <Separator />
    </main>
  );
}
