
import LightboxImage from "./LightboxImage";

type FigureProps = {
  srcs: string;
  alts?: string;
  captions?: string;
  bgcolor?: string;
};

export default function FigureWithBgThreeCols({ srcs = "", alts = "", captions = "", bgcolor }: FigureProps) {
  const srcArray = srcs.split('&&&').filter((s): s is string => !!s);
  const altArray = alts?.split('&&&').filter((s): s is string => !!s);
  const captionArray = captions?.split('&&&').filter((s): s is string => !!s);
  return (
    <ul
      className="
        col-span-2 row-span-5
        md:col-span-4 md:col-start-2 md:row-span-2 
        lg:col-span-6 lg:col-start-2 lg:row-span-3
        3xl:col-span-12 3xl:col-start-3 3xl:row-span-4
        grid grid-cols-1 gap-x-[24px] gap-y-[30px]
        md:grid-cols-2 lg:grid-cols-2 3xl:grid-cols-2"
    >
      {srcArray.map((src, index) => (
        <li key={src}>
          <figure className="grid grid-cols-1 gap-y-[30px]">
            <div className="w-full h-[290px] lg:h-[450px] 3xl:h-[610] flex items-center justify-center">
              <LightboxImage
                src={src}
                alt={altArray[index] || ""}
                bgcolor={bgcolor}
                className="max-w-[95%] max-h-[95%] w-auto h-auto object-contain"
              />
            </div>

            {captionArray[index] && (
              <figcaption className="w-[50%] mx-auto text-(--text-caption-color) page-nav-size">
                {captionArray[index]}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
