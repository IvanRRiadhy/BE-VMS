import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import { IconCards, IconCreditCard, IconDownload } from '@tabler/icons-react';

import {
  IconCalendarEvent,
  IconCar,
  IconCircleCheck,
  IconClipboardText,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSquareRounded,
  IconSteeringWheel,
  IconTicket,
  IconUser,
  IconX,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import QRCode from 'react-qr-code';

import { axiosInstance2 } from 'src/customs/api/interceptor';
import { formatDateTime } from 'src/utils/formatDatePeriodEnd';

type Props = {
  open: boolean;
  onClose: () => void;
  visitor: any;
};

const DetailItem = ({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) => (
  <Box
    display="flex"
    alignItems="flex-start"
    gap={1.5}
    py={1.2}
    borderBottom="1px dashed"
    borderColor="divider"
  >
    {icon && <Box sx={{ color: 'primary.main', mt: 0.2, display: 'flex' }}>{icon}</Box>}

    <Box flex={1} minWidth={0}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>

      <Typography variant="body2" fontWeight={500} sx={{ overflowWrap: 'anywhere' }}>
        {value ?? '-'}
      </Typography>
    </Box>
  </Box>
);

export default function VisitorDetailDialog({ open, onClose, visitor }: Props) {
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (open) setTab(0);
  }, [open, visitor?.id]);

  const { t } = useTranslation();

  const statusBgMap: Record<string, string> = {
    Checkin: '#21c45d',
    Checkout: '#F44336',
    Block: '#000000',
    Deny: '#8B0000',
    Approve: '#21c45d',
    Pracheckin: '#21c45d',
    Waiting: 'gray',
    Available: 'gray',
  };

  const statusLabelMap: Record<string, string> = {
    Checkin: 'Check In',
    Checkout: 'Check Out',
    Block: 'Block',
    Deny: 'Deny',
    Approve: 'Approve',
    Pracheckin: 'Precheckin',
    Available: 'Available',
    Waiting: 'Waiting',
  };

  if (!visitor) return null;

  const cards = [...(visitor.card ?? [])].sort((a, b) => {
    if (a.current_used !== b.current_used) {
      return Number(b.current_used) - Number(a.current_used);
    }

    return new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime();
  });

  const parking = visitor?.parking ?? null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper">
      <DialogTitle sx={{ pr: 7 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            src={`${axiosInstance2.defaults.baseURL}/cdn${visitor.selfie_image}`}
            sx={{ width: 52, height: 52 }}
          />

          <Box flex={1} minWidth={0}>
            <Typography fontWeight={700} fontSize={18}>
              {visitor.visitor_name}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {visitor.visitor_organization_name || '-'}
            </Typography>

            <Typography variant="caption" color="primary">
              {visitor.visitor_type_name || '-'}
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            aria-label="Close dialog"
            sx={{ position: 'absolute', right: 12, top: 12 }}
          >
            <IconX size={24} />
          </IconButton>
        </Box>
      </DialogTitle>

      <Divider />

      <Tabs value={tab} onChange={(_, value) => setTab(value)} variant="fullWidth">
        <Tab label="Detail" />
        <Tab label="Card" />
        <Tab label="Parking" />
        {/* <Tab label="QR Code" /> */}
      </Tabs>

      <DialogContent dividers sx={{ minHeight: 300, maxHeight: '65vh' }}>
        {tab === 0 && (
          <>
            <DetailItem
              label="Invitation Code"
              value={visitor.invitation_code}
              icon={<IconTicket size={18} />}
            />

            <DetailItem
              label="Agenda"
              value={visitor.agenda}
              icon={<IconClipboardText size={18} />}
            />

            <DetailItem label="Host" value={visitor.host_name} icon={<IconUser size={18} />} />

            <DetailItem
              label="Visit Start"
              value={`${formatDateTime(visitor.visitor_period_start)} `}
              icon={<IconCalendarEvent size={18} />}
            />

            <DetailItem
              label="Visit End"
              value={`${visitor.visitor_period_end?.startsWith('9999-01-01')
                ? '-'
                : formatDateTime(visitor.visitor_period_end, visitor.extend_visitor_period)
                }`}
              icon={<IconCalendarEvent size={18} />}
            />

            <DetailItem
              label="Location"
              value={visitor.site_place_name}
              icon={<IconMapPin size={18} />}
            />

            <DetailItem
              label="Phone"
              value={visitor.visitor_phone}
              icon={<IconPhone size={18} />}
            />
            <DetailItem
              label="Identity Type"
              value={visitor.identity_type_name}
              icon={<IconCreditCard size={18} />}
            />

            {/* <DetailItem
              label="Identity ID"
              value={visitor.visitor_identity_id}
              icon={<IconCreditCard size={18} />}
            /> */}

            <DetailItem label="Email" value={visitor.visitor_email} icon={<IconMail size={18} />} />

            <DetailItem
              label="Status"
              icon={<IconCircleCheck size={18} />}
              value={
                <Box
                  component="span"
                  sx={{
                    display: 'inline-flex',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 5,
                    bgcolor: statusBgMap[visitor.visitor_status] ?? '#757575',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  {statusLabelMap[visitor.visitor_status] ?? visitor.visitor_status}
                </Box>
              }
            />
          </>
        )}

        {tab === 1 && (
          <Stack spacing={2}>
            {cards.length > 0 ? (
              cards.map((item: any) => (
                <Card key={item.id} variant="outlined">
                  <CardContent>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      gap={1}
                      mb={2}
                    >
                      <Typography fontWeight={700}>{item.card_number || '-'}</Typography>

                      <Chip
                        size="small"
                        label={item.card_status || '-'}
                        color={
                          item.card_status === 'Issued'
                            ? 'success'
                            : item.card_status === 'Swapped'
                              ? 'warning'
                              : 'default'
                        }
                      />
                    </Box>

                    <DetailItem label="Card Type" value={item.card_type} />
                    <DetailItem label="Barcode" value={item.card_barcode} />
                    <DetailItem label="MAC Address" value={item.card_mac || '-'} />

                    <DetailItem
                      label="Current Used"
                      value={
                        <Chip
                          size="small"
                          label={item.current_used ? 'Yes' : 'No'}
                          color={item.current_used ? 'success' : 'default'}
                        />
                      }
                    />

                    <DetailItem label="Issued By" value={item.issued_by} />
                    <DetailItem label="Issued At" value={formatDateTime(item.issued_at)} />

                    {item.swap_at && (
                      <>
                        <DetailItem label="Swap By" value={item.swap_by} />
                        <DetailItem label="Swap At" value={formatDateTime(item.swap_at)} />
                      </>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <Typography color="text.secondary" textAlign="center" py={5}>
                No card data
              </Typography>
            )}
          </Stack>
        )}

        {/* {tab === 2 && (
          <>
            <DetailItem
              label="Driving"
              value={visitor.is_driving ? 'Yes' : 'No'}
              icon={<IconSteeringWheel size={18} />}
            />

            <DetailItem
              label="Vehicle Type"
              value={visitor.vehicle_type || '-'}
              icon={<IconCar size={18} />}
            />

            <DetailItem
              label="Vehicle Plate"
              value={visitor.vehicle_plate_number || '-'}
              icon={<IconCar size={18} />}
            />

            <DetailItem
              label="Parking Area"
              value={visitor.parking_area || '-'}
              icon={<IconMapPin size={18} />}
            />

            <DetailItem
              label="Parking Slot"
              value={visitor.parking_slot || '-'}
              icon={<IconSquareRounded size={18} />}
            />
          </>
        )} */}
        {tab === 2 && (
          <Stack spacing={1}>
            <DetailItem
              label="Driving"
              value={visitor.is_driving ? 'Yes' : 'No'}
              icon={<IconSteeringWheel size={18} />}
            />

            <DetailItem
              label="Vehicle Type"
              value={parking?.vehicle_type || visitor.vehicle_type || '-'}
              icon={<IconCar size={18} />}
            />



            <DetailItem
              label="Vehicle Plate"
              value={visitor.vehicle_plate_number || '-'}
              icon={<IconCar size={18} />}
            />

            <DetailItem
              label="Parking Area"
              value={parking?.parking_area_name || '-'}
              icon={<IconMapPin size={18} />}
            />

            <DetailItem
              label="Parking Slot"
              value={parking?.parking_slot || '-'}
              icon={<IconSquareRounded size={18} />}
            />
            {/* 
            <DetailItem
              label="Parking Access"
              value={parking?.visitor_give_access || '-'}
              icon={<IconCircleCheck size={18} />}
            /> */}

            {/* <DetailItem
              label="Grant At"
              value={parking?.grant_at ? formatDateTime(parking.grant_at) : '-'}
              icon={<IconCalendarEvent size={18} />}
            /> */}

            {parking?.maps_url && (
              <Box mt={2}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<IconMapPin size={18} />}
                  onClick={() => window.open(
                    parking.maps_url,
                    '_blank',
                    'noopener,noreferrer'
                  )}
                >
                  View Parking Map
                </Button>
              </Box>
            )}

            {!parking && (
              <Typography
                color="text.secondary"
                textAlign="center"
                py={3}
              >
                No parking data available
              </Typography>
            )}
          </Stack>
        )}
        {/* {tab === 3 && (
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={4}
            gap={2}
          >
            <Typography variant="h6" fontWeight={700}>
              Invitation QR Code
            </Typography>

            <Typography variant="body2" color="text.secondary" textAlign="center">
              {t("scan_qr_visitor_invitation")}
            </Typography>

            <Box
              id="invitation-qr"
              sx={{
                bgcolor: '#fff',
                p: 2,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <QRCode
                value={visitor.invitation_code || ''}
                size={220}
                level="H"
                fgColor="#000000"
                bgColor="#FFFFFF"
              />
            </Box>

            <Typography fontWeight={700} color="primary.main">
              {visitor.invitation_code || '-'}
            </Typography>

            <Button
              variant="contained"
              startIcon={<IconDownload size={18} />}
              disabled={!visitor.invitation_code}
              onClick={() => {
                const svg = document.querySelector('#invitation-qr svg');

                if (!svg) return;

                const serializer = new XMLSerializer();
                const svgData = serializer.serializeToString(svg);

                const svgBlob = new Blob([svgData], {
                  type: 'image/svg+xml;charset=utf-8',
                });

                const url = URL.createObjectURL(svgBlob);
                const img = new Image();

                img.onload = () => {
                  const canvas = document.createElement('canvas');
                  const scale = 3;

                  canvas.width = img.width * scale;
                  canvas.height = img.height * scale;

                  const ctx = canvas.getContext('2d');

                  if (!ctx) {
                    URL.revokeObjectURL(url);
                    return;
                  }

                  ctx.fillStyle = '#FFFFFF';
                  ctx.fillRect(0, 0, canvas.width, canvas.height);

                  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                  URL.revokeObjectURL(url);

                  const pngUrl = canvas.toDataURL('image/png');

                  const link = document.createElement('a');
                  link.href = pngUrl;
                  link.download = `invitation-${visitor.invitation_code}.png`;
                  link.click();
                };

                img.onerror = () => URL.revokeObjectURL(url);

                img.src = url;
              }}
            >
              Download QR Code
            </Button>
          </Box>
        )} */}
      </DialogContent>
    </Dialog>
  );
}
