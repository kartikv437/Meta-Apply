"use client";

import { useEffect } from "react";

export default function SecurityProtection() {
    useEffect(() => {
        const isEditable = (target: EventTarget | null) => {
            if (!(target instanceof HTMLElement)) return false;

            return (
                target.tagName === "INPUT" ||
                target.tagName === "TEXTAREA" ||
                target.tagName === "SELECT" ||
                target.isContentEditable
            );
        };

        // Disable Right Click
        const handleContextMenu = (e: MouseEvent) => {
            if (!isEditable(e.target)) {
                e.preventDefault();
            }
        };

        // Disable Copy
        const handleCopy = (e: ClipboardEvent) => {
            if (!isEditable(e.target)) {
                e.preventDefault();
            }
        };

        // Disable Cut
        const handleCut = (e: ClipboardEvent) => {
            if (!isEditable(e.target)) {
                e.preventDefault();
            }
        };

        // Disable Text Selection
        const handleSelect = (e: Event) => {
            if (!isEditable(e.target)) {
                e.preventDefault();
            }
        };

        // Disable Image Drag
        const handleDrag = (e: DragEvent) => {
            if (e.target instanceof HTMLImageElement) {
                e.preventDefault();
            }
        };

        // Disable Inspect Shortcuts
        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key.toLowerCase();

            if (isEditable(e.target)) return;

            // F12
            if (key === "f12") {
                e.preventDefault();
            }

            // Ctrl + Shift + I/J/C/K
            if (
                e.ctrlKey &&
                e.shiftKey &&
                ["i", "j", "c", "k"].includes(key)
            ) {
                e.preventDefault();
            }

            // Ctrl + U
            if (e.ctrlKey && key === "u") {
                e.preventDefault();
            }
        };

        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("copy", handleCopy);
        document.addEventListener("cut", handleCut);
        document.addEventListener("selectstart", handleSelect);
        document.addEventListener("dragstart", handleDrag);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("copy", handleCopy);
            document.removeEventListener("cut", handleCut);
            document.removeEventListener("selectstart", handleSelect);
            document.removeEventListener("dragstart", handleDrag);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return null;
}