import React, { useState } from "react";

export function CheckAnswer({
    expectedAnswer,
}: {
    expectedAnswer: string;
}): React.JSX.Element {
    const [startingAnswer, setStartingAnswer] = useState<string>("");
    return (
        <div>
            <h3>Check Answer</h3>
            <input
                type="text"
                value={startingAnswer}
                onChange={(event) => {
                    setStartingAnswer(event.target.value);
                }}
            />
        </div>
    );
}
