'use client';

import { Box, Typography } from '@mui/material';
import { parseMarkdownContent } from '@/lib/parseMarkdownContent';

type Props = {
    content?: string;
};

export default function MarkdownContentBlock({ content }: Props) {
    const blocks = parseMarkdownContent(content);

    if (blocks.length === 0) return null;

    return (
        <Box>
            {blocks.map((block, i) => {
                if (block.type === 'paragraph') {
                    return (
                        <Typography
                            key={i}
                            variant="body03"
                            component="p"
                            sx={{ color: 'text.secondary', mb: 2, fontSize: {xs: 14, sm: 16, md: 18, lg: 20} }}
                            
                        >
                            {block.text}
                        </Typography>
                    );
                }

                // Table block
                const colCount = block.rows[0]?.length || 1;

                return (
                    <Box
                        key={i}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: `repeat(${colCount}, 1fr)`,
                            },
                            border: '1px solid',
                            borderColor: 'rgb(187 187 187 / 50%)',
                            borderRadius: 1,
                            overflow: 'auto',
                            my: 3,
                        }}
                    >
                        {block.rows.flatMap((row, rowIndex) =>
                            row.map((cell, colIndex) => (
                                <Box
                                    key={`${rowIndex}-${colIndex}`}
                                    sx={{
                                        p: 2,
                                        textAlign: 'center',
                                        borderBottom: '1px solid',
                                        borderRight: colIndex < row.length - 1 ? '1px solid' : 'none',
                                        borderColor: 'rgb(187 187 187 / 50%)',
                                        backgroundColor: '#FCF8FF'
                                    }}
                                >
                                    <Typography
                                        variant="body04"
                                        component="span"
                                        sx={{ color: 'text.secondary', fontSize: {xs: 14, sm: 16, md: 18, lg: 18}, lineHeight: 'normal !important' }}

                                    >
                                        {cell}
                                    </Typography>
                                </Box>
                            ))
                        )}
                    </Box>
                );
            })}
        </Box>
    );
}