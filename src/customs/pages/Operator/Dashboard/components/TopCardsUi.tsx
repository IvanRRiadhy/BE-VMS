

import {
  Grid2 as Grid,
  Card,
  Typography,
  Box,
  Stack,
} from '@mui/material';
import {
  IconLogin,
  IconLogout,
  IconCircleMinus,
  IconHourglass,
  IconUsersGroup,
  IconTimeDuration0,
  IconClock,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { getVisitorChart } from 'src/customs/api/admin';
import { useSelector } from 'react-redux';
import { useUpcomingVisitors } from 'src/hooks/Operator/useUpcomingVisitors';
import { useQuery } from '@tanstack/react-query';
import { getInsightSummary } from 'src/customs/api/Admin/Dashboard/insight';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { useTranslation } from 'react-i18next';
dayjs.extend(utc);
dayjs.extend(timezone);
interface VisitorStatusItem {
  visitor_status: string;
  Count: number;
}

interface ApiDateGroup {
  date: string;
  status: VisitorStatusItem[];
}

const normalizeStatusKey = (value: string) =>
  String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, '');

const TopCardsUI = ({ onOpenQuick }: any) => {
  const { startDate, endDate } = useSelector(
    (state: any) => state.dateRange,
  );

  const [stats, setStats] = useState<Record<string, number>>({});

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const start = startDate ? formatLocalDate(startDate) : '';
  const end = endDate ? formatLocalDate(endDate) : '';

  const userTimezone = dayjs.tz.guess();

  const startDateUtc = startDate
    ? dayjs(startDate).tz(userTimezone).startOf('day').utc().toISOString()
    : undefined;

  const endDateUtc = endDate
    ? dayjs(endDate).tz(userTimezone).endOf('day').utc().toISOString()
    : undefined;

  useEffect(() => {
    if (!start || !end) return;

    const fetchData = async () => {
      try {
        const res = await getVisitorChart(start, end);

        const collection: ApiDateGroup[] = res.collection ?? [];

        const currentTotals: Record<string, number> = {};

        collection.forEach((day) => {
          const dayDate = String(day.date ?? '').slice(0, 10);

          if (dayDate < start || dayDate > end) return;

          (day.status || []).forEach((item) => {
            const key = normalizeStatusKey(item.visitor_status);
            const count = Number(item.Count || 0);

            currentTotals[key] =
              (currentTotals[key] || 0) + count;
          });
        });

        // console.log('Visitor Activity Totals:', currentTotals);

        setStats(currentTotals);
      } catch (err) {
        console.error('Failed to fetch visitor count:', err);
        setStats({});
      }
    };

    fetchData();
  }, [start, end]);

  const [sortDir, setSortDir] = useState('desc');
  const liveVisitorQuery = useUpcomingVisitors({
    today: false,
    sortDir,
    allVisitorType: true,
    ...(start && {
      startDate: startDateUtc,
    }),
    ...(end && {
      endDate: endDateUtc,
    }),
    showHost: false,
    tz: userTimezone
  });


  const totalUpcomingVisitors =
    liveVisitorQuery.data?.recordsFiltered ?? 0;

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ['insight-summary', startDate, endDate, userTimezone],
    enabled: Boolean(startDate && endDate),
    queryFn: () => getInsightSummary(startDateUtc, endDateUtc, true, false, userTimezone),
  });
  const analytics = data?.collection;
  const formatNumber = (value?: number) => (value ?? 0).toLocaleString('id-ID');
  const kpis = analytics?.kpis;
  const { t } = useTranslation();
  const cardItems = [
    {
      title: t("total_upcoming_visitors"),
      key: 'upcoming',
      value: totalUpcomingVisitors,
      icon: <IconUsersGroup size={22} />,
      color: '#4B5563',
    },
    {
      title: 'Check In',
      key: 'checkin',
      icon: <IconLogin size={22} />,
      color: '#16A765',
    },
    {
      title: 'Check Out',
      key: 'checkout',
      icon: <IconLogout size={22} />,
      color: '#E53935',
    },
    {
      title: 'Total Extend',
      key: 'extend',
      value: formatNumber(kpis?.need_extend),
      icon: <IconClock size={22} />,
      color: 'primary.main',
    },
  ];

  return (
    <Grid container spacing={2}>
      {cardItems.map((item) => (
        <Grid
          key={item.key}
          size={{
            xs: 12,
            sm: 6,
            md: 6,
            lg: 3,
          }}
        >
          <Card
            elevation={0}
            sx={{
              height: 135,
              borderRadius: 3,
              bgcolor: '#FFFFFF',
              boxShadow: '0px 2px 10px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              px: 3,
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  minWidth: 44,
                  borderRadius: '50%',
                  bgcolor: item.color,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#111827',
                    lineHeight: 1.5,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 23,
                    fontWeight: 700,
                    color: '#000000',
                    lineHeight: 1.4,
                  }}
                >
                  {item.value ?? stats[item.key] ?? 0}
                </Typography>
              </Box>
            </Stack>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default TopCardsUI;
