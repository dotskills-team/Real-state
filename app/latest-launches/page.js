import { PageShell, Split } from "@/components/PageShell";

export const metadata = { title: "Latest Launches | Bismillah Golden Homes" };

export default function Page() {
  return (
    <PageShell eyebrow="Latest Launches" title="Our newest destinations" image="/dhaka/gulshan.jpg"
      intro="Be the first to explore Bismillah Golden Homes’ newest residential and lifestyle destinations.">
      <Split title="Takaya" image="/dhaka/laila-tower.jpg"
        text="A modern take on takiya, the desert havens built with welcome and care. Families flourish, neighbours connect, and a true sense of belonging takes shape. Handover Q4 2027, Motor City, Dubai." />
      <Split flip title="Mirdad" image="/dhaka/awr-u-tower.jpg"
        text="Where life unfolds, dreams take shape and new possibilities grow. A community for those who seek balance and belonging. Handover Q4 2028, Motor City, Dubai." />
    </PageShell>
  );
}
