import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { SubServiceDetailClient } from "@/components/services/SubServiceDetailClient";

export default async function SubServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}) {
  const { slug, subSlug } = await params;

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <SubServiceDetailClient parentSlug={slug} subSlug={subSlug} />
      </main>
      <Footer />
    </div>
  );
}

