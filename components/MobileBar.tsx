import Icon from "./Icon";
import { company } from "@/lib/site";

export default function MobileBar({ home = true }: { home?: boolean }) {
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 h-16 border-t border-line bg-white text-[13px] font-semibold">
      <a href={`tel:${company.tel}`} className="flex flex-col items-center justify-center gap-1 bg-primary text-white">
        <Icon name="phone" size={20} />
        전화 상담
      </a>
      <a href={`${home ? "" : "/"}#quote`} className="flex flex-col items-center justify-center gap-1 text-ink">
        <Icon name="file-text" size={20} />
        견적문의
      </a>
    </div>
  );
}
