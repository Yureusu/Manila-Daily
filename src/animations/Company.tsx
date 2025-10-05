import Icon from "../assets/ui/web-icon.png"

function Company() {
    return (
        <div className={`
            flex flex-row items-center justify-center gap-[calc(0.4vw+0.6rem)] p-[calc(0.4vw+0.6rem)] mb-[-12px]`}> 
            <span className="unifraktur font-heather text-[calc(2.8vw+2.2rem)]">Manila</span>
            <img src={Icon} className="h-[calc(1.6vw+2.4rem)] w-[calc(1.6vw+2.4rem)] cursor-pointer"/>
            <span className="unifraktur font-soulside text-[calc(2.8vw+2.2rem)]">Daily</span>
        </div>
    )
}

export default Company
