import Image from "next/image";
import Link from "next/link";

interface AppLogoProps {
  className: string;
}

const AppLogo: React.FC<AppLogoProps> = ({ className }) => {
  return (
    <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
      <div className="relative w-10 h-10 md:w-12 md:h-12">
        <Image
          fill
          src="/home/logo.webp"
          alt="BIGRIYO Logo"
          sizes="(max-width: 768px) 124px, 196px"
          className="object-contain bg-primary/10 rounded"
        />
      </div>
      <h5 className={`${className} font-bold tracking-wide`}>BIGRIYO</h5>
    </Link>
  );
};

export default AppLogo;
