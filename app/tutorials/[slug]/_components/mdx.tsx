import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const Mdx = ({
  markdown,
  className,
}: {
  markdown: string;
  className?: string;
}) => {
  return (
    <article
      className={cn(
        "prose prose-slate dark:prose-invert max-w-none py-12",
        className
      )}
    >
      <ReactMarkdown
        components={{
          h1: ({ ...props }) => (
            <h1
              className="scroll-m-20 text-3xl font-extrabold tracking-tight lg:text-4xl mb-6 text-foreground"
              {...props}
            />
          ),
          h2: ({ ...props }) => (
            <h2
              className="scroll-m-20 border-b border-border pb-2 text-2xl font-semibold tracking-tight first:mt-0 mt-10 mb-4 text-foreground"
              {...props}
            />
          ),
          h3: ({ ...props }) => (
            <h3
              className="scroll-m-20 text-xl font-semibold tracking-tight mt-8 mb-3 text-foreground"
              {...props}
            />
          ),
          p: ({ ...props }) => (
            <p
              className="leading-7 not-first:mt-6 mb-4 text-muted-foreground"
              {...props}
            />
          ),
          ul: ({ ...props }) => (
            <ul
              className="my-6 ml-6 list-disc [&>li]:mt-2 text-muted-foreground"
              {...props}
            />
          ),
          ol: ({ ...props }) => (
            <ol
              className="my-6 ml-6 list-decimal [&>li]:mt-2 text-muted-foreground"
              {...props}
            />
          ),
          li: ({ ...props }) => <li className="leading-7" {...props} />,
          pre: ({ children }) => <>{children}</>,
          code({ className, children, ...props }: ComponentProps<"code">) {
            const match = /language-(\w+)/.exec(className || "");

            if (!match) {
              return (
                <code
                  className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-foreground"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            return (
              <SyntaxHighlighter
                // @ts-expect-error - vscDarkPlus type incompatibility with react-syntax-highlighter
                style={vscDarkPlus}
                language={match[1]}
                PreTag="div"
                className="rounded-lg border border-border my-6! bg-[#1e1e1e]!"
                showLineNumbers={true}
                {...props}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            );
          },
          a: ({ ...props }) => (
            <a
              className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              {...props}
            />
          ),
          strong: ({ ...props }) => (
            <strong className="font-bold text-foreground" {...props} />
          ),
          blockquote: ({ ...props }) => (
            <blockquote
              className="mt-6 border-l-2 border-primary pl-6 italic text-muted-foreground"
              {...props}
            />
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
};

export { Mdx };
