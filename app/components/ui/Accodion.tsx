"use client";

import { useState } from "react";
import { AccordionItem } from "./AccordionItem";

type Item = {
    index: string;
    title: string;
    content: React.ReactNode;
};

type Props = {
    items: Item[];
};

export const Accordion = ({ items }: Props) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <div>
        {items.map((item, i) => (
            <AccordionItem
            key={item.index}
            index={item.index}
            title={item.title}
            isOpen={openIndex === i}
            onClick={() => toggle(i)}
            >
            {item.content}
            </AccordionItem>
        ))}
        </div>
    );
};
