import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Box,
  Grid2 as Grid,
  IconButton,
  Portal,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
import type { AlertColor } from '@mui/material/Alert';
import PageContainer from 'src/components/container/PageContainer';
import iconAdd from '../../../..//assets/images/svgs/add-circle.svg';
import TopCard from 'src/customs/components/cards/TopCard';
import { CreateVisitorRequestSchema } from 'src/customs/api/models/Admin/Visitor';
import {
  getAllVisitorPagination,
  getEmployeeById,
  getVisitorFormTransaction,
  getVisitorTransactionByIds,
  updateExtend,
} from 'src/customs/api/admin';
import { axiosInstance2 } from 'src/customs/api/interceptor';
import { IconLink, IconLogout, IconUserPlus } from '@tabler/icons-react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import EmployeeDetailDialog from '../Components/Dialog/EmployeeDetailDialog';
import { getShareLinkById } from 'src/customs/api/Admin/ShareLink';
import { showConfirmDelete, showSwal } from 'src/customs/components/alerts/alerts';
import CreateLinkDialog from '../ShareLink/components/CreateLinkDialog';
import DetailLinkDialog from '../../admin/content/Visitor/Trx/components/Dialog/DetailLinkDialog';
import SendEmailDialog from '../Components/Dialog/SendEmailDialog';
import { formatDateTime } from 'src/utils/formatDatePeriodEnd';
import RelatedInvitationDialog from '../Components/Dialog/RelatedInvitationDialog';
import InvitationShareDialog from '../../admin/content/Visitor/Trx/components/Dialog/InvitationShareDialog';
import ShareLinkDialog from '../../admin/content/Visitor/Trx/components/Dialog/ShareLinkDialog';
import ConfirmUnsavedDialog from 'src/customs/pages/admin/components/ConfirmUnsavedDialog';
import { QuickAccessDialog } from '../Components/Dialog/QuickAccessDialog';
import useInvitationVisitorType from 'src/hooks/Invitation/useInvitationVisitorType';
import { useDebounce } from 'src/hooks/useDebounce';
import { useInvitationVisitorEmployee } from 'src/hooks/Invitation/useInvitationVisitorEmployee';
import { cancelVisitor } from 'src/customs/api/users';
import VisitorDetailPanel from './components/VisitorDetailPanel';
import VisitorListTable from './components/VisitorListTable';
import { useTranslation } from 'react-i18next';
import { useQuickAccessPagination } from 'src/hooks/Visitor/useQuickAccessPagination';
import { useQuickAccessMutation } from 'src/hooks/Visitor/useQuickAccesMutation';
import GlobalBackdropLoading from '../../Operator/Components/GlobalBackdrop';
import { useShareLinkMutation } from 'src/hooks/Visitor/useShareLinkMutation';
import { useTransactionVisitorPagination } from 'src/hooks/Visitor/Transaction/useTransactionPagination';
import { useTransactionVisitorDetail } from 'src/hooks/Visitor/Transaction/useTransactionVisitorDetail';
import TransactionVisitorList from './components/TransactionVisitorList';
import { useProfile } from 'src/hooks/Profile/useProfile';
import { useTransactionVisitorMutation } from 'src/hooks/Visitor/Transaction/useTransactionMutation';
import PreRegistrationDialog from './components/PraRegistrationDialog';
import FilterTransaction from './components/FilterMoreContent';
import InvitationVisitorDialog from '../../admin/content/Visitor/Trx/components/Dialog/InvitationVisitorDialog';
import ExtendVisitDialog from '../../Operator/Dialog/ExtendVisitDialog';
import VisitorFilterSidebar from '../../admin/content/Visitor/Transaction/components/VisitorFilterSidebar';
import VisitorDetailDialog from '../../admin/content/Visitor/Transaction/components/VisitorDetailDialog';
import { IconLogin } from '@tabler/icons-react';
import HistoryApprovalDialog from '../../admin/content/Visitor/Transaction/components/HistoryApprovalDialog';
import { useDetailShareLink } from 'src/hooks/Visitor/useShareLinkPagination';
import useInvitationSite from 'src/hooks/Invitation/useInvitationSite';

type Group = {
  id: string;
  name: string;
  agenda: string;
  rows: any[];
};

