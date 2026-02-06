import { ProjectItem } from "../ui/ProjectItem";

export default function Projects() {
    return (
    <div id="projects" className="section">
        <div className="container">
            <div className="flex flex-col section-gap">
                <h1 className="title">Projects</h1>
                <div className="flex flex-col gap-20 lg:gap-40">
                        {/* Mivelle */}
                        <ProjectItem
                        title="Mivelle"
                        category="# Corporate Site"
                        description={
                            <>
                                ブランドの世界観と信頼感を大切にした、
                                <br/>
                                架空のコーポレートサイトです。
                            </>
                        }
                        image="/mivelle.png"
                        designUrl="
                        https://www.figma.com/design/RSAWfJtRf1jiqJgZfzmDvj/%E3%82%A2%E3%83%91%E3%83%AC%E3%83%AB%E3%82%B3%E3%83%BC%E3%83%9D%E3%83%AC%E3%83%BC%E3%83%88%E3%82%B5%E3%82%A4%E3%83%88?node-id=0-1&t=oVafH9ENPiZ8Wzpk-1"
                        />

                        {/* 有機野菜 定期便 LP */}
                        <ProjectItem
                        title="有機野菜 定期便 LP"
                        category="# Landing Page"
                        description={
                            <>
                                有機野菜の定期便サービスを想定した、
                                <br/>
                                ランディングページです。
                            </>
                        }
                        image="/lp.png"
                        designUrl="
                        https://www.figma.com/design/nTRgRJbkFqvTyZMZck0GLf/%E6%9C%80%E7%B5%82%E5%AF%A9%E6%9F%BB%E4%BC%9A---%E6%9C%89%E6%A9%9F%E9%87%8E%E8%8F%9CLP?node-id=0-1&t=vIUZyMtG79LtEiC4-1"
                        reverse
                        />

                        {/* Mivelle */}
                        <ProjectItem
                        title="Hair Salon BEAUTY"
                        category="# Banner Design"
                        description={
                            <>
                                街中に掲示されるポスターを想定した、
                                <br/>
                                ヘアサロンの広告バナーです。
                            </>
                        }
                        image="/banner.png"
                        />

                        {/* Newsletter */}
                        <ProjectItem
                        title="Newsletter"
                        category="# UI Design"
                        description={
                            <>
                                ゆるふわ系レディースアパレル向けのの
                                <br/>
                                ニュースレター登録UIです。
                            </>
                        }
                        image="/newsletter.png"
                        designUrl="
                        https://www.figma.com/design/UJyldZRsOfrhekbUoQdfok/newsletter?node-id=0-1&t=DbJtvNhV7Kr6yX56-1"
                        sourceUrl="https://github.com/mmka032/newsletter"
                        reverse
                        />

                        {/* V-fes App */}
                        <ProjectItem
                        title="V-fes App"
                        category="# UI Design"
                        description={
                            <>
                                文化祭を「探検する体験」に変える、
                                <br/>
                                来場者向け案内アプリです。
                            </>
                        }
                        image="/v-fes-app.png"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
