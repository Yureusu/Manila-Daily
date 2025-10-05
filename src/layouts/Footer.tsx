
type changeTheme = {
    isDark: boolean;
}

function Footer({ isDark }: changeTheme) {
    return (
        <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)] border-[var(--light-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)] border-[var(--dark-color)]"}
            h-[300px] w-full flex flex-col items-center justify-center border-t-2 p-[calc(0.3vw+0.5rem)]`}>
            <div className="flex-1 flex flex-col items-center justify-center gap-[calc(0.4vw+0.6rem)]">
                <span>Join Our Newsetters</span>
                <div className="flex flex-row items-center justify-start w-[calc(12.2vw+12.8rem)]">
                    <input type="email" placeholder="Email"
                    className={`${isDark? "border-[var(--light-color)]" : "border-[var(--dark-color)]"}
                        flex-3 outline-none border-2 p-[calc(0.2vw+0.4rem)] text-[calc(0.4vw+0.6rem)]`}/>
                    <span className={`${isDark? "text-[var(--dark-color)] bg-[var(--light-color)]" : "text-[var(--light-color)] bg-[var(--dark-color)]"}
                        h-full px-[calc(0.4vw+0.6rem)] text-[calc(0.4vw+0.6rem)] flex flex-row items-center justify-center cursor-pointer hover:text-[var(--orange-color)]`}>Register</span>
                </div>
            </div>
            <span className="text-[calc(0.4vw+0.6rem)]">© 2025 Manila Daily The Nation's Leading Newspaper.</span>
            <span className="text-[calc(0.4vw+0.6rem)]">All Rights Reserved.</span>
        </div>
    )
}

export default Footer
