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
        {/* 1070px 制御 */}
        <div className="content">
            {/* 左右レイアウト */}
            <div
            className={`
                flex flex-col 
                gap-5 md:gap-10 lg:gap-30
                lg:flex-row lg:items-center
                ${reverse ? "lg:flex-row-reverse" : ""}
            `}
            >
            {/* Image */}
            <div>
                <div className="
                project-image w-full
                shadow-[0_10px_30px_rgba(43,51,53,0.05)]
                hover:shadow-[0_14px_36px_rgba(43,51,53,0.07)]    
                transition-transform duration-500 ease-out
                hover:scale-[1.03]       
                ">
                <img
                    src={image}
                    alt={title}
                    className="
                    w-full h-full object-cover
                    "
                />
                </div>
            </div>

            {/* Text */}
            <div className="
            w-full lg:max-w-100 flex flex-col
            ">
                <h2 className="project-title heading-sub mb-0.5 lg:mb-1">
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

                <div className="mt-5 lg:mt-11 flex gap-5 lg:gap-7">
                {designUrl && <Button href={designUrl}>View Design →</Button>}
                {sourceUrl && <Button href={sourceUrl}>View Source →</Button>}
                </div>
            </div>
            </div>
        </div>
        </section>
    );
};
