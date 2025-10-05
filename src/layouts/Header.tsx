import { useRef, useState, type SetStateAction } from "react";
import Socials from "../components/Socials"
import Theme from "../components/Theme"
import useIsMobile from "../hooks/useIsMobile";

type changeTheme = {
    isDark: boolean;
    setIsDark: React.Dispatch<SetStateAction<boolean>>;
}

function Header({ isDark, setIsDark}: changeTheme) {

    const headerRef = useRef<HTMLDivElement>(null);

    const isMobile = useIsMobile();

    const [isVisible, setIsVisible] = useState(false);

    const handleHeader = () => {
        setIsVisible((prev) => !prev);
    }

    return (       
        <div ref={headerRef} className={`${isDark? "bg-[var(--dark-color)] border-[var(--light-color)]" : "bg-[var(--light-color)] border-[var(--dark-color)]"}
            ${isVisible? "p-[calc(0.2vw+0.3rem)]" : ""}
            ${isMobile? "py-[calc(0.4vw+0.6rem)]" : ""}
            h-auto w-full flex flex-row items-center justify-start border-b-2 relative z-2`}>
            {isVisible && <>
                <div className="">
                    <Socials isDark={isDark}/>
                </div>
                <div className=" ml-auto">
                    <Theme isDark={isDark} setIsDark={setIsDark}/>
                </div>
            </>}
            <div className={`${isMobile? "bottom-[-26px]" : "bottom-[-32px]"} absolute left-0 flex flex-col items-center justify-center`}>
                <i className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
                    text-[calc(0.8vw+1.2rem)] hover-orange 
                    ${isVisible? "bx bx-caret-up-square" : "bx bx-caret-down-square"} cursor-pointer`}  onClick={handleHeader}></i> 
            </div>
        </div>    
    )
}

export default Header
