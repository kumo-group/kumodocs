import { asMarkdown } from 'kumodocs-core/server';
import { createServerCodeBlock } from 'kumodocs-ui/components/codeblock.rsc';
import { type Framework, frameworkName } from '@/lib/framework';
import { contentHighlighter } from '@/lib/highlighter';

const ServerCodeBlock = createServerCodeBlock({ highlighter: contentHighlighter });

export function AgentInstructions({ framework }: { framework?: Framework }) {
  if (asMarkdown())
    return (
      <p>
        AI agents: to set up Kumodocs{framework && ` on ${frameworkName(framework)}`}, run{' '}
        <code>npx @kumodocs/cli@latest agent</code> in the folder of the project, or in an empty
        folder for a new site. Follow the guides it prints instead of the steps of this page.
      </p>
    );

  // the anatomy of a package-install block, with the caption in place of its tabs
  return (
    <div className="not-prose my-4 rounded-xl border bg-fd-card text-sm">
      <p className="px-4 py-2.25 text-fd-muted-foreground">
        <span className="font-medium text-fd-foreground">Using an AI agent?</span> Install the
        skill, then ask your agent to set up Kumodocs.
      </p>
      <ServerCodeBlock
        lang="bash"
        code="npx skills add kumo-group/kumodocs"
        codeblock={{ className: '-mx-px -mb-px rounded-none rounded-b-xl bg-fd-secondary' }}
      />
    </div>
  );
}
