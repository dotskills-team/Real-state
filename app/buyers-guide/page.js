import { PageShell, Cards } from "@/components/PageShell";

export const metadata = { title: "Buyer’s Guide | Bismillah Golden Homes" };

export default function Page() {
  return (
    <PageShell eyebrow="Buyer’s Guide" title="Everything you need to buy with confidence" image="/dhaka/laila-tower.jpg"
      intro="A clear, step-by-step path from your first enquiry to receiving your keys.">
      <Cards items={[
        { meta: "Step 1", title: "Choose your home", text: "Browse available units, compare communities and shortlist the homes that fit your plans and budget." },
        { meta: "Step 2", title: "Reserve", text: "Speak with our team, book a viewing and secure your unit with a reservation." },
        { meta: "Step 3", title: "Sign & pay", text: "Complete the sales agreement and follow a transparent payment plan linked to construction milestones." },
        { meta: "Step 4", title: "Handover", text: "Inspect your home, complete registration and receive your keys." },
      ]} />
    </PageShell>
  );
}
