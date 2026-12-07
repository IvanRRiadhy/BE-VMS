
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Button,
    TextField,
    Stack,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

interface ManualSourceForm {
    external_id: string;
    description: string;
}

interface AddSourceDialogProps {
    open: boolean;
    form: ManualSourceForm;
    onClose: () => void;
    onChange: (field: keyof ManualSourceForm, value: string) => void;
    onSubmit: () => void;
    loading?: boolean;
}

const AddSourceDialog = ({
    open,
    form,
    onClose,
    onChange,
    onSubmit,
    loading = false,
}: AddSourceDialogProps) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>
                Add Source

                <IconButton
                    size="small"
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: 'grey.500',
                    }}
                    onClick={onClose}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        fullWidth
                        size="small"
                        label="External ID"
                        value={form.external_id}
                        onChange={(e) => onChange('external_id', e.target.value)}
                    />

                    <TextField
                        fullWidth
                        size="small"
                        label="Description"
                        value={form.description}
                        onChange={(e) => onChange('description', e.target.value)}
                    />
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={onSubmit}
                    disabled={loading}
                >
                    {loading ? 'Adding...' : 'Add Source'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddSourceDialog;
