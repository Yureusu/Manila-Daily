import type { ReactNode } from "react"

type NewsProps = {
  image: ReactNode,
  title: string,
  date: string,
  info: string,
  isDark: boolean;
}

function NewsFrameCol({image, title, date, info, isDark} : NewsProps) {
    return (
      <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
        flex flex-col items-start justify-start gap-[calc(0.4vw+0.6rem)]`}>
        {image}
        <p className="text-[calc(0.6vw+1.2rem)] font-bold">{title}</p>
        <p className="text-[calc(0.4vw+0.6rem)]">{date}</p>
        <p className="text-[calc(0.4vw+0.6rem)]">{info}</p>
      </div>
    )
}

export default NewsFrameCol
