import useIsMobile from "../hooks/useIsMobile"

type changeTheme = {
    isDark: boolean;
}

function ToTop({ isDark }: changeTheme) {

    const isMobile = useIsMobile();

    return (
        <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
            ${isMobile? "bottom-[32px]" : ""}
            absolute bottom-0 right-0 m-[calc(0.4vw+0.6rem)] h-auto w-auto flex flex-col items-center justify-start rounded-full`}>
            <i className='bx bx-caret-up-circle text-[calc(1.2vw+1.8rem)] cursor-pointer hover-orange'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}></i> 
        </div>
    )
}

export default ToTop
