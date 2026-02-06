import { Minus, Plus } from "lucide-react";

type Props = {
    index: string;
    title: string;
    isOpen: boolean;
    onClick: () => void;
    children: React.ReactNode;
};

export const AccordionItem = ({
    index,
    title,
    isOpen,
    onClick,
    children,
}: Props) => {
    return (
        <div className="mx-auto lg:max-w-285">
            {/* Header */}
            <button
                onClick={onClick}
                className={ `
                w-full 
                flex items-center justify-between 
                py-5
                lg:px-9 lg:py-10 
                text-left 
                transition-colors 
                ${isOpen ? "" : "border-b border-(--color-line)"}
                ` }
            >
                
                
                <div className="flex items-center">
                    <span className="
                        accordion-number
                        heading-sub
                        w-12 lg:w-18.5
                        shrink-0
                    ">
                        {index}
                    </span>

                    <h3 className="accordion-title heading-sub">
                        {title}
                    </h3>
                </div>

                {/* Icon */}
                <span className="
                relative
                w-12 h-12
                flex items-center justify-center
                lg:w-auto lg:h-auto
                ">
                {isOpen ? (
                    <Minus strokeWidth={1.25} className="accordion-icon" />
                ) : (
                    <Plus strokeWidth={1.25} className="accordion-icon" />
                )}
                </span>
            </button>

            {/* Content */}
            <div
                className={`
                overflow-hidden
                transition-all duration-500 ease-out
                ${isOpen ? "max-h-500 opacity-100" : "max-h-0 opacity-0"}
                `}
            >
                <div className="mx-auto lg:max-w-230">
                {children}
                </div>
            </div>
        </div>
    );
};
