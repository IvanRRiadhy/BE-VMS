import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid2 as Grid, IconButton } from '@mui/material';
import { IconWorldCog, IconX } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

import Container from 'src/components/container/PageContainer';
import TopCard from 'src/customs/components/cards/TopCard';
import { DynamicTable } from 'src/customs/components/table/DynamicTable';
import { useIntegrationEvents } from 'src/hooks/Monitor/useIntegrationEvents';
import { useTableQueryParams } from 'src/hooks/useTableQueryParams';
import EventLogsFilter from './components/EventLogsFilter';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const Content = () => {
  const { search, setPage, setSearch } = useTableQueryParams();

  const initialFilter = {
    site: '',
    host: '',
    visitorName: '',
    access: '',
    sourceType: '',
    section: '',
    eventType: '',
  };

  const [filters, setFilters] = useState(initialFilter);

  const userTimezone = dayjs.tz.guess();

  const today = dayjs().tz(userTimezone).format('YYYY-MM-DD');

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const startDateUtc = startDate
    ? dayjs.tz(startDate, userTimezone).startOf('day').utc().toISOString()
    : '';

  const endDateUtc = endDate
    ? dayjs.tz(endDate, userTimezone).endOf('day').utc().toISOString()
    : '';
  const {
    data,
    totalRecords,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useIntegrationEvents({
    rowsPerPage: 25,
    keyword: search,
    sourceType: filters.sourceType,
    section: filters.section,
    eventType: filters.eventType,
    startDate: startDateUtc,
    endDate: endDateUtc,
  });

  const cards = useMemo(
    () => [
      {
        title: 'Event Logs',
        subTitle: `${totalRecords}`,
        icon: IconWorldCog,
        color: 'none',
      },
    ],
    [totalRecords],
  );

  const handleSearch = (keyword: string) => {
    setPage(0);
    setSearch(keyword);
  };

  const [openPayload, setOpenPayload] = useState(false);
  const [selectedPayload, setSelectedPayload] = useState<any>(null);

  const handleOpenPayload = (row: any) => {
    setSelectedPayload(row.payload);
    setOpenPayload(true);
  };
  const handleResetFilter = () => {
    setFilters({ ...initialFilter });
    setStartDate('');
    setEndDate('');
    setPage(0);
    setSearch('');
  };
  return (
    <Container title="Integration" description="Integration page">
      <Box>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {/* <Grid size={{ xs: 12, lg: 12 }}>
            <TopCard items={cards} size={{ xs: 12, lg: 4 }} />
          </Grid> */}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: '#fff',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <EventLogsFilter
                filters={filters}
                setFilters={setFilters}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                handleResetFilter={handleResetFilter}
                search={search}
                setSearch={handleSearch}
              />
            </Box>

          </Grid>
          <Grid size={{ xs: 12 }}>
            <DynamicTable
              loading={isLoading}
              data={data}
              overflowX="auto"
              isHavePagination={false}
              isHaveSearch={false}
              isInfiniteScroll
              hasNextPage={!!hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              onFetchNextPage={() => {
                if (hasNextPage && !isFetchingNextPage) {
                  fetchNextPage();
                }
              }}
              searchKeyword={search}
              onSearch={handleSearch}
            />
          </Grid>
        </Grid>
      </Box>

    </Container>
  );
};

export default Content;