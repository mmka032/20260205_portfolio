export const Skills = () => {
    return (
        <div className="
            flex flex-col 
            acodion-inner 
            gap-10 lg:gap-25"
        >
        
        {/* Design */}
        <section>
            <h4 className="
            skills-title 
            lg:mt-3
            mb-1 lg:mb-3"
            >
                Design
            </h4>

            <p className="text">
            UI / UX を意識し、目的やゴールにしっかり沿ったデザインを心がけています。<br/>
            コーポレートサイトやLP、バナーなどの制作を中心に、ロゴ制作や簡単な画像加工にも対応可能です。<br/>
            また、スマートフォンUIの設計経験もあり、文化祭アプリではワイヤーフレーム制作を担当しました。
            </p>

            <p className="
            text-sm skills-name text-sub mt-3 lg:mt-6
            border-b border-(--color-line) pb-10 lg:pb-13
            ">
            Figma / Photoshop / Illustrator
            </p>
        </section>

        {/* Front End */}
        <section>
            <h4 className="skills-title mb-1 lg:mb-3">Front End</h4>

            <p className="text">
            基本的なコーディング作業が可能で、レスポンシブ対応にも対応しています。<br/>
            最近は Next.js・React・Tailwind CSS を用いた制作をメインとしており、<br/>
            誰から見ても理解しやすいコードを書くことを意識しています。
            </p>

            <p className="text-sm skills-name text-sub mt-3 lg:mt-6 leading-loose">
            HTML・CSS / JavaScript / React・Next.js / TypeScript / Tailwind CSS / Node.js
            </p>
        </section>

        </div>
    );
};
