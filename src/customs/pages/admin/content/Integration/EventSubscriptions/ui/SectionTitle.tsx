import { Box, Typography } from "@mui/material";

export const SectionTitle = ({
    number,
    title,
    subtitle,
}: {
    number: number;
    title: string;
    subtitle: string;
}) => (
    <Box sx={{ mb: 1.5 }}>
        <Typography
            sx={{
                fontSize: 16,
                fontWeight: 700,
                color: '#1c2733',
            }}
        >
            {number}. {title}
        </Typography>

        <Typography
            sx={{
                fontSize: 12,
                color: '#7c8795',
                mt: 0.25,
            }}
        >
            {subtitle}
        </Typography>
    </Box>
);