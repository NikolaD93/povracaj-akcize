import type { Metadata } from "next";
import { Container, Grid, SectionHead, PostCard, Faq, CtaBand } from "@/components/ui";
import { getAllPosts } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: { absolute: "Vodiči o povraćaju akcize | Transport i REF-T" },
  description:
    "Praktični vodiči za prevoznike o obračunu refakcije akcize, pripremi REF-T i evidenciji računa za gorivo.",
  alternates: { canonical: "/blog/" },
};

// Blog content is edited directly in Sanity. Render on request so publish/delete
// actions are visible immediately without a frontend rebuild.
export const dynamic = "force-dynamic";

const FAQ_ITEMS = [
  {
    q: "Da li je račun za gorivo dovoljan?",
    a: "Nije. Treba proveriti pravni osnov prevoza, vozilo, plaćanje i dokaz da je gorivo upotrebljeno u kvalifikovanoj transportnoj nameni.",
  },
  {
    q: "Da li je 37,02 dinara iznos povraćaja za svaki litar?",
    a: "Ne. U propisu taj broj može označavati iznos do kojeg se akciza umanjuje; refakcija je razlika koja zavisi od tadašnje akcize i datuma kupovine.",
  },
  {
    q: "Kada je najranije moguće podneti zahtev?",
    a: "REF-T se za transportnu namenu podnosi elektronski najranije 20 dana po isteku kvartala u kojem je gorivo nabavljeno.",
  },
];

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <Container className="py-14">
      <SectionHead
        eyebrow="Blog"
        as="h1"
        title="Vodiči o povraćaju akcize"
        lead="Tematski članci dopunjuju glavne stranice o pravu, dokumentaciji i obračunu. Za konkretnu firmu uvek proverite važeći propis."
      />

      <Grid cols={3}>
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            href={`/blog/${post.slug}/`}
            imageUrl={post.coverImageUrl}
            imageAlt={post.coverImageAlt}
            category={post.category}
            title={post.title}
            excerpt={post.excerpt}
          />
        ))}
      </Grid>

      <div className="mb-6 mt-14">
        <h2>Česta pitanja</h2>
      </div>
      <Faq items={FAQ_ITEMS} />

      <CtaBand
        title="Proverite da li ispunjavate uslove"
        text="Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune."
        buttonLabel="Pošaljite upit"
        buttonHref="/kontakt/"
        className="mb-2 mt-10"
      />
    </Container>
  );
}
