import Image from "next/image";

export default function GNB() {
  return (
    <header className="h-[60px] w-full  border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-full max-w-[1200px] items-center px-4 min-[744px]:px-6 min-[1248px]:px-0">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a태그사용 */}
        <a href="/" aria-label="홈으로 이동">
          <Image
            src="/images/Size=Large.svg"
            alt="do it;"
            width={151}
            height={40}
            className="hidden min-[744px]:block"
          />
          <Image
            src="/images/Size=Small.svg"
            alt="do it;"
            width={71}
            height={40}
            className="block min-[744px]:hidden"
          />
        </a>
      </div>
    </header>
  );
}
