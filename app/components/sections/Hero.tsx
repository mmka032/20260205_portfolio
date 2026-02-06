export default function Hero() {
    return (
        <div className="pb-16 lg:pb-30">
            <div className="container">
                <div className="content">
                    <div className="
                    flex flex-col
                    gap-8 
                    py-30 lg:py-45
                    sm:flex-row sm:justify-between sm:items-baseline-last
                    ">
                        {/* Hero */}
                        <h1 className="hero">
                            日常の中の言葉が、<br />
                            UIになる。
                        </h1>

                        <p
                            className="
                            hero-sub text-primary
                            sm:pl-6 md:pl-8 lg:pl-15
                            sm:border-l border-solid border-(--color-line)
                            "
                        >
                            何気ない会話が、<br />
                            デザインのきっかけに
                        </p>
                    </div>
                </div>
            </div>
            {/* テキストスライダー */}
            <div className="overflow-hidden">
                <div className="flex whitespace-nowrap gap-2 lg:gap-4 text-slide animate-text-loop">
                    <span>小さな気づきが、UIになる。</span>
                    <span>誰かの「声・想い」を、カタチに。</span>
                    <span>人とのやりとりから生まれるデザイン。</span>
                    <span>日常の中の小さな気づきや会話を、デザインへ。</span>

                    {/* ループ用に同じものをもう一回 */}
                    <span>小さな気づきが、UIになる。</span>
                    <span>誰かの「声・想い」を、カタチに。</span>
                    <span>人とのやりとりから生まれるデザイン。</span>
                    <span>日常の中の小さな気づきや会話を、デザインへ。</span>
                </div>
            </div>
        </div>
    );
}