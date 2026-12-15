import { supplyPages } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import SupplyPageView from "@/components/SupplyPageView";

const page = supplyPages.find((p) => p.path === "/borehole-drilling")!;
export const metadata = pageMeta(page.path, page.title, page.description);

export default function Page() {
  return <SupplyPageView page={page} />;
}
