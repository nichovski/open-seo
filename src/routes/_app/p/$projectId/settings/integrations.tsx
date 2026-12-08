import { queryClient } from "@/client/tanstack-db/queryClient";
import { googleConnectionOptions } from "@/client/features/integrations/googleProviders";
import { createFileRoute } from "@tanstack/react-router";
import { GoogleConnectionCard } from "@/client/features/integrations/GoogleConnectionCard";
import { CrawlerAccessSettings } from "@/client/features/settings/CrawlerAccessSettings";
import { EmbedSettings } from "@/client/features/embeds/EmbedSettings";
import { IndexNowSettings } from "@/client/features/settings/IndexNowSettings";
import { PageDuelConnectionCard } from "@/client/features/integrations/pageduel/PageDuelConnectionCard";

export const Route = createFileRoute(
  "/_app/p/$projectId/settings/integrations",
)({
  loader: ({ params }) => {
    // Start both database checks on link intent without holding up navigation.
    void queryClient.prefetchQuery(
      googleConnectionOptions("gsc", params.projectId),
    );
    void queryClient.prefetchQuery(
      googleConnectionOptions("ga4", params.projectId),
    );
  },
  component: ProjectIntegrationsRoute,
});

function ProjectIntegrationsRoute() {
  const { projectId } = Route.useParams();

  return (
    <>
      {/* The ids are the targets old #search-console / #google-analytics deep
          links are redirected to from the settings index. Each card's title
          names its integration, so the sections carry no heading. */}
      <div className="o-ws-pair">
        <section id="search-console" className="o-ws-anchor">
          <GoogleConnectionCard provider="gsc" projectId={projectId} />
        </section>
        <section id="google-analytics" className="o-ws-anchor">
          <GoogleConnectionCard provider="ga4" projectId={projectId} />
        </section>
      </div>

      <section id="pageduel" className="scroll-mt-6">
        <PageDuelConnectionCard projectId={projectId} />
      </section>

      <EmbedSettings projectId={projectId} />

      <IndexNowSettings projectId={projectId} />

      <CrawlerAccessSettings projectId={projectId} />
    </>
  );
}
