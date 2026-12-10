import React from 'react';
import {
  Avatar,
  Box,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from '@mui/material';
import { IconArrowUpRight, IconUser } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { useUpcomingVisitors } from 'src/hooks/Operator/useUpcomingVisitors';
import { axiosInstance2 } from 'src/customs/api/interceptor';
import { useNavigate } from 'react-router';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { useSelector } from 'src/store/Store';
import { useTranslation } from 'react-i18next';
dayjs.extend(utc);
dayjs.extend(timezone);
export default function ExpectedVisitorsCard() {
  const { startDate, endDate } = useSelector(
    (state: any) => state.dateRange,
  );
  const userTimezone = dayjs.tz.guess();

  const startDateUtc = startDate
    ? dayjs(startDate).tz(userTimezone).startOf('day').utc().toISOString()
    : undefined;

  const endDateUtc = endDate
    ? dayjs(endDate).tz(userTimezone).endOf('day').utc().toISOString()
    : undefined;
  const liveVisitorQuery = useUpcomingVisitors({
    today: false,
    page: 0,
    rowsPerPage: 5,
    sortDir: 'desc',
    allVisitorType: true,
    ...(startDateUtc && { startDate: startDateUtc }),
    ...(endDateUtc && { endDate: endDateUtc }),
    showHost: false,
    tz: userTimezone
  });

  const upcomingVisitors = liveVisitorQuery.data?.collection ?? [];
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <TableContainer
      component={Paper}
      sx={{
        backgroundColor: '#fff',
        borderRadius: '20px',
        p: 2.5,
        boxShadow: 3,
        height: '100%',
      }}
    >
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography fontWeight={700} fontSize={17}>
          {t("upcoming_visitors")}
        </Typography>

        <Box
          onClick={() => navigate('/operator/view')}
          sx={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            cursor: 'pointer',
            marginTop: '10px',
            '&:hover': {
              bgcolor: '#3949DB',
            },
          }}
        >
          <IconArrowUpRight size={16} />
        </Box>
      </Box>

      {/* Table */}
      <Table>
        <TableBody>
          {liveVisitorQuery.isLoading ? (
            <TableRow>
              <TableCell colSpan={3} align="center">
                <Typography fontSize={13} color="text.secondary" py={3}>
                  Loading visitors...
                </Typography>
              </TableCell>
            </TableRow>
          ) : upcomingVisitors.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={3}
                align="center"
                sx={{
                  height: 200, // sesuaikan tinggi row
                  verticalAlign: 'middle',
                }}
              >
                <Typography
                  fontSize={13}
                  color="text.secondary"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                  }}
                >
                  No expected visitors
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            upcomingVisitors.slice(0, 5).map((item: any) => {
              const visitorName = item.name || '-';
              const visitorType = item.visitor_type || '-';
              const hostName = item.host || '-';

              // const time = item.visitor_period_start
              //   ? dayjs(item.visitor_period_start).format('hh:mm A')
              //   : '-';
              const selfieUrl = item.selfie_image
                ? `${axiosInstance2.defaults.baseURL}/cdn${item.selfie_image}`
                : undefined;
              return (
                <TableRow
                  key={item.id || item.transaction_visitor_id}
                  sx={{
                    '& td': {
                      borderBottom: 'none',
                      py: 1.2,
                    },
                  }}
                >
                  {/* Visitor */}
                  <TableCell sx={{ pl: 0 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar
                        src={selfieUrl}
                        alt={visitorName}
                        sx={{
                          width: 42,
                          height: 42,
                          bgcolor: '#EEF2FF',
                          color: '#4B5CFF',
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                        imgProps={{
                          onError: (e) => {
                            e.currentTarget.style.display = 'none';
                          },
                        }}
                      >
                        {visitorName !== '-' ? (
                          visitorName.charAt(0).toUpperCase()
                        ) : (
                          <IconUser size={21} />
                        )}
                      </Avatar>

                      <Box>
                        <Typography
                          fontWeight={600}
                          fontSize={13}
                          sx={{
                            maxWidth: 150,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {visitorName}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          {visitorType}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography fontWeight={600} fontSize={12}>
                      Agenda
                    </Typography>

                    <Stack direction="row" spacing={0.7} alignItems="center" mt={0.3}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          maxWidth: 100,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.agenda}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography fontWeight={600} fontSize={12}>
                      Location
                    </Typography>

                    <Stack direction="row" spacing={0.7} alignItems="center" mt={0.3}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          maxWidth: 100,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.site_place_name}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* Person to Meet */}
                  <TableCell>
                    <Typography fontWeight={600} fontSize={12}>
                      Host
                    </Typography>

                    <Stack direction="row" spacing={0.7} alignItems="center" mt={0.3}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          maxWidth: 100,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {hostName}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* Time */}
                  <TableCell align="left" sx={{ pr: 0 }}>
                    <Typography fontWeight={600} fontSize={12}>
                      Time
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {item.visitor_period_start} - {item.visitor_period_end}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
