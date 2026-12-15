import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Typography,
  useTheme,
  Grid2 as Grid,
} from '@mui/material';
import { IconBrandWhatsapp, IconPhone } from '@tabler/icons-react';
import { Email } from '@mui/icons-material';
import axiosInstance, { axiosInstance2, BASE_URL } from 'src/customs/api/interceptor';
import axios from 'axios';
import PreviewImageDialog from '../Dialog/PreviewImageDialog';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface InvitationQrCardProps {
  invitationCode?: any;
  isFullscreen?: boolean;
  statusLabel?: string;
}

const StatCard = ({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}) => (
  <Box
    sx={{
      p: 2,
      borderRadius: 2,
      bgcolor: '#f8fafc',
      border: '1px solid',
      borderColor: 'divider',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}
  >
    <Box>
      <Typography variant="caption" color="text.secondary">
        {title}
      </Typography>

      <Typography variant="h5" fontWeight={700} sx={{ color }}>
        {value}
      </Typography>
    </Box>

    <Box sx={{ color }}>{icon}</Box>
  </Box>
);

const HostInformation = ({
  invitationCode = [],
  isFullscreen = false,
  statusLabel = 'Match',
}: InvitationQrCardProps) => {
  const data = invitationCode[0];
  // const whatsappNumber = data?.hosts[0].phone?.replace(/\D/g, '');
  // const host = invitationCode.find((item: any) => item.is_host === true);
  const host = data?.hosts?.[0];
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedTitle, setSelectedTitle] = useState('');

  const handleClose = () => {
    setOpen(false);
  };

  const handlePreviewImage = (image: string, title: string) => {
    setSelectedImage(image);
    setSelectedTitle(title);
    setOpen(true);
  };
  const { t } = useTranslation();
  return (
    <>
      <Card
        sx={{
          borderRadius: 2,
          width: '100%',
          border: '1px solid #e0e0e0',
          backgroundColor: 'background.paper',
          p: 1,

          height: 'auto',
          minHeight: 190,
          flexShrink: 0,
          overflow: 'visible',
          boxSizing: 'border-box',
        }}
        id="tour-host-info"
      >
        <CardHeader title={t("hostInformationTitle")} sx={{ pb: '0 !important', pt: '15px !important', px: '15px ' }} />
        {/* <Divider /> */}
        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            pb: '0 !important',
            pt: '25px !important',
            px: '10px !important',
          }}
        >
          <Box sx={{ display: 'flex', gap: 3, flexWrap: { xs: 'wrap', xl: 'nowrap' } }}>
            <Avatar
              src={
                host?.faceimage
                  ? `${axiosInstance2.defaults.baseURL}/cdn${host?.faceimage}`
                  : undefined
              }
              onClick={() => {
                if (host?.faceimage) {
                  handlePreviewImage(
                    `${axiosInstance2.defaults.baseURL}/cdn${host.faceimage}`,
                    host?.name || 'Host Photo',
                  );
                }
              }}
              sx={{
                width: 100,
                height: 100,
              }}
            >
              {!host?.faceimage && host?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  mb: 1,
                }}
              >
                <Typography variant="h6" fontWeight="bold" mb={0}>
                  {data?.host_name || '-'}
                </Typography>
                {/* {data && (
                  <Typography
                    sx={{
                      backgroundColor: 'success.main',
                      color: '#fff',
                      borderRadius: '20px',
                      padding: '5px',
                    }}
                  >
                    Available
                  </Typography>
                )} */}
              </Box>
              <Typography variant="h6" color="text.secondary" mb={2} fontWeight={'semibold'}>
                {data?.host_organization_name || '-'}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.6,
                  mb: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 24,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <IconPhone size={25} />
                </Box>
                {/* <Typography variant="body2">Phone</Typography> */}

                <Typography sx={{ width: 5 }}>:</Typography>

                <Typography variant="body1" color="text.secondary">
                  {data?.hosts[0]?.phone || '-'}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 24,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <Email sx={{ fontSize: 25 }} />
                </Box>
                {/* <Typography variant="body2">Email</Typography> */}

                <Typography sx={{ width: 5 }}> :</Typography>

                <Typography variant="body1" color="text.secondary">
                  {data?.hosts[0]?.email || '-'}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
      <PreviewImageDialog
        open={open}
        image={selectedImage}
        title={selectedTitle}
        onClose={handleClose}
      />
    </>
  );
};

export default HostInformation;
