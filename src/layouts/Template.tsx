import { useState } from "react"
import Header from "./Header"
import Company from "../animations/Company";
import NewsFrameCol from "../components/NewsFrameCol";
import NewsFrameRow from "../components/NewsFrameRow";
import useIsMobile from "../hooks/useIsMobile";
import SenateImg from "../assets/imgs/corruption-senate.jpg"
import Footer from "./Footer";
import ToTop from "../components/ToTop";

function Template() {

    const [isDark, setIsDark] = useState(false);

    const isMobile = useIsMobile();

    return (
        <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
            h-full w-full flex flex-col items-center justify-start p-[calc(0.4vw+0.6rem)] pt-0`}>        
            <Header isDark={isDark} setIsDark={setIsDark}/>
            <Company />
            <div className={`${isDark? "text-[var(--light-color)] border-[var(--light-color)]" : "text-[var(--dark-color)] border-[var(--dark-color)]"}
                h-auto w-full flex flex-row items-center justify-start border-y-2 m-[calc(0.2vw+0.3rem)]`}>
                <span className={`text-[calc(0.4vw+0.6rem)] p-[calc(0.2vw+0.3rem)] cursor-pointer hover-orange`}>Sunday, October 25, 2025</span>
            </div>
            <div className={`${isDark? "text-[var(--light-color)] bg-[var(--dark-color)]" : "text-[var(--dark-color)] bg-[var(--light-color)]"}
                h-auto w-full flex flex-col items-start justify-start flex-wrap`}>
                <div className={`h-auto w-full flex flex-col items-start justify-start`}>
                    <NewsFrameRow 
                        image={
                            <img src={SenateImg} className="black-white" ></img>
                        } 
                        title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                        date={"Oct. 4, 2025"} 
                        info={
                            `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                            In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a show-cause order due to substandard projects.
                            However, due to unavailability of necessary documents and conflicts with other hearings, Lacson said they cancelled the probe until further notice. “To maximize the discussions, I checked with the DOJ (Department of Justice) if the supposed ‘tell-all’ affidavit/s of the 
                            Discayas were already available ... `
                        }
                        isDark={isDark} 
                    />
                    <div className={`${isMobile? "flex-wrap" : ""}
                        flex flex-row items-center justify-around gap-[calc(0.4vw+0.6rem)]`}>
                        <NewsFrameCol 
                            image={
                                <img src={""} className=""></img>
                            } 
                            title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                            date={"Oct. 4, 2025"} 
                            info={
                                `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                            } 
                            isDark={isDark} 
                        />
                        <NewsFrameCol 
                            image={
                                <img src={""} className=""></img>
                            } 
                            title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                            date={"Oct. 4, 2025"} 
                            info={
                                `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                            } 
                            isDark={isDark} 
                        />
                    </div>
                    <div className={`${isMobile? "flex-wrap" : ""}
                        flex flex-row-reverse items-center justify-around gap-[calc(0.4vw+0.6rem)]`}>
                        <div className="flex flex-row items-center justify-center flex-wrap gap-[calc(0.4vw+0.6rem)] py-[calc(0.4vw+0.6rem)]">
                            <NewsFrameRow 
                                image={
                                    <img src={SenateImg} className="black-white"></img>
                                } 
                                title={""} 
                                date={""} 
                                info={""} 
                                isDark={isDark} 
                            />
                            <NewsFrameRow 
                                image={
                                    <img src={""} className=""></img>
                                } 
                                title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                                date={"Oct. 4, 2025"} 
                                info={
                                    `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                    In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                } 
                                isDark={isDark} 
                            />
                            <NewsFrameRow 
                                image={
                                    <img src={SenateImg} className="black-white"></img>
                                } 
                                title={""} 
                                date={""} 
                                info={""} 
                                isDark={isDark} 
                            />
                            <NewsFrameRow 
                                image={
                                    <img src={""} className=""></img>
                                } 
                                title={""} 
                                date={""} 
                                info={
                                    `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                    In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                } 
                                isDark={isDark} 
                            />
                        </div>
                        <div className={`${isMobile? "flex-wrap" : ""}
                            flex flex-row items-center justify-start gap-[calc(0.4vw+0.6rem)]`}>
                            <div className="flex flex-col items-center justify-start">
                                <NewsFrameCol 
                                    image={
                                        <img src={""} className=""></img>
                                    } 
                                    title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                                    date={"Oct. 4, 2025"} 
                                    info={
                                        `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                        In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                    } 
                                    isDark={isDark} 
                                />
                                <NewsFrameCol 
                                    image={
                                        <img src={""} className=""></img>
                                    } 
                                    title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                                    date={"Oct. 4, 2025"} 
                                    info={
                                        `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                        In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                    } 
                                    isDark={isDark} 
                                />
                            </div>
                            <div className={`${isMobile? "flex-wrap" : ""}
                                flex flex-col items-center justify-start`}>
                                <NewsFrameCol 
                                    image={
                                        <img src={""} className=""></img>
                                    } 
                                    title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                                    date={"Oct. 4, 2025"} 
                                    info={
                                        `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                        In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                    } 
                                    isDark={isDark} 
                                />
                                <NewsFrameCol 
                                    image={
                                        <img src={""} className=""></img>
                                    } 
                                    title={"Senate suspends blue ribbon probe on flood control anomalies"} 
                                    date={"Oct. 4, 2025"} 
                                    info={
                                        `MANILA, Philippines – The Senate has suspended its blue ribbon committee hearings on the anomalies surrounding the Department of Public Works and Highways’ (DPWH) flood control projects, committee chairperson Senator Panfilo “Ping” Lacson told Rappler on Saturday, October 4.
                                        In a message, Lacson said he had initially scheduled a hearing on October 8, upon Senator JV Ejercito’s request to summon former DPWH Mimaropa regional director Gerald Pacanan. The said DPWH official was given a ...`
                                    } 
                                    isDark={isDark} 
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`h-auto w-full relative flex flex-col items-center justify-start`}>
                <Footer isDark={isDark}/>
                <ToTop isDark={isDark}/>
            </div>
        </div>
    )
}   

export default Template
