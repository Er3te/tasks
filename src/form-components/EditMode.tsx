import React, { useState } from "react";

export function EditMode(): React.JSX.Element {
    const [EditMode, setEditMode] = useState<boolean>(false);
    const [name, setName] = useState<string>("Your Name");
    const [isAStudent, setIsAStudent] = useState<boolean>(true);

    return (
        <div>
            <h3>Edit Mode</h3>
        </div>
    );
}
