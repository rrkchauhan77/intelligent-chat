import { useEffect } from "react";

// Custom hook to handle outside clicks
export const useClickOutside = (ref: React.RefObject<HTMLElement>, callback: () => void) => {
    const handleClick = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
            callback();
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClick);

        // Cleanup listener on unmount
        return () => {
            document.removeEventListener("mousedown", handleClick);
        };
    }, [ref, callback]);
};
