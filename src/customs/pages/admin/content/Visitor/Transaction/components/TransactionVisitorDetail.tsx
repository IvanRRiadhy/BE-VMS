import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import { KeyboardArrowDownOutlined, KeyboardArrowUpOutlined } from '@mui/icons-material';
import {
  IconCheck,
  IconFileExport,
  IconFileSpreadsheet,
  IconFileTypePdf,
  IconPdf,
  IconPlus,
  IconSearch,
} from '@tabler/icons-react';
import bg_nodata from 'src/assets/images/backgrounds/bg_nodata.svg';

import VisitorRow from '../VisitorRow';
import { useEffect, useMemo, useState } from 'react';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import { useDebounce } from 'src/hooks/useDebounce';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import { IconQrcode } from '@tabler/icons-react';
import VisitorBulkQRCodeDialog from './VisitorBulkQRCodeDialog';
import { getConfig } from 'src/config';

interface TransactionVisitorDetailProps {
  selectedGroupId: string | null;
  openGroup: boolean;
  setOpenGroup: React.Dispatch<React.SetStateAction<boolean>>;
  groupHeader: any;
  groupVisitors: any[];
  groupDetailLoading: boolean;
  exportVisitorPdf: (title: string, visitors: any[]) => void;
  exportVisitorExcel: (title: string, visitors: any[]) => void;
  t: (key: string) => string;
  selectedVisitor?: any;
  setSelectedVisitor?: any;
  handleRemoveVisitor: () => void;
  handleAddInvitation: () => void;
  handleViewDetail: (visitor: any) => void;
  onHistoryApproval: () => void;
}

