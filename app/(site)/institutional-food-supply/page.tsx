import { supplyPages } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import SupplyPageView from "@/components/SupplyPageView";

const page = supplyPages.find((p) => p.path === "/institutional-food-supply")!;
export const metadata = pageMeta(page.path, page.title, page.description);

export default function Page() {
  return <SupplyPageView page={page} />;
}
