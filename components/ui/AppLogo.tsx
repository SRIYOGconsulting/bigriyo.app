import Image from "next/image";
import Link from "next/link";

interface AppLogoProps {
  fullName: boolean;
}

const AppLogo: React.FC<AppLogoProps> = ({ fullName }) => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="relative w-10 h-10 md:w-12 md:h-12">
        <Image
          fill
          src="/home/logo.webp"
          alt="BIGRIYO Logo"
          sizes="(max-width: 768px) 124px, 196px"
          className="object-contain bg-primary/10 rounded"
        />
      </div>

      <div className="flex flex-col justify-between">
        <h5 className="text-lg md:text-xl font-bold">BIGRIYO</h5>
        {fullName && <h3 className="md:text-lg font-medium text-muted-foreground">Professional Repairing Services</h3>}
      </div>
    </Link>
  );
};

export default AppLogo;
