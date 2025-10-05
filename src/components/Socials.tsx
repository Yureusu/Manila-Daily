import { useState } from "react"

type changeTheme = {
    isDark: boolean;
}

function Socials({ isDark } : changeTheme) {

    const [isActive, setIsActive] = useState(false);

    const handleSocials = () => {
        setIsActive((prev) => !prev)
    }

    return (
        <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
            h-auto w-auto text-[var(--dark-color)] cursor-pointer 
            flex flex-row items-center justify-center gap-[calc(0.4vw+0.6rem)]`}>
            <span className={`text-[calc(0.4vw+0.6rem)]
                hover-orange`}>Follow us</span>
            <i className="fa-solid fa-chevron-right text-[calc(0.4vw+0.5rem)] hover-orange"
                onClick={handleSocials}></i>
            {isActive && <div className={`flex flex-row items-center justify-center gap-[calc(0.2vw+0.4rem)]`}>
                <i className={`text-[calc(0.8vw+1rem)]
                    bxl bx-facebook-circle hover-orange`}></i> 
                <i className={`text-[calc(0.8vw+1rem)]
                    bxl bx-github hover-orange`}></i> 
            </div>}
        </div>  
    )
}

export default Socials
