import React, { useState } from "react";

export function EditMode(): React.JSX.Element {
    const [editMode, setEditMode] = useState<boolean>(false);
    const [name, setName] = useState<string>("Your Name");
    const [isAStudent, setIsAStudent] = useState<boolean>(true);

    return (
        <div>
            <h3>Edit Mode</h3>
            <label> 
                Edit Mode
                    <input
                        type="checkBox"
                        role="switch"
                        checked={editMode}
                        onChange={(event) => {
                            setEditMode(event.target.checked)}/>
            </label>
        </div>
    );
}
