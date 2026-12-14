import Link from "next/link";

interface SuggestionProps {
  heading: string;
  desc: string;
  href: string;
  action: string;
}

const Suggestion: React.FC<SuggestionProps> = ({ heading, desc, href, action }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-8 p-4 lg:p-6 mt-4 lg:mt-12 rounded-lg bg-secondary text-secondary-foreground">
      <div className="space-y-2 text-center md:text-left">
        <h3 className="text-xl md:text-2xl font-semibold">{heading}</h3>
        <p className="text-sm md:text-base leading-relaxed">{desc}</p>
      </div>
      <Link
        href={href}
        className="bg-muted/50 shrink-0 border md:border-2 font-semibold px-4 py-2 rounded-full text-sm hover:bg-primary hover:border-primary">
        {action}
      </Link>
    </div>
  );
};

export default Suggestion;
