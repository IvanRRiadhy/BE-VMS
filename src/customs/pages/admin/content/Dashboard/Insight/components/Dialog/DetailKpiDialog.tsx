
import {
    Box,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Skeleton,
    Stack,
    Typography,
} from '@mui/material';
import { IconX } from '@tabler/icons-react';
import { DynamicTable } from 'src/customs/components/table/DynamicTable';


interface DetailKpiDialogProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    data: any[];
    loading?: boolean;
}

const DetailKpiDialog = ({
    open,
    onClose,
    title,
    data = [],
    loading = false,
}: DetailKpiDialogProps) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xl"
            fullWidth
            transitionDuration={0}
        >
            <DialogTitle
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #e1e6ef',
                }}
            >
                <Typography fontWeight={800} fontSize={18}>
                    {title}
                </Typography>

                <IconButton onClick={onClose} size="small">
                    <IconX size={20} />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 2, mt: 1 }}>
                {loading ? (
                    <Stack spacing={1}>
                        {Array.from({ length: 5 }).map((_, index) => (
                            <Skeleton
                                key={index}
                                variant="rounded"
                                height={42}
                                animation="wave"
                            />
                        ))}
                    </Stack>
                ) : data.length > 0 ? (
                    <DynamicTable
                        data={data}
                        loading={loading}
                        isHaveChecked={false}
                        isHaveActive={false}
                        isDataVerified={false}
                        isHaveHeaderTitle={false}
                        isNoActionTableHead
                        overflowX="auto"
                    />
                ) : (
                    <Box sx={{ py: 8, textAlign: 'center' }}>
                        <Typography color="text.secondary">
                            No detail data available.
                        </Typography>
                    </Box>
                )}
            </DialogContent>

            <DialogActions
                sx={{
                    px: 2.5,
                    py: 1.5,
                    borderTop: '1px solid #e1e6ef',
                }}
            >
                <Typography fontSize={12} color="text.secondary" flex={1}>
                    Total Records: {data.length.toLocaleString('id-ID')}
                </Typography>
            </DialogActions>
        </Dialog>
    );
};

export default DetailKpiDialog;
