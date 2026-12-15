import {
  Box,
  Button,
  CircularProgress,
  IconButton,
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
import { IconFileExport, IconFileSpreadsheet, IconFileTypePdf, IconPdf } from '@tabler/icons-react';

interface GroupVisitorTableProps {
  selectedGroupId: number | string | null;
  openGroup: boolean;
  setOpenGroup: React.Dispatch<React.SetStateAction<boolean>>;
  groupHeader: any;
  groupVisitors: any[];
  groupDetailLoading: boolean;
  exportVisitorPdf: (title: string, data: any[]) => void;
  exportVisitorExcel: (title: string, data: any[]) => void;
  formatDateTime: (value: any) => string;
  VisitorRow: React.ComponentType<{
    visitor: any;
    index: number;
  }>;
  bgNoData: string;
  t: (key: string) => string;
}

const GroupVisitorTable = ({
  selectedGroupId,
  openGroup,
  setOpenGroup,
  groupHeader,
  groupVisitors,
  groupDetailLoading,
  exportVisitorPdf,
  exportVisitorExcel,
  formatDateTime,
  VisitorRow,
  bgNoData,
  t,
}: GroupVisitorTableProps) => {
  return (
    <Box
      flexGrow={1}
      p={2}
      sx={{
        height: { xs: '100%', xl: '78vh' },
        // overflow: 'auto',
        overlow: 'hidden !important',
      }}
    >
      {selectedGroupId ? (
        <TableContainer component={Paper} sx={{ border: '1px solid #d6d6d6ff' }}>
          <Table aria-label="collapsible table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 50 }}>
                  <IconButton size="small" onClick={() => setOpenGroup(!openGroup)}>
                    {openGroup ? <KeyboardArrowUpOutlined /> : <KeyboardArrowDownOutlined />}
                  </IconButton>
                </TableCell>

                <TableCell colSpan={8}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography
                      sx={{
                        fontWeight: 'bold',
                        fontSize: '18px',
                      }}
                    >
                      {groupHeader?.group_name ?? '-'}
                    </Typography>

                    <Box display="flex" gap={0.5}>
                      <Tooltip title="Export PDF" arrow>
                        <Button
                          variant="contained"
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
                          color="success"
                          startIcon={<IconFileExport size={16} />}
                          sx={{ height: 36 }}
                          onClick={() =>
                            exportVisitorExcel(groupHeader?.group_name ?? 'Visitors', groupVisitors)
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
            </TableHead>

            <TableBody>
              <TableRow
                sx={{
                  backgroundColor: '#f7faff',
                }}
              >
                <TableCell width={50}>
                  <IconButton size="small" onClick={() => setOpenGroup(!openGroup)}>
                    {openGroup ? <KeyboardArrowUpOutlined /> : <KeyboardArrowDownOutlined />}
                  </IconButton>
                </TableCell>

                <TableCell colSpan={1}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Agenda
                    </Typography>
                    <Typography>{groupHeader?.agenda}</Typography>
                  </Box>
                </TableCell>

                <TableCell colSpan={1}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Visitor Type
                    </Typography>
                    <Typography>{groupHeader?.visitor_type_name}</Typography>
                  </Box>
                </TableCell>

                <TableCell colSpan={2}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Visit Start
                    </Typography>
                    <Typography>{formatDateTime(groupHeader?.visitor_period_start)}</Typography>
                  </Box>
                </TableCell>

                <TableCell colSpan={2}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Visit End
                    </Typography>
                    <Typography>
                      {groupHeader?.visitor_period_end === '9999-01-01T00:00:00'
                        ? '-'
                        : formatDateTime(
                          groupHeader?.visitor_period_end
                        )}
                    </Typography>
                  </Box>
                </TableCell>

                <TableCell colSpan={1}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      Host
                    </Typography>
                    <Typography>{groupHeader?.host_name}</Typography>
                  </Box>
                </TableCell>

                <TableCell />
              </TableRow>

              <TableRow>
                <TableCell sx={{ textAlign: 'center' }}>No </TableCell>
                <TableCell width="10%">Visitor Name</TableCell>
                <TableCell width="15%">Email</TableCell>
                {/* <TableCell width="15%">Citizenship ID</TableCell> */}
                <TableCell width="15%">Phone</TableCell>
                <TableCell width="15%">Organization</TableCell>
                <TableCell width="15%">Invitation Code</TableCell>
                <TableCell width="15%">Vehicle Type</TableCell>
                <TableCell width="15%">License Plate Number</TableCell>
                <TableCell width="15%">Status</TableCell>
              </TableRow>

              {groupDetailLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={`skeleton-${index}`}>
                    {Array.from({ length: 10 }).map((_, colIndex) => (
                      <TableCell key={colIndex}>
                        <Skeleton
                          variant="text"
                          animation="wave"
                          height={28}
                          width={colIndex === 0 ? '40%' : '80%'}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : groupVisitors.length > 0 ? (
                groupVisitors.map((visitor, index) => (
                  <VisitorRow key={visitor.id} visitor={visitor} index={index} />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={10} align="center">
                    <Typography color="text.secondary">No visitor data</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Box
          sx={{
            minHeight: {
              xs: 300,
              sm: '100%',
            },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            boxSizing: 'border-box',

            pt: '0 !important',
          }}
        >
          <Box
            component="img"
            src={bgNoData}
            sx={{
              width: {
                xs: 130,
                sm: 130,
              },
              height: 'auto',

              flexShrink: 0,
            }}
          />

          <Typography
            color="text.secondary"
            mt={2}
            variant="h5"
            sx={{
              textAlign: 'center',
              px: 2,
              fontSize: {
                xs: '1.1rem',
                sm: '1.1rem',
              },
            }}
          >
            {t('selectGroupFromTheList')}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default GroupVisitorTable;
