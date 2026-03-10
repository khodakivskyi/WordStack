"use client";

import {useEffect, useState} from "react";

type Word = {
    word: string;
    definition: string;
};

export default function WordsPage(){
    const [words, setWords] = useState<Word[]>([]);

    useEffect(()=>{
        const stored = localStorage.getItem("words");
        const parsed = stored ? JSON.parse(stored): [];
        setWords(parsed);
    }, []);

    return (
        <div className="flex flex-col gap-4">
            {words.map((item, index) => (
                <div key={index}>
                    <span>Word {item.word}</span>
                    <span>Definition {item.definition}</span>
                </div>
            ))}
        </div>
    )
}