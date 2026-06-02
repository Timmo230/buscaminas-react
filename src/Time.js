import { useEffect, useState } from "react";

function Time({ resetTime, gameStarted, hudFontSize, hudMinWidth, hudPaddingX }){
    const [time, setTime] = useState(0);

    useEffect(() => {
        setTime(0);
    }, [resetTime]);

    useEffect(() => {
        if (!gameStarted) return;

        const timer = setInterval(
            () => {setTime(time=>time + 1)}, 
            1000
        );

        return () => clearInterval(timer);
    }, [gameStarted]);

    return (
        <div
        className="lcdText text-danger borderInsideS"
        style={{
            fontSize: hudFontSize,
            minWidth: hudMinWidth,
            paddingLeft: hudPaddingX,
            paddingRight: hudPaddingX,
        }}
        >
            {time.toString().padStart(2, '0')}
        </div>
    );
}

export default Time;
