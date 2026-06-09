"use client";

import PageHeader from "@/components/PageHeader";
import { useTranslations } from "@/components/LocaleProvider";

export default function SearchPageHeader() {
  const t = useTranslations();
  return <PageHeader title={t.search.title} subtitle={t.search.subtitle} />;
}
