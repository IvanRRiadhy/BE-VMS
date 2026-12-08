import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
export const SearchField = ({
    placeholder,
    value,
    onChange,
}: {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}) => (
    <TextField
        size="small"
        fullWidth
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        InputProps={{
            startAdornment: (
                <InputAdornment position="start">
                    <SearchIcon
                        sx={{
                            fontSize: 16,
                            color: '#9aa3af',
                        }}
                    />
                </InputAdornment>
            ),
        }}
        sx={{
            '& .MuiOutlinedInput-root': {
                height: 34,
                fontSize: 11,
                borderRadius: 1,
                backgroundColor: '#fff',
            },
        }}
    />
);
