
import TopCard from 'src/customs/components/cards/TopCard';
import React, { useMemo, useState } from 'react';
import {
  Box,
  Grid2 as Grid,
  Typography,
  Card,
  CardContent,
  Stack,
  TextField,
  InputAdornment,
  Button,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Menu,
  MenuItem,
  Select,
  FormControl,
  Pagination,
  Divider,
  Avatar,
  useMediaQuery,
  useTheme,
  TablePagination,
} from '@mui/material';

import {
  IconCar,
  IconSearch,
  IconCalendar,
  IconRefresh,
  IconDotsVertical,
  IconClock,
  IconMapPin,
  IconId,
  IconDoorEnter,
  IconX,
  IconCheck,
  IconHistory,
} from '@tabler/icons-react';

import PageContainer from 'src/components/container/PageContainer';
import { DynamicTable } from 'src/customs/components/table/DynamicTable';
import { useInvitationVisitorTypeVehicles } from 'src/hooks/Invitation/useInvitationVisitorTypeVehicles';
import { formatDateTime } from 'src/utils/formatDatePeriodEnd';
import ParkingDetailCard from './components/ParkingDetailCard';

interface ParkingActivity {
  id: number;
  name: string;
  nip: string;
  plate: string;
  gate: string;
  time: string;
  date: string;
  duration: string;
  status: 'Waiting' | 'Completed' | 'Rejected';
  slot?: string;
  accessType: string;
}

const initialData: ParkingActivity[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    nip: '102345',
    plate: 'B 1234 KLM',
    gate: 'Gate P1 - Masuk',
    time: '09:42:31',
    date: '26 Nov 2026',
    duration: '2 jam 14 menit',
    status: 'Waiting',
    slot: 'P1 - A-015',
    accessType: 'Parking Pegawai (Otomatis)',
  },
  {
    id: 2,
    name: 'Rina Amalia',
    nip: '102346',
    plate: 'B 5678 ZXY',
    gate: 'Gate P1 - Masuk',
    time: '07:15:08',
    date: '26 Nov 2026',
    duration: '4 jam 36 menit',
    status: 'Completed',
    slot: 'P1 - A-016',
    accessType: 'Parking Pegawai (Otomatis)',
  },
  {
    id: 3,
    name: 'Dedi Pratama',
    nip: '102347',
    plate: 'B 9012 ABC',
    gate: 'Gate P2 - Masuk',
    time: '13:20:17',
    date: '25 Nov 2026',
    duration: '3 jam 12 menit',
    status: 'Completed',
    slot: 'P2 - B-010',
    accessType: 'Parking Pegawai (Otomatis)',
  },
  {
    id: 4,
    name: 'Siti Rahayu',
    nip: '102348',
    plate: 'B 3456 DEF',
    gate: 'Gate P1 - Masuk',
    time: '08:58:10',
    date: '26 Nov 2026',
    duration: '5 jam 27 menit',
    status: 'Completed',
    slot: 'P1 - A-020',
    accessType: 'Parking Pegawai (Otomatis)',
  },
];

