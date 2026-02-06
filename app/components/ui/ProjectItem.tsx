import { Button } from "./Button";

type ProjectItemProps = {
    title: string;
    category?: string;
    description: React.ReactNode;
    image: string;
    reverse?: boolean;
    designUrl?: string;
    sourceUrl?: string;
};

export const ProjectItem = ({
    title,
    category,
    description,
    image,
    reverse = false,
    designUrl,
    sourceUrl,
}: ProjectItemProps) => {
    return (
        <section>
            <div className="content">
                {/* ① 外側：レイアウト制御 */}
                <div
                className="flex flex-col ">
                    {/* ② 内側：カード本体 */}
                    <div
                        className={`
                            mx-auto w-75
                            sm:w-auto sm:mx-0
                            sm:flex sm:flex-1
                            md:justify-between
                            sm:items-center
                            ${reverse ? "sm:flex-row-reverse" : ""}
                        `}
                    >
                        {/* Image */}
                        <div className="shrink-0">
                            <div
                            className="
                                project-image
                                shadow-[0_10px_30px_rgba(43,51,53,0.05)]
                                transition-transform duration-500 ease-out
                                hover:scale-[1.03]
                            "
                            >
                            <img
                                src={image}
                                alt={title}
                                className="w-full h-full object-cover"
                            />
                            </div>
                        </div>

                        {/* Text */}
                        <div className="flex flex-col lg:max-w-100">
                            <h2 className="project-title heading-sub mt-6 lg:mt-0 mb-1">
                            {title}
                            </h2>

                            {category && (
                            <p className="text-tiny text-sub mb-4 lg:mb-8">
                                {category}
                            </p>
                            )}

                            <p className="text leading-relaxed">
                            {description}
                            </p>

                            {(designUrl || sourceUrl) && (
                            <div className="mt-6 lg:mt-11 flex gap-5 lg:gap-7">
                                {designUrl && (
                                <Button href={designUrl}>View Design →</Button>
                                )}
                                {sourceUrl && (
                                <Button href={sourceUrl}>View Source →</Button>
                                )}
                            </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
