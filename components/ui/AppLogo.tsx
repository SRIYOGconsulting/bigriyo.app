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
        className="w-10 md:w-12 object-contain"
      />
      <h3 className={`${className} font-bold`}>BIGRIYO</h3>
    </Link>
  );
};

export default AppLogo;
