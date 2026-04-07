import React from 'react';
import { build } from "vite";

function NoteActionButton({ variant, onclick, children, dataTestId }) {
    return (
        <button
            className={`note-item__${variant}-button`}
            type="button"
            onclick={onclick}
            data-testid={dataTestId}
        >
            {children}
        </button>
    );
}

export default NoteActionButton;