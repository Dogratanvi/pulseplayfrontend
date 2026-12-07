import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CaseStudyDetailClient } from "@/components/case-studies/CaseStudyDetailClient";

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <CaseStudyDetailClient slug={slug} />
      </main>
      <Footer />
    </div>
  );
}

