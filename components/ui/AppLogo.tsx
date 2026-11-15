import Image from "next/image";
import Link from "next/link";

interface AppLogoProps {
  className: string;
}

const AppLogo: React.FC<AppLogoProps> = ({ className }) => {
  return (
    <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
      <Image
        src="/home/logo.webp"
        alt="BIGRIYO Logo"
        width={144}
        height={144}
        className="w-10 md:w-12 object-contain bg-primary/10 rounded"
      />
      <h5 className={`${className} font-bold tracking-wider`}>BIGRIYO</h5>
    </Link>
  );
};

export default AppLogo;
