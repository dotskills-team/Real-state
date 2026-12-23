import { PageShell, Cards } from "@/components/PageShell";

export const metadata = { title: "Communities | Bismillah Golden Homes" };

export default function Page() {
  return (
    <PageShell eyebrow="Communities" title="Neighbourhoods built for living" image="/dhaka/banani.jpg"
      intro="From villas to towers, our communities are shaped around people, green space and everyday convenience.">
      <Cards items={[
        { title: "Motor City", meta: "Dubai", image: "/dhaka/motijheel-skyline.jpg", text: "A destination for motorsport, family living and green neighbourhoods, home to Takaya and Mirdad." },
        { title: "Green Community", meta: "Motor City", image: "/dhaka/banani-2.jpg", text: "Leafy streets, landscaped courtyards and spacious villas in a calm, established setting." },
        { title: "Uptown Motor City", meta: "Motor City", image: "/dhaka/navana-tower.jpg", text: "Contemporary apartments with retail and leisure close at hand." },
      ]} />
    </PageShell>
  );
}
