import LearnCenter from "@/components/learn/learn-center";
import { ContactCTA } from "@/components/public";
import { metadata as meta, JsonLd, graph, breadcrumbNode } from "@/lib/seo";

export const metadata = meta(
  "Learn how home electricity works",
  "Interactive lessons for homeowners: follow the power through a house, see why breakers trip, what GFCI and AFCI do, and what appliances cost to run. From Pacific Plains Electric in Orange County.",
  "/learn",
);

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode([{ name: "Learn", path: "/learn" }]))} />
      <LearnCenter />
      <ContactCTA />
    </>
  );
}
