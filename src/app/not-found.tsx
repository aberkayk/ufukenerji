import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center gap-6 bg-[#06130b] text-white">
      <p className="text-8xl font-extrabold text-[#7ddc6b]">404</p>
      <h1 className="text-2xl font-bold">Sayfa Bulunamadı</h1>
      <Link
        className="rounded-full bg-[#7ddc6b] text-[#06130b] font-semibold px-7 py-3 hover:bg-white"
        href="/"
      >
        Ana Sayfa
      </Link>
    </div>
  );
}
