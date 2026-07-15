import { useEffect, useState } from 'react';

/**
 * Types `text` out once, character by character, then stops (no delete/loop).
 * Use this for things like a name that should type in and stay put —
 * use `useTypewriter` instead for cycling word lists.
 */
export function useTypeOnce(text: string, speed = 60, startDelay = 0) {
    const [display, setDisplay] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplay(text);
            setDone(true);
            return;
        }

        setDisplay('');
        setDone(false);
        let i = 0;
        let interval: ReturnType<typeof setInterval>;

        const startTimeout = setTimeout(() => {
            interval = setInterval(() => {
                i++;
                setDisplay(text.slice(0, i));
                if (i >= text.length) {
                    clearInterval(interval);
                    setDone(true);
                }
            }, speed);
        }, startDelay);

        return () => {
            clearTimeout(startTimeout);
            clearInterval(interval);
        };
    }, [text, speed, startDelay]);

    return { display, done };
}