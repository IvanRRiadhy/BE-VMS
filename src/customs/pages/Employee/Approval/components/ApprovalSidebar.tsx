import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Skeleton,
  Tooltip,
  Typography,
} from '@mui/material';
import { Stack, textAlign, width } from '@mui/system';
import {
  IconCalendarEvent,
  IconCalendarTime,
  IconFilter,
  IconFilterFilled,
  IconRefresh,
} from '@tabler/icons-react';
import { IconCheck, IconSearch, IconX } from '@tabler/icons-react';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';

type ApprovalSidebarProps = {
  mdUp: boolean;
  secdrawerWidth: number;
  loading: boolean;
  approvalData: any[];
  selectedId: string | null;
  searchKeyword: string;
  setSearchKeyword: (value: string) => void;
  hasMore: boolean;
  // setPage: React.Dispatch<React.SetStateAction<number>>;
  onSelectGroup: (group: any) => void;
  setShowDrawerFilterMore?: any;
  onOpenApprovalDialog: (
    e: React.MouseEvent<HTMLButtonElement>,
    group: any,
    action: 'Approve' | 'Reject',
  ) => void;
  onRefresh: () => void;
  loadingMore: boolean;
  onLoadMore: () => void;
};

const ApprovalSidebar = ({
  mdUp,
  secdrawerWidth,
  loading,
  approvalData,
  selectedId,
  searchKeyword,
  setSearchKeyword,
  hasMore,
  setShowDrawerFilterMore,
  // setPage,
  onSelectGroup,
  onOpenApprovalDialog,
  onRefresh,
  loadingMore,
  onLoadMore,
}: ApprovalSidebarProps) => {
  return (
    <Box
      sx={{
        width: mdUp ? secdrawerWidth : '100%',
        borderRight: '1px solid #eee',
        p: 2,
        pt: 2,
        overflow: 'auto',
        height: { xs: '100%', md: '100vh' },
      }}
    >
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h6" fontSize="1rem">
          Approval
        </Typography>
        <Tooltip title="Refresh Approval" arrow>
          <IconButton
            size="small"
            onClick={onRefresh}
            disabled={loading}
            sx={{
              color: 'white',
              borderRadius: '50%',
              transition: 'all 0.25s ease',
              backgroundColor: 'primary.main',
              '&:hover': {
                backgroundColor: 'primary.main',
                color: 'white',
                transform: 'rotate(90deg)',
              },
              '&:active': {
                transform: 'rotate(180deg) scale(0.9)',
              },
            }}
          >
            <IconRefresh size={20} />
          </IconButton>
        </Tooltip>
      </Box>

      <CustomTextField
        fullWidth
        size="small"
        placeholder="Search Approval"
        value={searchKeyword}
        onChange={(e: any) => setSearchKeyword(e.target.value)}
        sx={{
          mb: 2,
          paddingLeft: '0px !important',
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconSearch color="gray" size={18} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton edge="end" onClick={() => setShowDrawerFilterMore(true)}>
                <IconFilterFilled size={18} />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {loading ? (
        Array.from({ length: 10 }).map((_, i) => (
          <Box
            key={i}
            sx={{
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              padding: '10px',
              mb: 1,
            }}
          >
            <Skeleton variant="text" width="60%" height={24} />
            <Skeleton variant="text" width="40%" height={20} />
          </Box>
        ))
      ) : (
        <>
          {approvalData
            .filter((group: any) =>
              group.agenda?.toLowerCase().includes(searchKeyword.toLowerCase()),
            )
            .map((group: any) => (
              <Box
                key={`${group.approval_ticket_id}`}
                sx={{
                  backgroundColor: selectedId === group.approval_ticket_id ? '#e3f2fd' : '#f5f5f5',
                  borderRadius: '8px',
                  padding: '10px',
                  cursor: 'pointer',
                  mb: 1,
                  '&:hover': {
                    backgroundColor: selectedId === group.approval_ticket_id ? '#e3f2fd' : '#eee',
                  },
                }}
                onClick={() => onSelectGroup(group)}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center" gap={1} sx={{ width: '100%' }} justifyContent={'space-between'}>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{
                        width: '100%',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {group.agenda}
                    </Typography>

                    {group.approval_actor_status &&
                      group.approval_actor_status !== 'Pending' && (
                        <Typography
                          sx={{
                            width: '90px',
                            px: 1.2,
                            py: 0.3,
                            marginLeft: 'auto',
                            marginTop: '5px',
                            borderRadius: '12px',
                            fontSize: '14px',
                            fontWeight: 600,
                            border: '1px solid',
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                            borderColor:
                              group.approval_actor_status === 'Approved'
                                ? 'success.main'
                                : 'error.main',
                            backgroundColor: 'transparent',
                            color:
                              group.approval_actor_status === 'Approved' ? 'success.main' : '#D32F2F',
                          }}
                        >
                          {group.approval_actor_status}
                        </Typography>
                      )}
                  </Box>
                  {group.transaction_status !== 'Canceled' &&
                    group.approval_status === 'Pending' &&
                    group.approval_actor_status === 'Pending' && (
                      <Box display="flex" gap={0.5}>
                        <Tooltip title="Approve" arrow>
                          <IconButton
                            sx={{
                              // backgroundColor: '#4CAF50',
                              backgroundColor: 'primary.main',
                              borderRadius: '5px',
                              width: 30,
                              height: 30,
                              color: '#fff',
                              '&:hover': {
                                backgroundColor: 'primary.main',
                                color: '#fff',
                              },
                            }}
                            onClick={(e) => onOpenApprovalDialog(e, group, 'Approve')}
                          >
                            <IconCheck size={24} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Reject" arrow>
                          <IconButton
                            sx={{
                              backgroundColor: '#f44336',
                              color: '#fff',
                              borderRadius: '5px',
                              width: 30,
                              height: 30,
                              '&:hover': {
                                backgroundColor: '#d32f2f',
                                color: '#fff',
                              },
                            }}
                            onClick={(e) => onOpenApprovalDialog(e, group, 'Reject')}
                          >
                            <IconX size={24} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    )}

                  {/* approval_actor_status */}
                </Box>

                <Box display="flex" justifyContent="space-between" alignItems="center" mt={0.5}>
                  <Typography>{group.visitor_type_name}</Typography>
                  <Typography>{group.host_name}</Typography>
                </Box>
                <Stack spacing={0.75} sx={{ mt: 1 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <IconCalendarEvent size={18} color="#1976d2" stroke={1.8} />
                    <Typography variant="body1" color="text.secondary">
                      Start: {group.visitor_period_start}
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    <IconCalendarTime size={18} color="#1976d2" stroke={1.8} />
                    <Typography variant="body1" color="text.secondary">
                      End: {group.visitor_period_end}
                    </Typography>
                  </Stack>
                </Stack>

                <Typography
                  sx={{
                    width: '90px',
                    px: 1.2,
                    py: 0.3,
                    marginLeft: 'auto',
                    marginTop: '5px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    fontSize: '14px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    ...(group.approval_status === 'Pending' && {
                      backgroundColor: '#E0E0E0',
                      color: '#616161',
                    }),
                    ...(group.approval_status === 'Approved' && {
                      backgroundColor: 'success.main',
                      color: '#fff',
                    }),
                    ...(group.approval_status === 'Rejected' && {
                      backgroundColor: 'error.main',
                      color: '#fff',
                    }),
                  }}
                >
                  {group.approval_status}
                </Typography>
              </Box>
            ))}

          {hasMore && (
            <Box mt={2} textAlign="center">
              <Button
                variant="outlined"
                disabled={loadingMore}
                onClick={onLoadMore}
                fullWidth
              >
                {loadingMore ? 'Loading...' : 'Load More'}
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default ApprovalSidebar;
