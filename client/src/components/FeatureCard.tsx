interface FeatureCardProps {
  title: string;
  description: string;
  tag?: string;
}

export default function FeatureCard({ title, description, tag }: FeatureCardProps) {
  return (
    <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-6">
      {tag && (
        <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-[#41594A]">
          {tag}
        </span>
      )}
      <h3 className="mt-2 font-medium text-[#1C1B19]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4A4640]">{description}</p>
    </div>
  );
}
