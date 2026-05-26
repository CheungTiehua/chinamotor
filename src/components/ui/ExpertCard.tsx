"use client";

import { Expert } from "@/lib/types";
import { useT } from "@/lib/i18n/LanguageContext";

interface ExpertCardProps {
  expert: Expert;
}

export default function ExpertCard({ expert }: ExpertCardProps) {
  const { t } = useT();

  return (
    <div
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-gray-100"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-brand-accent text-white flex items-center justify-center text-lg font-bold shrink-0">
          {expert.initials}
        </div>
        <div>
          <h3 className="font-semibold text-brand-dark">{expert.name}</h3>
          <p className="text-xs text-gray-500">{expert.region}</p>
        </div>
      </div>
      <p className="text-sm text-brand-body mb-3 leading-relaxed">
        {expert.specialization}
      </p>
      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
        <span className="flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A438A">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="font-semibold text-brand-dark">{expert.rating}</span>
          <span>/ 10</span>
        </span>
        <span>{expert.years_experience} {t("experts.years")}</span>
      </div>
    </div>
  );
}
