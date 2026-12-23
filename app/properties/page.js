import { PageShell } from "@/components/PageShell";
import PropertyBrowser from "@/components/PropertyBrowser";

export const metadata = { title: "Properties | Bismillah Golden Homes" };

export default function Page() {
  return (
    <PageShell eyebrow="Properties" title="Find your perfect property" image="/dhaka/gulshan.jpg"
      intro="Browse villas, flats, towers and more. Pick a category to filter instantly.">
      <PropertyBrowser />
    </PageShell>
  );
}