const Content = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [edittingId, setEdittingId] = useState('');
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [pendingEditId, setPendingEditId] = useState<string | null>(null);
  const defaultFormData = useMemo(() => CreateVisitorRequestSchema.parse({}), []);
  const [formDataAddVisitor, setFormDataAddVisitor] = useState(defaultFormData);
  const [selectedShareLink, setSelectedShareLink] = useState<any>(null);

  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: AlertColor;
  }>({ open: false, message: '', severity: 'info' });

  const isFormChanged = JSON.stringify(formDataAddVisitor) !== JSON.stringify(defaultFormData);
  const [openInvitationVisitor, setOpenInvitationVisitor] = useState(false);
  const [openPreRegistration, setOpenPreRegistration] = useState(false);
  const [flowTarget, setFlowTarget] = useState<'invitation' | 'preReg' | null>(null);
  // Employee Detail
  const [openEmployeeDialog, setOpenEmployeeDialog] = useState(false);
  const [employeeError, setEmployeeError] = useState<string | null>(null);
  const [visitorError, setVisitorError] = useState<string | null>(null);
  const [visitorDetail, setVisitorDetail] = useState<any[]>([]);
  const [openRelatedInvitation, setOpenRelatedInvitation] = useState(false);
  const [selectedSite, setSelectedSite] = useState<any | null>(null);
  const [wizardKey, setWizardKey] = useState(0);
  const [generatedLink, setGeneratedLink] = useState('');
  const [openInviteViaLinkEmail, setOpenInviteViaLinkEmail] = useState(false);
  const [openDetailShareLink, setOpenDetailShareLink] = useState(false);
  const [openDetailLink, setOpenDetailLink] = useState(false);
  const [openCreateLink, setOpenCreateLink] = useState(false);
  const [pendingPayload, setPendingPayload] = useState<any>(null);
  const [openSendEmail, setOpenSendEmail] = useState(false);
  const [expiredAt, setExpiredAt] = useState<string | null>(null);
  const [openQuickAccess, setOpenQuickAccess] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const { data: profile } = useProfile();
  // const [tableRowVisitors, setTableRowVisitors] = useState<any[]>([]);
  const { t } = useTranslation();

  const resetRegisteredFlow = () => {
    setSelectedSite(null);
    setFormDataAddVisitor(defaultFormData);
  };
  const handleDialogClose = () => {
    setOpenInvitationVisitor(false);
    setOpenPreRegistration(false);
    resetRegisteredFlow();
  };
  const [showDrawerFilterMore, setShowDrawerFilterMore] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [disabledIndexes, setDisabledIndexes] = useState<number[]>([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [selectedShareLinkId, setSelectedShareLinkId] = useState<string | null>(null);
  const secdrawerWidth = 350;
  const [groupVisitors, setGroupVisitors] = useState<any[]>([]);

  const handleEmployeeClick = (employeeId: string) => {
    setSelectedEmployeeId(employeeId);
    setOpenEmployeeDialog(true);
  };

  const {
    data: employeeDetail,
    isLoading: employeeLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['employee', selectedEmployeeId],
    queryFn: async () => {
      const res = await getEmployeeById(selectedEmployeeId!);
      return res.collection ?? [];
    },
    enabled: !!selectedEmployeeId,
    // retry: 1,
  });

  const handleCloseEmployeeDialog = () => {
    setOpenEmployeeDialog(false);
    // setEmployeeDetail(null);
    setEmployeeError(null);
  };
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('lg'));

  const [searchHost, setSearchHost] = useState<any>('');
  const [appliedFilters, setAppliedFilters] = useState<any>({
    status: undefined,
    visitor_status: '',
    visitor_type: '',
    visitor_role: '',
    organization: '',
    site_id: '',
    is_block: '',
    transaction_status: '',
    emergency_situation: '',
    start_date: '',
    end_date: '',
    visitor_type_id: '',
  });

  const queryClient = useQueryClient();
  const [sortDir, setSortDir] = useState<string>('desc');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [searchAgenda, setSearchAgenda] = useState('');
  const debouncedSearchAgenda = useDebounce(searchAgenda, 300);
  const [openGroup, setOpenGroup] = useState(true);
  const [selectedVisitor, setSelectedVisitor] = useState<any>(null);
  const [historyApprovalOpen, setHistoryApprovalOpen] = useState(false);
  const {
    data: tableTransaction,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useTransactionVisitorPagination({
    rowsPerPage,
    sortDir,
    search: debouncedSearchAgenda,
    filters: appliedFilters,
  });

  const getTransactionStatus = (item: any) => {
    const systemTz = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const now = dayjs().tz(systemTz);
    const periodEnd = dayjs.utc(item.visitor_period_end).tz(systemTz);

    if (item.transaction_status !== 'Canceled' && periodEnd.isValid() && now.isAfter(periodEnd)) {
      return 'Expired';
    }

    return item.transaction_status;
  };

  const tableRowVisitors = useMemo(() => {
    return (
      tableTransaction?.pages.flatMap((page) =>
        page.collection.map((item: any) => ({
          id: item.id,
          agenda: item.agenda || '-',
          visitor_type_id: item.visitor_type_id,
          visitor_type: item.visitor_type_name || '-',
          site_id: item.site_id,
          host_name: item.host_name || '-',

          visitor_period_start: formatDateTime(item.visitor_period_start),
          visitor_period_end:
            item.visitor_period_end === '9999-01-01T00:00:00'
              ? '-'
              : formatDateTime(item.visitor_period_end, item.extend_visitor_period),

          invitation_code: item.invitation_code || '-',
          invited_by: item.invited_by || '-',
          remarks: item.remarks,

          // status yang digunakan UI
          transaction_status: getTransactionStatus(item),

          // optional: simpan status asli kalau nanti dibutuhkan
          original_transaction_status: item.transaction_status,
        })),
      ) ?? []
    );
  }, [tableTransaction]);

  const totalFilteredRecords = tableTransaction?.pages[0]?.RecordsFiltered ?? 0;
  const totalRecords = tableTransaction?.pages[0]?.RecordsTotal ?? 0;

  const {
    data: detailData,
    isLoading: groupDetailLoading,
    refetch: refetchGroupDetail,
  } = useTransactionVisitorDetail(selectedGroupId as string);

  const [loadedGroupId, setLoadedGroupId] = useState<string | null>(null);

  const getVisitorStatus = (visitor: any) => {
    const systemTz = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const now = dayjs().tz(systemTz);

    const periodEnd = dayjs.utc(visitor.visitor_period_end).tz(systemTz);

    const canExpire =
      visitor.visitor_status === 'Preregis' ||
      visitor.visitor_status === 'Checkin' ||
      visitor.visitor_status === 'Available' ||
      visitor.visitor_status === 'Waiting';

    if (canExpire && periodEnd.isValid() && now.isAfter(periodEnd)) {
      return 'Expired';
    }

    return visitor.visitor_status;
  };

  useEffect(() => {
    if (!selectedGroupId || groupDetailLoading) return;

    const visitors = (detailData?.collection ?? []).map((visitor: any) => ({
      ...visitor,
      visitor_status: getVisitorStatus(visitor),
    }));

    setGroupVisitors(visitors);
    setLoadedGroupId(selectedGroupId);
  }, [detailData, selectedGroupId, groupDetailLoading]);

  const isVisitorLoading = groupDetailLoading || loadedGroupId !== selectedGroupId;

  const groupHeader = detailData?.collection?.[0] ?? null;

  // const [quickSearch, setQuickSearch] = useState('');
  // const [quickPage, setQuickPage] = useState(0);
  // const [quickRowsPerPage, setQuickRowsPerPage] = useState(10);

  // const { data: quickAccessResult, isLoading: isLoadingQuickAccess } = useQuickAccessPagination({
  //   page: quickPage,
  //   rowsPerPage: quickRowsPerPage,
  //   search: quickSearch,
  // });

  // const { createMutation: createQuickAccess } = useQuickAccessMutation();

  // const processedQuickAccessData = useMemo(() => {
  //   if (!quickAccessResult?.collection) return [];

  //   return quickAccessResult.collection
  //     .map((item: any) => {
  //       const isExpired =
  //         item.visitor_period_end && dayjs(item.visitor_period_end).isBefore(dayjs(), 'day');

  //       return {
  //         id: item.id,
  //         visitor_type: item.visitor_type_name || '-',
  //         name: item.visitor_name || '-',
  //         // identity_id: item.visitor_identity_id || '-',
  //         email: item.visitor_email || '-',
  //         organization: item.visitor_organization_name || '-',
  //         receiver_name: item.receiver_name || '-',
  //         invitation_code: item.invitation_code || '-',
  //         phone: item.visitor_phone || '-',
  //         visitor_period_start: item.visitor_period_start || '-',
  //         visitor_period_end: formatDateTime(item.visitor_period_end,item.extend_visitor_period),
  //         invitation_created_at: item.invitation_created_at,
  //         host: item.host ?? '-',
  //         visitor_status: isExpired ? 'Expired' : item.visitor_status || '-',
  //       };
  //     })
  //     .sort((a: any, b: any) => {
  //       const dateA = a.invitation_created_at ?? a.visitor_period_start;
  //       const dateB = b.invitation_created_at ?? b.visitor_period_start;

  //       return dayjs(dateB).valueOf() - dayjs(dateA).valueOf();
  //     })
  //     .map(({ invitation_created_at, ...rest }: any) => rest);
  // }, [quickAccessResult]);

  const visitorTableData = {
    // data: visitorDataAll,
    // dataQuickAccess: processedQuickAccessData,
    // RecordsFiltered: processedData.length,
    // RecordsTotal: processedData.length,
  };

  const cards = [
    {
      title: 'Total Transaction',
      icon: IconUserPlus,
      subTitle: `${totalFilteredRecords}`,
      color: 'none',
    },
    // {
    //   title: 'Check In',
    //   icon: IconLogin,
    //   subTitle: `0`,
    //   subTitleSetting: 10,
    //   color: 'none',
    // },
    // {
    //   title: 'Check Out',
    //   icon: IconLogout,
    //   subTitle: `0`,
    //   subTitleSetting: 10,
    //   color: 'none',
    // },
    {
      title: t('add') + ' Invitation',
      icon: IconUserPlus,
      subTitle: iconAdd,
      subTitleSetting: 'image',
      color: 'none',
    },
    {
      title: t('shareLink'),
      icon: IconLink,
      subTitle: iconAdd,
      subTitleSetting: 'image',
      color: 'none',
    },
    // {
    //   title: t('quickAccess'),
    //   icon: IconBolt,
    //   subTitle: iconAdd,
    //   subTitleSetting: 'image',
    //   color: 'none',
    // },
  ];

  const handleCloseDialog = () => {
    setSelectedSite(null);
    setOpenInvitationVisitor(false);
    setOpenPreRegistration(false);
    handleDialogClose();
  };

  const handleAddInvitation = () => {
    setEdittingId('');
    setFormDataAddVisitor(defaultFormData);
    setSelectedSite(null);
    setPendingEditId(null);
    setIsAddTransaction(false);
    setOpenInvitationVisitor(true);
  };

  const handleSuccess = () => {
    setSelectedSite(null);
    setFormDataAddVisitor(defaultFormData);
    queryClient.invalidateQueries({ queryKey: ['visitors'] });
    handleCloseDialog();
  };

  const openDiscardForCloseAdd = () => {
    setConfirmDialogOpen(true);
  };

  const handleCancelDiscard = () => {
    setConfirmDialogOpen(false);
    setPendingEditId(null);
  };

  const resetFormData = () => {
    setFormDataAddVisitor(defaultFormData);
    setEdittingId('');
  };

  const confirmDiscardAndClose = () => {
    resetFormData();
    setWizardKey((k) => k + 1);
    setConfirmDialogOpen(false);
    handleCloseDialog();
  };

  const selectedVisitorData = useMemo(() => {
    return visitorDetail
      .filter((_, index) => selected.includes(index))
      .map((v, i) => ({
        id: v.id,
        name: v.visitor_name,
        phone: v.visitor_phone,
        email: v.visitor_email,
        agenda: v.agenda,
        visitor_period_start: formatDateTime(v.visitor_period_start),
        visitor_period_end: formatDateTime(v.visitor_period_end, v.extend_visitor_period),
        vehicle_type: v.vehicle_type,
        vehicle_plate_number: v.vehicle_plate_number || '-',
        site: v.site_place_name || '-',
        visitor_status: v.visitor_status,
      }));
  }, [visitorDetail, selected]);

  const handleCloseRelation = () => {
    setOpenRelatedInvitation(false);
    setVisitorDetail([]);
    setSelected([]);
    setVisitorError(null);
  };

  const [vtLoading, setVtLoading] = useState(false);
  // const [sites, setSites] = useState<any[]>([]);
  const [employee, setEmployee] = useState<any[]>([]);
  const debounceSearch = useDebounce(searchHost, 400);
  const { data: allVisitorEmployee = [], isLoading: isLoadingEmployee } =
    useInvitationVisitorEmployee({
      search: debounceSearch,
      start: 0,
      length: 10,
    });

  const {
    visitorType,
    isLoading: isLoadingVisitorType,
    isFetching,
  } = useInvitationVisitorType({
    start: 0,
    length: 10,
  });
  const { deleteMutation, createMutation, sendEmailMutation } = useShareLinkMutation();

  const { sites, loading: isLoadingSites } = useInvitationSite();

  const handleDeleteLink = async (id: string) => {
    try {
      const confirm = showConfirmDelete(t('confirmDelete', { name: 'Share Link' }));
      if (!confirm) return;

      // await deleteShareLink(id);
      await deleteMutation.mutateAsync(id);
      showSwal('success', t('deleteSuccess', { name: 'Share Link' }));
    } catch (error: any) {
      showSwal('error', error?.response.data.message || t('deleteFailed', { name: 'Share Link' }));
    }
  };

  const handleCopyLink = async (link: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(link);
      } else {
        const textArea = document.createElement('textarea');

        textArea.value = link;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';

        document.body.appendChild(textArea);

        textArea.focus();
        textArea.select();

        const copied = document.execCommand('copy');

        document.body.removeChild(textArea);

        if (!copied) {
          throw new Error('Failed to copy');
        }
      }

      showSwal('success', 'Link copied to clipboard.');
    } catch (error) {
      console.error('Copy link failed:', error);
      showSwal('error', 'Failed to copy link.');
    }
  };

  const handleAddShareLink = () => {
    setOpenCreateLink(true);
  };

  const getExpireText = () => {
    if (!expiredAt) return '';

    const now = new Date();
    const expireDate = new Date(expiredAt);

    const diffMs = expireDate.getTime() - now.getTime();

    if (diffMs <= 0) return '0';

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
    }

    return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
  };

  const handleSendInvitation = async (emails: any) => {
    const validEmails = emails.filter((email: any) => email?.trim() !== '');

    if (!validEmails.length || !selectedShareLinkId) {
      showSwal('error', t('pleaseSendAtleastOneEmail'));
      return;
    }
    try {
      const payload = {
        emails: emails,
      };

      await sendEmailMutation.mutateAsync({
        id: selectedShareLinkId,
        payload: {
          emails: validEmails,
        },
      });
      showSwal('success', t('successSendInvitation'));
    } catch (error: any) {
      showSwal('error', error?.response.data.message || 'Failed to send invitation');
    }
  };

  const handleOpenInviteDialog = async (row: any) => {
    const res = await getShareLinkById(row.id);
    setSelectedShareLink(res.collection);

    setSelectedShareLinkId(row.id);
    setGeneratedLink(row.shorten_url || row.url);
    setExpiredAt(row.expired_at);
    setOpenInviteViaLinkEmail(true);
  };

  const handleSendEmail = async (emails: string[]) => {
    try {
      const finalPayload = {
        ...pendingPayload,
        emails: emails,
      };
      await createMutation.mutateAsync(finalPayload);
      setOpenSendEmail(false);
      setOpenCreateLink(false);
      showSwal('success', t('successSendShareLink'));
    } catch (err: any) {
      showSwal('error', err?.response?.data?.msg || 'Failed to send share link');
    }
  };

  const handleCreateLink = async (payload: any) => {
    try {
      await createMutation.mutateAsync(payload);

      setOpenCreateLink(false);
      showSwal('success', t('createSuccess', { name: 'Share Link' }));
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.msg ||
        err?.response?.data?.message ||
        err?.message ||
        err?.msg ||
        'Failed to create share link';

      showSwal('error', errorMessage);
    }
  };

  // const handleCreateQuickAccess = async (payload: any) => {
  //   try {
  //     await createQuickAccess.mutateAsync(payload);

  //     showSwal('success', t('createSuccess', { name: 'Quick Access' }));

  //     setOpenQuickAccess(false);
  //   } catch (error: any) {
  //     showSwal(
  //       'error',
  //       error?.response?.data?.message || t('createdFailed', { name: 'Quick Access' }),
  //     );
  //     throw error;
  //   }
  // };

  // const handleQuickSearch = useCallback((keyword: string) => {
  //   setQuickPage(0);
  //   setQuickSearch(keyword);
  // }, []);

  // const filteredVisitors = tableRowVisitors.filter((item) => {
  //   const keyword = searchAgenda.trim().toLowerCase();

  //   return (
  //     item.agenda?.toLowerCase().includes(keyword) ||
  //     item.host_name?.toLowerCase().includes(keyword)
  //   );
  // });

  const filteredVisitors = tableRowVisitors;

  const { cancelMutation, removeMutation } = useTransactionVisitorMutation();

  const handleCancel = async (id: string) => {
    try {
      await cancelMutation.mutateAsync(id);

      showSwal('success', 'Successfully cancelled visitor');
    } catch (error: any) {
      showSwal('error', error?.msg ?? 'Failed to cancel visitor');
    }
  };

  const requestCloseDialog = () => {
    if (isFormChanged) {
      openDiscardForCloseAdd();
    } else {
      handleCloseDialog();
    }
  };

  const [filters, setFilters] = useState<any>({
    status: undefined,
    visitor_type: '',
    visitor_role: '',
    organization: '',
    site_id: '',
    is_employee: '',
    is_block: '',
    transaction_status: '',
    emergency_situation: '',
    start_date: '',
    end_date: '',
    visitor_type_id: '',
  });

  const [page, setPage] = useState(0);

  const handleApplyFilter = () => {
    setAppliedFilters({
      // status: selectedType === 'All' ? undefined : statusMap[selectedType],
      ...filters,
    });

    setPage(0);
    setSelectedGroupId(null);
    setGroupVisitors([]);
    // setShowDrawerFilterMore(false);
  };

  const handleResetFilter = () => {
    const empty = {
      visitor_status: '',
      visitor_type: '',
      visitor_role: '',
      organization: '',
      site_id: '',
      is_block: '',
      transaction_status: '',
      emergency_situation: '',
      start_date: '',
      end_date: '',
      visitor_type_id: '',
    };

    setFilters(empty);
    setAppliedFilters({
      status: undefined,
      ...empty,
    });

    //  setSearch('');
    //  setSelectedType('All');
    setPage(0);
  };

  // const [loadingAddTransaction, setLoadingAddTransaction] = useState(false);
  const [duplicateData, setDuplicateData] = useState<any>(null);
  const [isAddTransaction, setIsAddTransaction] = useState(false);
  const handleAdd = async (group: any) => {
    try {
      // setLoadingAddTransaction(true);

      const response = await getVisitorFormTransaction(group.id);
      const data = response?.collection;

      if (!data) return;

      setDuplicateData({
        group: {
          ...group,
          group_name: data.group_name ?? group.group_name,
        },
        visitors: [
          {
            ...data,
            visitor_name: '',
            visitor_email: '',
            visitor_phone: '',
            visitor_identity_id: '',
            visitor_organization_name: '',
            visitor_role: '',
          },
        ],
      });

      setFormDataAddVisitor({
        ...data,
        transaction_visitor_id: data.transaction_visitor_id ?? group.id,
        visitor_name: '',
        visitor_email: '',
        visitor_phone: '',
        visitor_identity_id: '',
        visitor_organization_name: '',
        visitor_role: '',
      });

      setIsAddTransaction(true);

      setWizardKey((prev) => prev + 1);
      setOpenInvitationVisitor(true);
    } catch (error: any) {
      showSwal('error', error?.response?.data?.msg ?? 'Failed to get visitor form');
    }
  };

  const [openExtendVisit, setOpenExtendVisit] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(null);
  const [applyToAll, setApplyToAll] = useState(false);

  const durationOptions = [15, 30, 60, 120, 360];

  const handleOpenExtend = (visitor: any) => {
    setSelectedVisitor(visitor);
    setSelectedMinutes(null);
    setApplyToAll(false);
    setOpenExtendVisit(true);
  };

  const [loadingAccess, setLoadingAccess] = useState(false);

  const handleExtend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedVisitor?.id || !selectedMinutes || loadingAccess) {
      return;
    }

    try {
      setLoadingAccess(true);

      const payload = {
        id: selectedVisitor.id,
        period: selectedMinutes,
        // apply_to_all: applyToAll,
      };

      await updateExtend(payload);
      await Promise.all([
        refetchGroupDetail(),
        refetch(),
      ]);

      showSwal('success', 'Successfully extended visitor');
      setOpenExtendVisit(false);
      setSelectedMinutes(null);
      setApplyToAll(false);
      setSelectedVisitor(null);
    } catch (error: any) {
      showSwal('error', error?.response?.data?.msg || 'Failed Extend Time');
    } finally {
      setLoadingAccess(false);
    }
  };

  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [detailVisitor, setDetailVisitor] = useState<any>(null);

  const handleViewDetail = (visitor: any) => {
    setDetailVisitor(visitor);
    setDetailDialogOpen(true);
  };
  const userTimezone = dayjs.tz.guess();
  const toUtcStart = (date: string) => dayjs.tz(date, userTimezone).utc().format();

  const toUtcEnd = (date: string) => dayjs.tz(date, userTimezone).add(1, 'day').utc().format();

  const handleRefresh = async () => {
    try {
      setSelectedGroup(null);
      setSelectedGroupId(null);
      setGroupVisitors([]);

      await refetch();
    } catch (error) {
      console.error('Failed to refresh transaction visitor:', error);
    }
  };

  const [selectedDetailShareLinkId, setSelectedDetailShareLinkId] = useState<string | null>(null);

  const { data: detailVisitorList = [], isLoading: isLoadingDetail } = useDetailShareLink(
    selectedDetailShareLinkId as any,
    openDetailLink,
  );

  const handleDetailLink = (row: any) => {
    setSelectedDetailShareLinkId(row.id);
    setOpenDetailLink(true);
  };

  return (
    <>
      <PageContainer title="Invitation" description="invitation page">
        <Box>
          <Grid container spacing={1}>
            <Grid size={{ xs: 12, lg: 12 }}>
              <TopCard
                cardMarginBottom={1}
                items={cards}
                onImageClick={(_, index) => {
                  if (index === 1) {
                    // setFlowTarget('preReg');
                    handleAddInvitation();
                  } else if (index === 2) {
                    setOpenDetailShareLink(true);
                    //  } else if (index === 3) {
                    // /   setOpenQuickAccess(true);
                    // }else {
                  }
                }}
                size={{ xs: 12, lg: 4 }}
              />
            </Grid>
            <Box
              sx={{
                display: 'flex',
                flexDirection: mdUp ? 'row' : 'column',
                backgroundColor: '#fff',
                height: '100%',
                width: '100%',
                // overflow: 'hidden',
                marginTop: '5px',
              }}
            >
              <VisitorFilterSidebar
                mdUp={mdUp}
                filters={filters}
                setFilters={setFilters}
                onDateRangeChange={(startDate: any, endDate: any) => {
                  setAppliedFilters((prev: any) => ({
                    ...prev,
                    start_date: startDate ? toUtcStart(startDate) : undefined,
                    end_date: endDate ? toUtcEnd(endDate) : undefined,
                  }));

                  setSelectedGroupId(null);
                  setGroupVisitors([]);
                }}
                onVisitorTypeChange={(visitorTypeId) => {
                  setAppliedFilters((prev: any) => ({
                    ...prev,
                    visitor_type_id: visitorTypeId,
                  }));

                  setSelectedGroupId(null);
                  setGroupVisitors([]);
                }}
                totalFilteredRecords={totalFilteredRecords}
              />

              <TransactionVisitorList
                mdUp={mdUp}
                secdrawerWidth={secdrawerWidth}
                loading={isLoading}
                loadingMore={isFetchingNextPage}
                searchAgenda={searchAgenda}
                setSearchAgenda={setSearchAgenda}
                setShowDrawerFilterMore={setShowDrawerFilterMore}
                filteredVisitors={filteredVisitors}
                selectedGroup={selectedGroup}
                setSelectedGroup={setSelectedGroup}
                setSelectedGroupId={setSelectedGroupId}
                hasMore={hasNextPage ?? false}
                isFetchingNextPage={isFetchingNextPage}
                fetchNextPage={fetchNextPage}
                handleCancel={handleCancel}
                profile={profile}
                handleAdd={handleAdd}
                handleRefresh={handleRefresh}
              />
              <Box
                p={2}
                sx={{
                  height: { xs: 'auto', xl: '78vh' },
                  overflow: 'hidden',
                  display: 'flex',
                  // width: '100%',
                  flexGrow: 1,
                  flexDirection: {
                    xs: 'column',
                    md: 'row',
                  },
                  gap: 1,
                }}
              >
                {/* List */}
                <VisitorListTable
                  selectedGroupId={selectedGroupId}
                  groupHeader={groupHeader}
                  groupVisitors={groupVisitors}
                  groupDetailLoading={isVisitorLoading}
                  selectedVisitor={selectedVisitor}
                  setSelectedVisitor={setSelectedVisitor}
                  openGroup={openGroup}
                  setOpenGroup={setOpenGroup}
                  handleAddInvitation={handleAddInvitation}
                  handleExtend={handleOpenExtend}
                  handleViewDetail={handleViewDetail}
                  onHistoryApproval={() => setHistoryApprovalOpen(true)}
                  onRefreshGroup={refetchGroupDetail}
                />
                {/* Detail From List */}
                {/* {selectedVisitor && (
                  <VisitorDetailPanel selectedVisitor={selectedVisitor} tab={tab} setTab={setTab} />
                )} */}
              </Box>
            </Box>
          </Grid>
        </Box>
      </PageContainer>

      <VisitorDetailDialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        visitor={detailVisitor}
      />

      <ExtendVisitDialog
        open={openExtendVisit}
        onClose={() => setOpenExtendVisit(false)}
        durationOptions={durationOptions}
        selectedMinutes={selectedMinutes}
        setSelectedMinutes={setSelectedMinutes}
        applyToAll={applyToAll}
        onApplyToAllChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          setApplyToAll(event.target.checked)
        }
        onSubmit={handleExtend}
      />

      <InvitationVisitorDialog
        open={openInvitationVisitor}
        onClose={handleDialogClose}
        handleDialogClose={handleDialogClose}
        handleCloseDialog={handleCloseDialog}
        openDiscardForCloseAdd={openDiscardForCloseAdd}
        isFormChanged={isFormChanged}
        wizardKey={wizardKey}
        formDataAddVisitor={formDataAddVisitor}
        setFormDataAddVisitor={setFormDataAddVisitor}
        edittingId={edittingId}
        handleSuccess={handleSuccess}
        visitorType={visitorType}
        sites={sites}
        employee={allVisitorEmployee}
        allVisitorEmployee={allVisitorEmployee}
        vtLoading={vtLoading}
        search={setSearchHost}
        isLoadingEmployee={isLoadingEmployee}
        duplicateData={duplicateData}
        isAddTransaction={isAddTransaction}
      />

      {/* Add Pre registration */}
      <PreRegistrationDialog
        open={openPreRegistration}
        onClose={requestCloseDialog}
        formData={formDataAddVisitor}
        setFormData={setFormDataAddVisitor}
        edittingId={edittingId}
        wizardKey={wizardKey}
        onSuccess={handleSuccess}
        visitorType={visitorType}
        sites={sites}
        employee={allVisitorEmployee}
        allVisitorEmployee={allVisitorEmployee}
        vtLoading={vtLoading}
        search={setSearchHost}
        isLoadingEmployee={isLoadingEmployee}
        duplicateData={duplicateData}
      // isAddTransaction={isAddTransaction}
      />

      {/* <QuickAccessDialog
        open={openQuickAccess}
        onClose={() => setOpenQuickAccess(false)}
        visitorTableData={visitorTableData.dataQuickAccess}
        loading={isLoadingQuickAccess}
        handleEmployeeClick={handleEmployeeClick}
        onSubmit={handleCreateQuickAccess}
        page={quickPage}
        setPage={setQuickPage}
        setRowsPerPage={setQuickRowsPerPage}
        searchKeyword={quickSearch}
        onSearch={handleQuickSearch}
        totalCount={quickAccessResult?.RecordsFiltered ?? 0}
      /> */}

      {/* Employee Detail */}
      <EmployeeDetailDialog
        open={openEmployeeDialog}
        onClose={handleCloseEmployeeDialog}
        employeeDetail={employeeDetail}
        employeeLoading={employeeLoading}
        employeeError={employeeError}
        axiosInstance2={axiosInstance2}
      />

      {/* Related Visitor */}
      <RelatedInvitationDialog
        open={openRelatedInvitation}
        onClose={handleCloseRelation}
        visitorDetail={visitorDetail}
        selected={selected}
        setSelected={setSelected}
        disabledIndexes={disabledIndexes}
        selectedVisitorData={selectedVisitorData}
      />

      {/* Share Link */}
      <ShareLinkDialog
        open={openDetailShareLink}
        onClose={() => setOpenDetailShareLink(false)}
        onCopyLink={(row) => handleOpenInviteDialog(row)}
        onDetailLink={handleDetailLink}
        onDelete={handleDeleteLink}
        onAddData={handleAddShareLink}
      />

      {/* Dialog Invite via link & invite via email */}
      <InvitationShareDialog
        open={openInviteViaLinkEmail}
        onClose={() => setOpenInviteViaLinkEmail(false)}
        generatedLink={generatedLink}
        getExpireText={getExpireText}
        expiredAt={expiredAt}
        handleCopyLink={handleCopyLink}
        handleSendInvitation={handleSendInvitation}
        shareLinkData={selectedShareLink}
      />

      <CreateLinkDialog
        open={openCreateLink}
        onClose={() => setOpenCreateLink(false)}
        onCreateLink={handleCreateLink}
        onSendEmail={(payload) => {
          setPendingPayload(payload);
          setOpenSendEmail(true);
        }}
      />

      <DetailLinkDialog
        open={openDetailLink}
        onClose={() => {
          setOpenDetailLink(false);
          setSelectedDetailShareLinkId(null);
        }}
        dataVisitor={detailVisitorList}
        loading={isLoadingDetail}
      />

      <SendEmailDialog
        open={openSendEmail}
        onClose={() => setOpenSendEmail(false)}
        onSend={handleSendEmail}
      />
      <HistoryApprovalDialog
        open={historyApprovalOpen}
        onClose={() => setHistoryApprovalOpen(false)}
        id={selectedGroupId}
      />

      <ConfirmUnsavedDialog
        open={confirmDialogOpen}
        onClose={handleCancelDiscard}
        onDiscard={confirmDiscardAndClose}
      />

      <Portal>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          sx={{ zIndex: 2000 }}
        >
          <Alert
            onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
            variant="filled"
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Portal>
      <FilterTransaction
        open={showDrawerFilterMore}
        onClose={() => setShowDrawerFilterMore(false)}
        filters={filters}
        setFilters={setFilters}
        onApply={handleApplyFilter}
        onResetFilter={handleResetFilter}
        sites={sites}
      />
      <GlobalBackdropLoading
        open={
          // createQuickAccess.isPending ||
          createMutation.isPending ||
          sendEmailMutation.isPending ||
          deleteMutation.isPending ||
          cancelMutation.isPending ||
          loadingAccess
        }
      />
    </>
  );
};

export default Content;
