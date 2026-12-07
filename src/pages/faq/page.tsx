import JsonLd from "@/components/base/JsonLd";
import Navbar from "@/pages/home/components/Navbar";
import FAQ from "@/pages/home/components/FAQ";
import Footer from "@/pages/home/components/Footer";
import { FAQS } from "@/mocks/faq";

const siteUrl = import.meta.env.VITE_SITE_URL || "https://example.com";

export default function FaqPage() {
  return (
    <main className="bg-background-50 text-foreground-950">
      <title>자주 묻는 질문 | 국제학교전문과외</title>
      <meta
        name="description"
        content="IB·AP·IGCSE·SAT 국제학교 전문과외의 수업 방식, 수업 과목, 비용, 성적 향상 결과까지 - 학부모님들이 자주 묻는 질문과 답변을 한곳에 모았습니다."
      />
      <meta
        name="keywords"
        content="국제학교 과외 비용, 국제학교 과외 문의, 국제학교 편입 과외, IB vs AP, 국제학교 온라인 과외, 국제학교 전문과외, SSAT 대비, MAP 테스트 대비, 국제학교 입학 인터뷰, 인천글로벌캠퍼스 입시, 해외 온라인스쿨 과외, IB AP 재채점, 국제학교 특목고 비교, 국제학교 적응, 정시 특례입학, IB 학점인정, 국제학교 학비, 국제학교 입학자격, 외국인학교 입학조건, 제주 국제학교 내국인 입학, 외국인학교 3년 거주요건, 국제학교 학비 순위, 브랭섬홀아시아 학비, AP 시험과목 선택, SAT 점수 환산, 디지털SAT 대비, 외국인학교 지원서류, 국제학교 입학 서류 준비, IB 디플로마 취득 조건, 국제학교 전학 절차, 학원 vs 과외 고민, 비대면 수업 질문, 해외 유학생 감소 고환율, 조기유학 국가별 비중 변화, 호주 유학 비중 증가, 2028학년도 수능 통합사회 통합과학, 비인가 국제학교, 비인가 국제학교 학력인정, 국제학교 인가 확인, 2027학년도 수능 성적표, 수능 성적표 배부일, 정시 원서접수, IB MYP 과외, IB TOK 에세이, IB 예상점수 산정, WASC 인증 국제학교, 국제학교 기숙사 생활"
      />
      <link rel="canonical" href={`${siteUrl}/faq`} />
      <meta property="og:title" content="자주 묻는 질문 | 국제학교전문과외" />
      <meta
        property="og:description"
        content="IB·AP·IGCSE·SAT 국제학교 전문과외의 수업 방식, 수업 과목, 비용, 성적 향상 결과까지 - 학부모님들이 자주 묻는 질문과 답변을 한곳에 모았습니다."
      />
      <meta property="og:url" content={`${siteUrl}/faq`} />
      <meta property="og:image" content="https://kukje-gwaoe.co.kr/og-image.jpg" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="국제학교전문과외" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="자주 묻는 질문 | 국제학교전문과외" />
      <meta
        name="twitter:description"
        content="IB·AP·IGCSE·SAT 국제학교 전문과외의 수업 방식, 수업 과목, 비용, 성적 향상 결과까지 - 학부모님들이 자주 묻는 질문과 답변을 한곳에 모았습니다."
      />
      <meta name="twitter:image" content="https://kukje-gwaoe.co.kr/og-image.jpg" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "국제학교 전문과외", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${siteUrl}/faq` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <Navbar />
      <section className="relative overflow-hidden bg-foreground-950 text-background-50 section-pad pt-32 pb-10 md:pt-40 md:pb-14">
        <div className="absolute inset-0 bg-polka opacity-80" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-3xl md:text-5xl text-primary-500">
            자주 묻는 질문
          </h1>
          <p className="mt-4 text-sm md:text-base text-background-200">
            궁금하신 점이 있다면 언제든지 문의해주세요
          </p>
        </div>
      </section>
      <FAQ />
      <Footer />
    </main>
  );
}
