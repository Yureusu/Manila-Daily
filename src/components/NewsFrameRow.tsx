import type { ReactNode } from "react"
import useIsMobile from "../hooks/useIsMobile";

type NewsProps = {
  image: ReactNode,
  title: string,
  date: string,
  info: string,
  isDark: boolean;
}

function NewsFrameRow({image, title, date, info, isDark} : NewsProps) {

    const isMobile = useIsMobile();

    return (
      <div className={`${isMobile? "flex-wrap" : ""}
        ${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
        h-auto w-auto flex flex-row items-start justify-start gap-[calc(0.4vw+0.6rem)]`}>
        {image}
        <div className="h-full flex flex-col items-start justify-around gap-[calc(0.4vw+0.6rem)]">
            <p className="text-[calc(0.6vw+1.2rem)] font-bold">{title}</p>
            <p className="text-[calc(0.4vw+0.6rem)]">{date}</p>
            <p className="text-[calc(0.4vw+0.6rem)]">{info}</p>
        </div>
      </div>
    )
}

export default NewsFrameRow
