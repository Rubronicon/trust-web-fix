"use client";

export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8">
      <h1 className="section-title mb-2">{title}</h1>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
}
