export const DesignPolicy = () => {
    return (
        <section className="
                flex flex-col 
                acodion-inner 
                gap-16 lg:gap-25
            ">
            {/* 01 ポリシー */}
            <div className="border-b border-(--color-line) pb-12 lg:pb-13">
                {/* ① メイン */}
                <p className="
                    design-policy-title
                    heading-sub
                    mb-2 lg:mt-3
                    leading-loose
                    pl-[1.5em] -indent-[1.5em]
                    sm:pl-0 sm:indent-0
                ">
                ① 迷わせないことを、最優先に考える。
                </p>

                <div className="pl-6.5 lg:pl-9">
                     {/* ② 問い */}
                    <p className="text-sm questions text-sub leading-loose">
                        なぜ「迷わせない設計」を大切にしているのか
                    </p>

                    {/* ③ テキスト */}
                    <p className="text mt-4 lg:mt-6">
                        相手の負荷を下げ、説明しなくても意図が伝わる状態を目指しています。<br />
                        自己満足ではなく、「迷わず判断できるか」を基準に設計します。
                    </p>
                </div>
            </div>

            {/* 02 ポリシー */}
            <div className="border-b border-(--color-line) pb-10 lg:pb-13">
                {/* ① メイン */}
                <p className="
                    design-policy-title
                    heading-sub
                    mb-2 lg:mt-3
                    leading-loose
                    pl-[1.5em] -indent-[1.5em]
                    sm:pl-0 sm:indent-0
                ">
                ② 感情の変化を、設計の起点にする。
                </p>

                <div className="pl-6.5 lg:pl-9">
                     {/* ② 問い */}
                    <p className="text-sm questions text-sub">
                        設計の判断は、どこから生まれていきているのか
                    </p>

                    {/* ③ テキスト */}
                    <p className="text mt-4 lg:mt-6">
                        一瞬で「離れたい」と感じた体験から、色や余白が感情に与える影響を学びました。<br />
                        ユーザーの感情が動く瞬間を起点に、設計へと落とし込みます。
                    </p>
                </div>
            </div>

            {/* 03 ポリシー */}
            <div className="pb-14 lg:pb-20">
                {/* ① メイン */}
                <p className="
                    design-policy-title
                    heading-sub
                    mb-2 lg:mt-3
                    leading-loose
                    pl-[1.5em] -indent-[1.5em]
                    sm:pl-0 sm:indent-0
                ">
                ③ 曖昧さを、構造に変える。
                </p>

                <div className="pl-6.5 lg:pl-9">
                     {/* ② 問い */}
                    <p className="text-sm questions text-sub">
                        デザインの中で、どんな役割を担っているか
                    </p>

                    {/* ③ テキスト */}
                    <p className="text mt-4 lg:mt-6">
                        ビジュアルの前に「何がわからないのか」を言語化し、想像を整理します。<br />
                        次に取る行動が自然に決まることが役割だと考えています。
                    </p>
                </div>
            </div>
        </section>
    );
};
