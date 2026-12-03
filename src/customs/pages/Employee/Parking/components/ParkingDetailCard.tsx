
import {
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    IconButton,
    Stack,
    Typography,
    Button,
} from '@mui/material';

import {
    IconX,
    IconCar,
    IconUser,
    IconId,
    IconMapPin,
    IconClock,
    IconCalendar,
    IconExternalLink,
    IconParking,
} from '@tabler/icons-react';

import moment from 'moment';
import { formatDateTime } from 'src/utils/formatDatePeriodEnd';

interface ParkingDetailCardProps {
    data: any;
    onClose: () => void;
}

const ParkingDetailCard = ({
    data,
    onClose,
}: ParkingDetailCardProps) => {
    if (!data) return null;

    const isCheckin = data.status?.toLowerCase() === 'checkin';

    // const formatDate = (date: string | null) => {
    //     if (!date) return '-';

    //     return moment(date).format('DD MMM YYYY, HH:mm');
    // };

    const DetailItem = ({
        label,
        value,
        icon,
    }: {
        label: string;
        value: string | number;
        icon?: React.ReactNode;
    }) => (
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
            {icon && (
                <Box color="text.secondary" mt={0.2}>
                    {icon}
                </Box>
            )}

            <Box flex={1} minWidth={0}>
                <Typography variant="caption" color="text.secondary">
                    {label}
                </Typography>

                <Typography
                    variant="body2"
                    fontWeight={600}
                    sx={{ wordBreak: 'break-word' }}
                >
                    {value || '-'}
                </Typography>
            </Box>
        </Stack>
    );

    return (
        <Card
            elevation={0}
            sx={{
                height: '100%',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                overflow: 'hidden',
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    p: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    bgcolor: 'background.default',
                }}
            >
                <Box>
                    <Typography fontWeight={700} fontSize={16}>
                        Parking Detail
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Visitor parking information
                    </Typography>
                </Box>

                <IconButton size="small" onClick={onClose}>
                    <IconX size={19} />
                </IconButton>
            </Box>

            <Divider />

            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                {/* Visitor Profile */}
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar
                        sx={{
                            width: 48,
                            height: 48,
                            bgcolor: 'primary.light',
                            color: 'primary.main',
                        }}
                    >
                        <IconUser size={25} />
                    </Avatar>

                    <Box flex={1} minWidth={0}>
                        <Typography fontWeight={700}>
                            {data.visitor_name || '-'}
                        </Typography>
                    </Box>
                </Stack>


                <Divider sx={{ my: 2 }} />

                {/* Visitor Information */}
                <Typography fontWeight={700} fontSize={13} mb={1.5}>
                    Visitor Information
                </Typography>

                <Stack spacing={2}>
                    <DetailItem
                        label="Visitor Name"
                        value={data.visitor_name}
                        icon={<IconUser size={18} />}
                    />

                    <DetailItem
                        label="Identity Number"
                        value={data.visitor_identity}
                        icon={<IconId size={18} />}
                    />
                </Stack>

                <Divider sx={{ my: 2 }} />

                {/* Vehicle */}
                {/* <Typography fontWeight={700} fontSize={13} mb={1.5}>
                    Vehicle Information
                </Typography>

                <Stack spacing={2}>
                    <DetailItem
                        label="Vehicle Type"
                        value={data.vehicle_type}
                        icon={<IconCar size={18} />}
                    />

                    <DetailItem
                        label="License Plate"
                        value={data.visitor_plate}
                        icon={<IconId size={18} />}
                    />
                </Stack>

                <Divider sx={{ my: 2 }} /> */}

                {/* Parking Location */}
                <Typography fontWeight={700} fontSize={13} mb={1.5}>
                    Parking Location
                </Typography>

                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                    }}
                >
                    <Stack spacing={2}>
                        <DetailItem
                            label="Area"
                            value={`${data.area_name || '-'} (${data.area_code || '-'})`}
                            icon={<IconMapPin size={18} />}
                        />

                        <DetailItem
                            label="Block"
                            value={`${data.area_block_name || '-'} (${data.area_block_code || '-'})`}
                            icon={<IconMapPin size={18} />}
                        />

                        <DetailItem
                            label="Parking Slot"
                            value={`${data.slot_name || '-'} / ${data.slot_number ?? '-'}`}
                            icon={<IconParking size={18} />}
                        />
                    </Stack>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Parking Period */}
                <Typography fontWeight={700} fontSize={13} mb={1.5}>
                    Parking Period
                </Typography>

                <Stack spacing={2}>
                    <DetailItem
                        label="Date In"
                        value={formatDateTime(data.date_in)}
                        icon={<IconCalendar size={18} />}
                    />

                    <DetailItem
                        label="Date Out"
                        value={formatDateTime(data.date_out)}
                        icon={<IconCalendar size={18} />}
                    />

                    <DetailItem
                        label="Check In At"
                        value={formatDateTime(data.checkin_at)}
                        icon={<IconClock size={18} />}
                    />

                    <DetailItem
                        label="Check Out At"
                        value={formatDateTime(data.checkout_at)}
                        icon={<IconClock size={18} />}
                    />
                </Stack>

                {/* Map Button */}
                {data.maps_url && (
                    <>
                        <Divider sx={{ my: 2 }} />

                        <Button
                            fullWidth
                            variant="outlined"
                            size="medium"
                            endIcon={<IconExternalLink size={17} />}
                            onClick={() => window.open(data.maps_url, '_blank')}
                            sx={{ borderRadius: 2 }}
                        >
                            View Parking Map
                        </Button>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default ParkingDetailCard;
