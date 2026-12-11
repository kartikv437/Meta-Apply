type ParsedBlock =
    | { type: 'paragraph'; text: string }
    | { type: 'table'; rows: string[][] };

export function parseMarkdownContent(content?: string): ParsedBlock[] {
    if (!content) return [];

    const lines = content.split('\n').map((l) => l.trim());
    const blocks: ParsedBlock[] = [];

    let i = 0;
    while (i < lines.length) {
        const line = lines[i];

        if (!line) {
            i++;
            continue;
        }

        if (line.startsWith('|')) {
            const tableLines: string[] = [];
            while (i < lines.length && lines[i].startsWith('|')) {
                tableLines.push(lines[i]);
                i++;
            }

            // Skip separator rows like |---|---|---|
            const dataLines = tableLines.filter(
                (row) => !/^\|[\s-:|]+\|$/.test(row)
            );

            // Parse each row, keep empty cells (don't filter them out)
            const rawRows = dataLines.map((row) => {
                const cells = row.split('|');
                // Remove first/last empty strings from leading/trailing pipe
                cells.shift();
                cells.pop();
                return cells.map((cell) => cell.trim());
            });

            // Find max column count across all rows, pad shorter rows with ''
            const colCount = Math.max(...rawRows.map((r) => r.length));
            const rows = rawRows.map((r) => {
                const padded = [...r];
                while (padded.length < colCount) padded.push('');
                return padded;
            });

            blocks.push({ type: 'table', rows });
            continue;
        }

        blocks.push({ type: 'paragraph', text: line });
        i++;
    }

    return blocks;
}