import React from 'react'

type changeTheme = {
    isDark: boolean;
    setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}

function Theme({isDark, setIsDark}: changeTheme) {
    const handleTheme = () => {
        if(isDark == false){
            setIsDark(true)
        }
        else{
            setIsDark(false)
        }
    }

    return (
        <div title='Change Theme' className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"} 
            flex flex-col items-center justify-center cursor-pointer rounded-full h-calc(0.6vw+0.4rem) w-calc(0.6vw+0.4rem)
            hover:text-[var(--orange-color)] transition-colors ease-in-out`} onClick={handleTheme}>
            <div className={`flex flex-col items-center justify-center rounded-full p-[0.6vw+0.4rem]`}>
                <i className={`${isDark? "bx bx-moon text-[var(--bg-color)]" : "bx bx-sun text-[var(--text-color)]"} 
                    text-[calc(0.6vw+0.8rem)] hover:text-[var(--text-color)]`}></i>
            </div>
        </div>
    ) 
}

export default Theme
