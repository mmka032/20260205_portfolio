"use client";

import { useState } from "react";
import { Accordion } from "../ui/Accodion";
import { Skills } from "../ui/Skills";
import { DesignPolicy } from "../ui/DesignPolicy";

export default function AboutMe() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
};

    return (
        <div id="about-me" className="section">
            <div className="container">
                <div className="flex flex-col section-gap">
                    <h1 className="title">About Me</h1>
                    <div className="content">
                        <div className="flex flex-col">
                            {/* image + text */}
                            <div className="
                                flex flex-col 
                                gap-5 md:gap-15
                                sm:flex-row sm:items-center sm:justify-between
                            ">
                                {/* image */}
                                <img src="/about-me-image.png" alt="About Me" className="about-image"/>

                                {/* text */}
                                <div className="max-w-75 lg:max-w-130">
                                    <h2 className="name heading-sub mb-0.5 lg:mb-1">
                                        みしま ももか
                                    </h2>

                                    <span className="text-lg text-lg-leading-loose text-sub">
                                        人の言葉を拾って、形にする
                                    </span>

                                    <p className="text mt-5 lg:mt-9">
                                        中学生の頃からIT分野に興味を持ち、<br className="hidden lg:block" />
                                        学校入学後にWebデザインと出会い、日常の会話や<br className="hidden lg:block" />
                                        何気ない言葉をUIへ落とし込む制作を経験。
                                    </p>

                                    <p className="text mt-4 lg:mt-5.5">
                                        また、起業経験を通して講師の方とポスター制作にも<br className="hidden lg:block" />
                                        携わり、想いを形にするデザインの大切さを実感しました。
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Accodion */}
                    {/* Design Policy */}
                    <div>
                        <Accordion
                        items={[
                            {
                            index: "01",
                            title: "Design Policy",
                            content: <DesignPolicy />,
                            },
                        ]}
                    />

                    {/* Skills */}
                    <Accordion
                        items={[
                            {
                            index: "02",
                            title: "Skills",
                            content: <Skills />,
                            },
                        ]}
                    />
                    </div>
                </div>
            </div>
        </div>  
    );
}