const Parking = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const {
    data: vehicleOptions = [],
    isLoading,
    isFetching,
    error,
  } = useInvitationVisitorTypeVehicles();
  const cards = [
    {
      title: 'Total Parking',
      subTitle: `${vehicleOptions.length}`,
      subTitleSetting: 10,
      icon: IconCar,
      color: 'none',
    },
  ];
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('all');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);


  const [selectedActivity, setSelectedActivity] =
    useState<ParkingActivity | null>(null);

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuActivity, setMenuActivity] =
    useState<ParkingActivity | null>(null);

  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(keyword) ||
        item.nip.toLowerCase().includes(keyword) ||
        item.plate.toLowerCase().includes(keyword);

      const matchesLocation =
        location === 'all' ||
        item.gate.toLowerCase().includes(location.toLowerCase());

      return matchesSearch && matchesLocation;
    });
  }, [data, search, location]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / rowsPerPage),
  );

  const paginatedData = filteredData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage,
  );

  const waitingCount = data.filter(
    (item) => item.status === 'Waiting',
  ).length;

  const handleOpenMenu = (
    event: React.MouseEvent<HTMLElement>,
    item: ParkingActivity,
  ) => {
    setMenuAnchor(event.currentTarget);
    setMenuActivity(item);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleViewActivity = () => {
    if (menuActivity) {
      setSelectedActivity(menuActivity);
    }
    handleCloseMenu();
  };

  const handleCloseActivity = () => {
    setSelectedActivity(null);
  };

  const handleParkingAction = (status: 'Completed' | 'Rejected') => {
    if (!selectedActivity) return;

    setData((prev) =>
      prev.map((item) =>
        item.id === selectedActivity.id
          ? { ...item, status }
          : item,
      ),
    );

    setSelectedActivity({
      ...selectedActivity,
      status,
    });
  };

  const getStatus = (status: ParkingActivity['status']) => {
    const config = {
      Waiting: {
        label: 'Menunggu',
        color: 'warning' as const,
      },
      Completed: {
        label: 'Selesai',
        color: 'success' as const,
      },
      Rejected: {
        label: 'Ditolak',
        color: 'error' as const,
      },
    };

    return (
      <Chip
        size="small"
        label={config[status].label}
        color={config[status].color}
        sx={{
          fontWeight: 600,
          borderRadius: '8px',
          minWidth: 85,
        }}
      />
    );
  };

  const parkingData = vehicleOptions.map((item: any) => ({
    id: item.uid,
    maps_url: item.maps_url,
    vehicle_type: item.vehicle_type,
    visitor_plate: item.visitor_plate,

    // visitor_status: item.status
    //   ? item.status.charAt(0).toUpperCase() + item.status.slice(1)
    //   : '-',
    area_name: item.area_name,
    area_code: item.area_code,
    // area_block_name: item.area_block_name,
    // area_block_code: item.area_block_code,
    slot_name: item.slot_name,
    date_in: formatDateTime(item.date_in),
    date_out: formatDateTime(item.date_out),
    // checkin_at: formatDateTime(item.checkin_at),
    // checkout_at: formatDateTime(item.checkout_at),
    // slot_number: item.slot_number,
  }));

  // Data untuk DynamicTable
  const [selectedParking, setSelectedParking] = useState<any>(null);

  // Data untuk ParkingDetailCard
  const getParkingCardData = () => {
    return vehicleOptions.map((item: any) => ({
      id: item.uid,
      visitor_name: item.visitor_name,
      visitor_identity: item.visitor_identity,
      area_name: item.area_name,
      area_code: item.area_code,
      area_block_name: item.area_block_name,
      area_block_code: item.area_block_code,
      slot_name: item.slot_name,
      slot_number: item.slot_number,
      date_in: formatDateTime(item.date_in),
      date_out: formatDateTime(item.date_out),
      maps_url: item.maps_url,
    }));
  };
  const parkingCardData = getParkingCardData();

  const selectedParkingDetail = parkingCardData.find(
    (item: any) => item.id === selectedParking?.id
  );

  return (
    <PageContainer
      title="Parking"
      description="Parking activity history"
    >
      <Box sx={{ width: '100%' }}>
        <Grid container spacing={2.5} alignItems="flex-start">
          <Grid size={{ xs: 12 }}>
            <TopCard items={cards} size={{ xs: 12, lg: 4 }} />
          </Grid>

          {/* Parent Grid harus full width */}
          <Grid container size={{ xs: 12 }} spacing={2} alignItems="flex-start">
            <Grid size={{ xs: 12, xl: selectedParking ? 9 : 12 }}>
              <DynamicTable
                onRowClick={setSelectedParking}
                minWidth={2400}
                selectedRowId={selectedParking?.id}
                loading={isLoading}
                data={parkingData}
                isHaveChecked
                isHaveActive
                isDataVerified
                isHaveHeaderTitle
                titleHeader="Parking"
                overflowX="auto"
                isNoActionTableHead
                isHaveMap
              />
            </Grid>

            {selectedParking && selectedParkingDetail && (
              <Grid size={{ xs: 12, xl: 3 }}>
                <ParkingDetailCard
                  data={selectedParkingDetail}
                  onClose={() => setSelectedParking(null)}
                />
              </Grid>
            )}
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Parking;
