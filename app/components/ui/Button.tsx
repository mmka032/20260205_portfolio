type ButtonProps = {
    href: string;
    children: React.ReactNode;
    className?: string;
};

export const Button = ({
    href,
    children,
    className = "",
    }: ButtonProps) => {
    return (
        <a
        href={href}
        className={`
            inline-flex items-center gap-1
            button-text text-primary
            border-b border-solid border-primary
            pl-0.5 pb-1.5 pr-1.5
            lg:pl-1 lg:pb-2.5 lg:pr-2.5

            transition-all duration-300 ease-out
            hover:-translate-y-0.5
            hover:opacity-85
            ${className}
        `}
        >
        {children}
        </a>
    );
};