import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "개인정보처리방침 | 제이피 디자인", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage title="개인정보처리방침" updated="2026년 12월 9일">
      <p className="mt-6">
        {company.name}(이하 &quot;회사&quot;)는 견적문의를 위해 받는 개인정보를 「개인정보 보호법」에 따라 처리하며, 그 내용을 아래와 같이 알립니다. 이 홈페이지는 회원가입 기능이 없습니다.
      </p>

      <h2>1. 수집하는 항목과 방법</h2>
      <ul>
        <li>항목: 이름, 연락처(필수), 이메일, 시공주소, 제목, 내용, 첨부파일(선택)</li>
        <li>방법: 홈페이지 견적문의 양식에 직접 입력한 내용이 이용자의 휴대폰 문자로 회사 대표번호({company.phone})에 전송됩니다. 홈페이지 서버에는 저장되지 않습니다.</li>
      </ul>

      <h2>2. 이용 목적</h2>
      <ul>
        <li>견적 상담과 문의 회신</li>
        <li>서비스 제공에 관한 계약 이행 및 요금정산</li>
      </ul>

      <h2>3. 보유 및 이용 기간</h2>
      <p>수집·이용 목적이 달성되면 지체 없이 파기합니다. 다만 관계 법령에 따라 보존해야 하는 정보는 해당 기간 동안 보관합니다.</p>

      <h2>4. 파기 방법</h2>
      <p>휴대폰 문자 등 전자 형태의 정보는 복구할 수 없는 방법으로 삭제하고, 종이에 기록된 정보는 분쇄하거나 소각합니다.</p>

      <h2>5. 제3자 제공 및 처리 위탁</h2>
      <p>회사는 이용자의 개인정보를 제3자에게 제공하거나 처리를 위탁하지 않습니다.</p>

      <h2>6. 이용자의 권리</h2>
      <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리정지를 요청할 수 있으며, 아래 연락처로 요청하시면 지체 없이 조치합니다.</p>

      <h2>7. 개인정보 보호책임자</h2>
      <ul>
        <li>성명: {company.ceo} (대표)</li>
        <li>연락처: {company.phone}</li>
      </ul>

      <h2>8. 고지 의무</h2>
      <p>이 방침의 내용이 바뀌는 경우 시행 7일 전부터 홈페이지 공지사항을 통해 알립니다.</p>
    </LegalPage>
  );
}
