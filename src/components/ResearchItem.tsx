import Link from "next/link";

type Props = {
  slug: string;
  title: string;
  date: string;
};

export default function ResearchItem({ slug, title, date }: Props) {
  return (
    <Link
      href={`/research/${slug}`}
      className="
        col-span-2 col-start-1 row-span-3
        md:col-span-3 lg:col-span-4 3xl:col-span-8
        text-white"
    >
      <h2
        className="page-semi-title-font font-[500] opacity-90
        text-[34px] leading-[40px] 
        3xl:text-[60px] 3xl:leading-[80px]"
      >
        {title}
      </h2>
      <span className="page-date-size">{date}</span>
    </Link>
  );
}