const TransactionVisitorDetail = ({
  selectedGroupId,
  openGroup,
  setOpenGroup,
  groupHeader,
  groupVisitors,
  groupDetailLoading,
  exportVisitorPdf,
  exportVisitorExcel,
  t,
  selectedVisitor,
  setSelectedVisitor,
  handleRemoveVisitor,
  handleAddInvitation,
  handleViewDetail,
  onHistoryApproval,
}: TransactionVisitorDetailProps) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search, 500);

  const filteredVisitors = useMemo(() => {
    return groupVisitors.filter((visitor) => {
      const matchesName = visitor.visitor_name
        ?.toLowerCase()
        .includes(debouncedSearch.trim().toLowerCase());

      const matchesStatus =
        statusFilter === 'all' ||
        visitor.visitor_status?.toLowerCase() === statusFilter.toLowerCase();

      return matchesName && matchesStatus;
    });
  }, [groupVisitors, debouncedSearch, statusFilter]);

  const totalCount = filteredVisitors.length;
  const totalPages = Math.ceil(totalCount / rowsPerPage);

  const startIndex = (page - 1) * rowsPerPage;

  const paginatedVisitors = filteredVisitors.slice(startIndex, startIndex + rowsPerPage);

  const from = totalCount === 0 ? 0 : startIndex + 1;
  const to = Math.min(startIndex + rowsPerPage, totalCount);

  useEffect(() => {
    setPage(1);
  }, [selectedGroupId, debouncedSearch, statusFilter]);

  const [selectedQrIds, setSelectedQrIds] = useState<(string | number)[]>([]);
  const [openQrDialog, setOpenQrDialog] = useState(false);

  const selectedQrVisitors = useMemo(
    () => filteredVisitors.filter((visitor) => selectedQrIds.includes(visitor.id)),
    [filteredVisitors, selectedQrIds],
  );

  const allSelected =
    filteredVisitors.length > 0 &&
    filteredVisitors.every((visitor) => selectedQrIds.includes(visitor.id));

  const someSelected =
    filteredVisitors.some((visitor) => selectedQrIds.includes(visitor.id));

  const handleSelectAll = (checked: boolean) => {
    setSelectedQrIds(
      checked
        ? filteredVisitors.map((visitor) => visitor.id)
        : []
    );
  };


  const handleSelectVisitor = (visitorId: string | number, checked: boolean) => {
    setSelectedQrIds((prev) =>
      checked
        ? [...new Set([...prev, visitorId])]
        : prev.filter((id) => id !== visitorId),
    );
  };

  const config = getConfig();

  const logoSrc = config.LOGO_URL || undefined;
  return (
    <Box
      flexGrow={1}
      p={2}
      sx={{
        height: { xs: 'auto', xl: '78vh' },
        overflow: 'auto',
      }}
    >
      {selectedGroupId ? (
        <>
          <TableContainer
            component={Paper}
            sx={{
              border: '1px solid #d6d6d6ff',
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 50 }}>
                    <IconButton size="small" onClick={() => setOpenGroup(!openGroup)}>
                      {openGroup ? <KeyboardArrowUpOutlined /> : <KeyboardArrowDownOutlined />}
                    </IconButton>
                  </TableCell>

                  <TableCell colSpan={10}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box display="flex" alignItems="center" gap={1}>
                        <CustomTextField
                          size="medium"
                          placeholder={t("search") + " " + t("visitor")}
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <IconSearch size={18} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            width: '280px',
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: 'background.paper',
                            },
                          }}
                        />
                        <FormControl size="medium" sx={{ minWidth: 150 }}>
                          <InputLabel id="visitor-status-label">Status</InputLabel>
                          <CustomSelect
                            labelId="visitor-status-label"
                            label="Status"
                            value={statusFilter}
                            onChange={(e: any) => setStatusFilter(e.target.value)}
                          >
                            <MenuItem value="all">All</MenuItem>
                            <MenuItem value="Preregis">Preregis</MenuItem>
                            <MenuItem value="Checkin">Check In</MenuItem>
                            <MenuItem value="Checkout">Check Out</MenuItem>
                            <MenuItem value="Waiting">Waiting</MenuItem>
                            <MenuItem value="Available">Available</MenuItem>
                          </CustomSelect>
                        </FormControl>
                      </Box>

                      <Box display="flex" gap={0.5}>
                        <Tooltip title="History Approval" arrow>
                          <Button
                            variant="contained"
                            size="medium"
                            color="primary"
                            startIcon={<IconCheck size={16} />}
                            sx={{ height: 36 }}
                            onClick={onHistoryApproval}
                          >
                            <Typography variant="caption" fontSize={'0.7rem'}>
                              History Approval
                            </Typography>
                          </Button>
                        </Tooltip>
                        <Tooltip title="Export PDF" arrow>
                          <Button
                            variant="contained"
                            size="medium"
                            color="error"
                            startIcon={<IconFileTypePdf size={16} />}
                            sx={{ height: 36 }}
                            onClick={() =>
                              exportVisitorPdf(groupHeader?.group_name ?? 'Visitors', groupVisitors)
                            }
                          >
                            <Typography variant="caption" fontSize={'0.7rem'}>
                              Export PDF
                            </Typography>
                          </Button>
                        </Tooltip>
                        <Tooltip title="Export Excel" arrow>
                          <Button
                            variant="contained"
                            size="medium"
                            color="success"
                            startIcon={<IconFileExport size={16} />}
                            sx={{ height: 36 }}
                            onClick={() =>
                              exportVisitorExcel(
                                groupHeader?.group_name ?? 'Visitors',
                                groupVisitors,
                              )
                            }
                          >
                            <Typography variant="caption" fontSize={'0.7rem'}>
                              Export Excel
                            </Typography>
                          </Button>
                        </Tooltip>
                      </Box>
                    </Box>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5, gap: 0.3 }}>
                      <Tooltip title="Select All" arrow>
                        <Checkbox
                          checked={allSelected}
                          indeterminate={someSelected && !allSelected}
                          onChange={(e) => handleSelectAll(e.target.checked)}
                          disabled={filteredVisitors.length === 0}
                        // size="small"
                        />
                      </Tooltip>

                      {selectedQrIds.length > 0 && (
                        <Tooltip title="View Selected QR Codes" arrow>
                          <IconButton
                            onClick={() => setOpenQrDialog(true)}
                            disableRipple
                            sx={{
                              color: 'white',
                              backgroundColor: '#055499!important',
                              width: 28,
                              height: 28,
                              cursor: 'pointer',
                              padding: 0.5,
                              borderRadius: '50%',
                              '&:hover': {
                                backgroundColor: 'success.dark',
                                color: 'white',
                              },
                            }}
                          >
                            <IconQrcode width={18} height={18} />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Visitor Name
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Email
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Phone
                  </TableCell>

                  {/* <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Identity ID
                  </TableCell> */}
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Organization
                  </TableCell>
                  {/* <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Visit Start
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Visit End
                  </TableCell> */}
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Location
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    Status
                  </TableCell>
                  <TableCell component="th" scope="row" sx={{ fontSize: '14px' }}>
                    {t('action')}
                  </TableCell>
                </TableRow>
              </TableHead>

              {openGroup && (
                <TableBody>
                  {groupDetailLoading ? (
                    // <TableRow>
                    //   <TableCell colSpan={10} align="center">
                    //     <CircularProgress size={40} thickness={4} />
                    //   </TableCell>
                    // </TableRow>
                    <VisitorSkeleton rows={5} />
                  ) : paginatedVisitors.length > 0 ? (
                    paginatedVisitors.map((visitor: any, index: number) => (
                      // <VisitorRow
                      //   key={visitor.id}
                      //   visitor={visitor}
                      //   index={startIndex + index}
                      //   selectedVisitor={selectedVisitor}
                      //   setSelectedVisitor={setSelectedVisitor}
                      //   handleRemoveVisitor={handleRemoveVisitor}
                      //   handleViewDetail={handleViewDetail}
                      //   qrSelected={selectedQrIds.includes(visitor.id)}
                      //   onQrSelect={(checked: boolean) =>
                      //     handleSelectVisitor(visitor.id, checked)
                      //   }
                      // />
                      <VisitorRow
                        key={visitor.id}
                        visitor={visitor}
                        index={startIndex + index}
                        selectedVisitor={selectedVisitor}
                        setSelectedVisitor={setSelectedVisitor}
                        handleRemoveVisitor={handleRemoveVisitor}
                        handleViewDetail={handleViewDetail}
                        qrSelected={selectedQrIds.includes(visitor.id)}
                        onQrSelect={(checked) =>
                          handleSelectVisitor(visitor.id, checked)
                        }
                        logoSrc={logoSrc}
                      />
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} align="center">
                        <Typography color="text.secondary">No visitor data</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              )}
            </Table>
          </TableContainer>
          {openGroup && !groupDetailLoading && totalCount > 0 && (
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
              mt={2}
              px={1}
            >
              <Typography variant="body2" color="text.secondary">
                Showing {from}–{to} of {totalCount} visitors
              </Typography>

              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, value) => setPage(value)}
                color="primary"
                shape="rounded"
                siblingCount={1}
                boundaryCount={1}
              />
            </Box>
          )}
        </>
      ) : (
        <Box
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          gap={1}
        >
          <img src={bg_nodata} width={150} />

          <Typography color="text.secondary" mt={2} variant="h5">
            {t('selectGroupFromTheList')}
          </Typography>

          <Button
            variant="contained"
            color="primary"
            startIcon={<IconPlus />}
            onClick={handleAddInvitation}
          >
            {t('add')} Invitation
          </Button>
        </Box>
      )}
      <VisitorBulkQRCodeDialog
        open={openQrDialog}
        onClose={() => setOpenQrDialog(false)}
        visitors={selectedQrVisitors}
        logoSrc={logoSrc}
      />
    </Box>
  );
};

export default TransactionVisitorDetail;

const VisitorSkeleton = ({ rows = 5 }: { rows?: number }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <TableRow key={index}>
          <TableCell>
            <Skeleton variant="circular" width={24} height={24} />
          </TableCell>

          <TableCell>
            <Box display="flex" alignItems="center" gap={1}>
              <Skeleton variant="circular" width={36} height={36} />
              <Skeleton variant="text" width={120} />
            </Box>
          </TableCell>

          <TableCell>
            <Skeleton variant="text" width={140} />
          </TableCell>

          <TableCell>
            <Skeleton variant="text" width={100} />
          </TableCell>

          <TableCell>
            <Skeleton variant="text" width={100} />
          </TableCell>

          <TableCell>
            <Skeleton variant="text" width={120} />
          </TableCell>

          <TableCell>
            <Skeleton variant="text" width={100} />
          </TableCell>

          <TableCell>
            <Skeleton variant="rounded" width={85} height={28} />
          </TableCell>

          <TableCell align="center">
            <Skeleton variant="circular" width={28} height={28} />
          </TableCell>
        </TableRow>
      ))}

    </>
  );
};
