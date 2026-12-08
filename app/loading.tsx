import Image from "next/image";

const Loading = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12 min-h-[80vh] flex flex-col items-center justify-center">
      <Image width={48} height={48} src="/icons/loading.svg" alt="load" className="animate-spin" />
      <p className="mt-4 text-xs text-center font-medium text-muted-foreground tracking-wide uppercase">Loading...</p>
    </div>
  );
};

export default Loading;
