import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isMarkdownPath, readWorkspaceFile } from "@/lib/workspace";

export default async function MarkdownPage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const relativePath = path.join("/");
  let content: string;

  try {
    ({ content } = await readWorkspaceFile(relativePath));
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Badge variant="secondary" className="w-fit">{isMarkdownPath(relativePath) ? "Markdown" : "Text"}</Badge>
            <h1 className="text-2xl font-semibold tracking-tight">{relativePath}</h1>
          </div>
          <Button asChild variant="outline">
            <Link href="/">목록으로</Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">내용</CardTitle>
          </CardHeader>
          <CardContent>
            {isMarkdownPath(relativePath) ? (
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
      </div>
    </main>
  );
}
