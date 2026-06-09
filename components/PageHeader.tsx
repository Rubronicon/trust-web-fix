"use client";

export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8 animate-fade-in">
      <h1 className="mb-2 text-2xl font-bold text-trust-900">{title}</h1>
      <p className="text-trust-600">{subtitle}</p>
    </div>
  );
}
