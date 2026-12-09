import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "이용약관 | 제이피 디자인", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="이용약관" updated="2026년 12월 9일">
      <h2>제1조 (목적)</h2>
      <p>이 약관은 {company.name}(이하 &quot;회사&quot;)가 운영하는 홈페이지(이하 &quot;홈페이지&quot;)를 이용하는 조건과 절차를 정합니다.</p>

      <h2>제2조 (홈페이지의 성격)</h2>
      <p>홈페이지는 회사의 시공 분야와 시공 사례를 안내하고 견적문의를 받기 위한 곳입니다. 홈페이지에서 직접 계약이나 결제가 이루어지지 않으며, 시공 내용과 금액은 상담을 거쳐 별도로 정합니다.</p>

      <h2>제3조 (게시 정보)</h2>
      <p>시공사진은 회사가 진행한 현장의 사진입니다. 시공 결과는 현장 조건과 자재에 따라 달라질 수 있습니다.</p>

      <h2>제4조 (저작권)</h2>
      <p>홈페이지에 게시된 사진과 글의 저작권은 회사 또는 원저작자에게 있습니다. 회사의 허락 없이 복제하거나 다른 곳에 게시할 수 없습니다.</p>

      <h2>제5조 (이용자의 의무)</h2>
      <p>이용자는 견적문의를 할 때 다른 사람의 정보를 도용하거나 사실과 다른 내용을 입력해서는 안 됩니다.</p>

      <h2>제6조 (약관의 변경)</h2>
      <p>회사는 필요한 경우 이 약관을 변경할 수 있으며, 변경 내용은 시행 7일 전부터 홈페이지에 공지합니다.</p>

      <h2>제7조 (문의)</h2>
      <p>
        약관에 관한 문의는 대표번호 {company.phone}로 해 주시기 바랍니다.
      </p>
    </LegalPage>
  );
}
