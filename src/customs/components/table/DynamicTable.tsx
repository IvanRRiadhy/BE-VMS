import React, { useState, useEffect, useMemo } from 'react';
import {
  Checkbox,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Select,
  MenuItem,
  FormControl,
  CardContent,
  Grid2,
  Typography,
  Tooltip,
  Skeleton,
  Fab,
  Drawer,
  Tab,
  Tabs,
  TablePagination,
  Breadcrumbs,
  Menu,
} from '@mui/material';
import BlankCard from 'src/components/shared/BlankCard';
import { Stack } from '@mui/system';
import {
  IconArrowLeft,
  IconFileExport,
  IconFileSpreadsheet,
  IconFileTypePdf,
  IconFilter,
  IconLink,
  IconPlus,
  IconPrinter,
} from '@tabler/icons-react';
import { AddCircle, ArrowLeft, CalendarMonth, ChecklistOutlined } from '@mui/icons-material';
import EditIconOutline from '@mui/icons-material/Edit';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import Calendar from '../calendar/Calendar';
import { InsertDriveFile } from '@mui/icons-material';
import backgroundnodata from 'src/assets/images/backgrounds/bg_nodata.svg';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { TableBodyContent } from './TableBody';
import SearchToolbar from './components/SearchToolbar';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import { ArrowDropDownIcon } from '@mui/x-date-pickers';

type HeaderItem = {
  name: string;
  children?: { id: string; name: string }[];
};

type HeaderContent = {
  title?: string;
  subTitle?: string;
  items: HeaderItem[];
};

type DynamicTableProps<
  T extends { id: string | number; status?: any; early_access?: any; visitor_give_access?: any },
> = {
  overflowX?: 'auto' | 'scroll' | 'unset';
  minWidth?: number | string;
  stickyHeader?: boolean;
  data: T[];
  selectedRows?: T[];
  searchKeyword?: string | undefined;
  searchPlaceholder?: string;
  setSelectedRows?: React.Dispatch<React.SetStateAction<T[]>>;
  selectedRef?: React.MutableRefObject<T[]>;
  isHaveGender?: boolean;
  isHaveChecked?: boolean;
  isHaveAction?: boolean;
  isHaveAccess?: boolean;
  isHaveActionOnlyEdit?: boolean;
  borderRadius?: any;
  // isHaveExportPdf?: boolean;
  currentPage?: number;
  isHaveBack?: boolean;
  addDataText?: any;
  onBack?: any;
  isTitleIntegration?: any;
  isHaveExportCsv?: boolean;
  isHaveAssignTracking?: boolean;
  onAssignTracking?: any;
  onAssignParking?: any;
  isHaveExportExcel?: boolean;
  isHaveRole?: boolean;
  triggerCheckAll?: boolean;
  isOnlyBlacklist?: boolean;
  isHavePrint?: boolean;
  isHaveConnection?: boolean;
  isHaveActive?: boolean;
  onActiveToggle?: any;
  onQuickAccessToggle?: any;
  onCheckConnection?: any;
  isStickyColumns?: any;
  onExportPdf?: () => void;
  onExportCsv?: () => void;
  onActionAccess?: (row: T, action: 'grant' | 'revoke' | 'block') => void;
  onExportExcel?: () => void;
  onPrint?: () => void;
  isHaveBlacklist?: boolean;
  onBlacklist?: (row: T) => void;
  filterDataOptions?: {
    label: string;
    value: string;
  }[];

  filterDataValue?: string;
  onFilterDataChange?: (value: string) => void;
  isHaveVisitor?: boolean;
  isButtonRegisteredSite?: boolean;
  isCopy?: boolean;
  isButtonGiveAccess?: boolean;
  onQrCode?: (row: T) => void;
  stickyVisitorCount?: number;
  isHaveSearch?: boolean;
  isHaveSettingOperator?: boolean;
  isCopyLink?: boolean;
  isDetailLink?: boolean;
  hasFetched?: boolean;
  isHavePayload?: boolean;
  onHavePayload?: any;
  isSiteSpaceName?: boolean;
  isHaveFilter?: boolean;
  isHaveExportPdf?: boolean;
  isHaveDuplicate?: boolean;
  isHaveDataImage?: boolean;
  isAccessControlType?: boolean;
  isHaveView?: boolean;
  isHaveExportXlf?: boolean;
  isHaveQrCode?: boolean;
  isButtonSiteAccess?: boolean;
  isHaveImportExcel?: boolean;
  isTreeSiteType?: boolean;
  isHaveFilterDuration?: boolean;
  isActionVisitor?: boolean;
  setCurrentId?: any;
  onAccept?: (row: T) => void;
  onDenied?: (row: T) => void;
  isHaveAddData?: boolean;
  height?: number | string;
  isHaveHeader?: boolean;
  isHaveEmployee?: boolean;
  isBlacklistAction?: boolean;
  isHaveVerified?: boolean;
  isButtonEnabled?: boolean;
  isButtonDisabled?: boolean;
  isHaveImage?: boolean;
  isHavePermission?: boolean;
  isHaveObjectData?: boolean;
  isHaveVip?: boolean;
  isNoActionTableHead?: boolean;
  isHaveBooleanSwitch?: boolean;
  isHaveViewAll?: boolean;
  onHaveViewAll?: any;
  isHavePdf?: boolean;
  isHaveCard?: boolean;
  isHaveAssignParking?: boolean;
  isDataVerified?: boolean;
  headerContent?: HeaderContent;
  isHaveHeaderTitle?: boolean;
  titleHeader?: string;
  isHavePassword?: boolean;
  isSiteSpaceType?: boolean;
  isHaveViewAndAction?: boolean;
  isHavePeriod?: boolean;
  defaultSelectedHeaderItem?: string;
  isActionListVisitor?: boolean;
  breadcrumbItems?: any[];
  isHaveAssign?: boolean;
  isHaveUnAssign?: boolean;
  onAssign?: any;
  onUnAssign?: (row: T) => void;
  isHavePagination?: boolean;
  rowsPerPageOptions?: number[];
  defaultRowsPerPage?: number;
  isInfiniteScroll?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onFetchNextPage?: () => void;
  isHaveApproval?: boolean;
  isHaveIntegration?: boolean;
  isHaveActionRevoke?: boolean;
  isSelectedType?: boolean;
  htmlFields?: string[];
  isHaveMap?: boolean;
  htmlClampLines?: number;
  loading?: boolean;
  htmlMaxWidth?: number | string;
  onChooseCard?: (row?: T) => void;
  onNameClick?: (row: T) => void;
  onSearch?: any;
  isVip?: (row: T) => boolean;
  isHaveArrival?: boolean;
  isActionEmployee?: boolean;
  totalCount?: number;
  isHaveFilterMore?: boolean;
  onRowClick?: (row: any) => void;
  selectedRowId?: string | number | null;
  isCurrentUsed?: boolean;
  filterMoreContent?: React.ReactNode;
  sortColumns?: string[];
  isOperatorSetting?: boolean;
  isHaveDataQuickAccess?: boolean;
  onDetailQuickAccess?: (row: T) => void;
  isBlacklistPage?: boolean;
  onNavigatePage?: any;
  onDuplicate?: (row: T) => void;
  selectedHeaderItem?: string;
  isHaveFilterData?: boolean;
  onCopy?: (row: T) => void;
  onCopyLink?: (row: T) => void;
  onDetailLink?: (row: T) => void;
  onSettingOperator?: (row: T) => void;
  onAccessAction?: (row: any, action: 'grant' | 'revoke' | 'block' | 'unblock') => void;
  onFileClick?: (row: T) => void;
  onView?: (row: T) => void;
  onEmployeeClick?: (row: T) => void;
  onImportExcel?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onHeaderItemClick?: (item: HeaderItem) => void;
  onCheckedChange?: (selected: T[]) => void;
  onIsButtonEnabled?: (row: T) => void;
  onIsButtonDisabled?: (row: T) => void;
  onEdit?: (row: T) => void;
  onPermission?: (row: T) => void;
  onBatchEdit?: (row: T[]) => void;
  onDelete?: (row: T) => void;
  onBatchDelete?: (row: T[]) => void;
  isHaveAddEmpty?: boolean;
  onSearchKeywordChange?: (keyword: string) => void;
  onFilterByColumn?: (column: { column: string }) => void;
  onFilterCalenderChange?: (ranges: any) => void;
  onSiteAccess?: (row: T) => void;
  onRegisteredSite?: (row: T) => void;
  onGiveAccess?: (row: T) => void;
  onAddData?: (add: boolean) => void;
  onPaginationChange?: (page: number, rowsPerPage: number) => void;
  onBooleanSwitchChange?: (row: any, field: string, value: boolean) => void;
  isHaveSecret?: boolean;
  visibleSecrets?: any;
  loadingSecrets?: any;
  onRevealSecret?: any;
  onHideSecret?: any;
  onAddEmpty?: any;
  isHaveGenerateApiKey?: boolean;
  onGenerateApiKey?: (row: T) => void;
};

function DynamicTableBase<
  T extends { id: string | number; status?: any; early_access?: any; visitor_give_access?: any },
>(props: DynamicTableProps<T>) {
  const {
    minWidth = 'auto',
    stickyHeader = false,
    data,
    selectedRows,
    setSelectedRows,
    searchKeyword,
    searchPlaceholder,
    isHaveBack,
    onBack,
    isHaveChecked = false,
    isHaveAction = false,
    isHaveActionOnlyEdit = false,
    isSelectedType = false,
    triggerCheckAll = false,
    isHaveFilterData = false,
    borderRadius,
    isHaveVisitor = false,
    isHaveDuplicate = false,
    isActionVisitor = false,
    isHaveSearch = false,
    isHaveConnection = false,
    isHaveFilter = false,
    isHaveExportCsv = false,
    isHaveActive,
    onActiveToggle,
    isHaveExportExcel = false,
    isHaveViewAll = false,
    isStickyColumns = [],
    isTitleIntegration,
    onHaveViewAll,
    isHavePrint = false,
    currentPage = 0,
    isHaveExportPdf = false,
    filterDataOptions = [],
    filterDataValue = '',
    onFilterDataChange,
    addDataText,
    isHaveExportXlf = false,
    isOnlyBlacklist = false,
    isHaveImportExcel = false,
    isHaveQrCode,
    isHaveRole = false,
    isHaveFilterDuration = false,
    isActionEmployee = false,
    isButtonSiteAccess = false,
    height,
    isHaveGender = false,
    isHaveMap = false,
    isHaveBlacklist = false,
    isHaveAddEmpty,
    isButtonRegisteredSite = false,
    isButtonGiveAccess = false,
    onRowClick,
    selectedRowId,
    isCopy = false,
    isAccessControlType,
    isHaveVip = false,
    isHaveAddData = false,
    onCopy,
    isHaveHeader = false,
    isHaveBooleanSwitch = false,
    isHavePermission = false,
    isHaveDataImage = false,
    isHaveAssignTracking = false,
    isHaveAssignParking = false,
    onAssignTracking,
    onAssignParking,
    isHaveActionRevoke,
    breadcrumbItems,
    isOperatorSetting = false,
    isBlacklistPage = false,
    isActionListVisitor = false,
    isHaveVerified = false,
    onQrCode,
    isHaveDataQuickAccess,
    onAddEmpty,
    onDetailQuickAccess,
    isHaveView = false,
    isHaveAccess = false,
    isCopyLink = false,
    isDetailLink = false,
    selectedHeaderItem,
    isCurrentUsed = false,
    isButtonDisabled = false,
    isButtonEnabled = false,
    isHaveAssign,
    isHaveUnAssign,
    onAssign,
    onUnAssign,
    onQuickAccessToggle,
    isHaveEmployee = false,
    isHaveViewAndAction = false,
    isHaveCard = false,
    isHaveImage,
    onSearch,
    isHaveSettingOperator = false,
    isHaveObjectData,
    isHaveHeaderTitle = false,
    titleHeader,
    headerContent,
    hasFetched = false,
    onAccept,
    isSiteSpaceName,
    isNoActionTableHead = false,
    onDenied,
    onActionAccess,
    onBlacklist,
    isHaveApproval = false,
    defaultSelectedHeaderItem,
    isHavePassword = false,
    isHavePagination,
    isHavePdf,
    isInfiniteScroll = false,
    hasNextPage = false,
    isFetchingNextPage = false,
    onFetchNextPage,
    isSiteSpaceType = false,
    isBlacklistAction,
    isHavePayload = false,
    onHavePayload,
    isHaveIntegration,
    onNameClick,
    isDataVerified = false,
    htmlFields = [],
    htmlClampLines,
    isHaveArrival = false,
    htmlMaxWidth,
    rowsPerPageOptions,
    defaultRowsPerPage,
    totalCount,
    isHavePeriod = false,
    loading = false,
    isVip,
    isHaveFilterMore = false,
    isTreeSiteType,
    filterMoreContent,
    sortColumns,
    onCheckConnection,
    onPrint,
    onExportCsv,
    onExportExcel,
    onExportPdf,
    onAccessAction,
    onNavigatePage,
    onFileClick,
    onChooseCard,
    onEmployeeClick,
    onImportExcel,
    onHeaderItemClick,
    onCheckedChange,
    onEdit,
    onRegisteredSite,
    onCopyLink,
    onDetailLink,
    onIsButtonEnabled,
    onIsButtonDisabled,
    onGiveAccess,
    onSettingOperator,
    onSiteAccess,
    onView,
    onBatchEdit,
    onPermission,
    setCurrentId,
    onDelete,
    onDuplicate,
    onBatchDelete,
    onSearchKeywordChange,
    onFilterByColumn,
    onFilterCalenderChange,
    onAddData,
    onPaginationChange,
    onBooleanSwitchChange,

    isHaveSecret,
    visibleSecrets,
    loadingSecrets,
    onRevealSecret,
    onHideSecret,
    isHaveGenerateApiKey,
    onGenerateApiKey,
  } = props;
  const [checkedIds, setCheckedIds] = useState<Array<T['id']>>([]);
  const [selectedColumn, setSelectedColumn] = useState<string>('');
  const [selectedHeader, setSelectedHeader] = useState(
    selectedHeaderItem || defaultSelectedHeaderItem,
  );
  const [showDrawer, setShowDrawer] = useState(false);
  const { t } = useTranslation();
  const [showDrawerFilterMore, setShowDrawerFilterMore] = useState(false);

  // Paginaton state.
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage || 10);

  const hiddenColumns = [
    'id',
    'can_grant',
    'can_revoke',
    'can_block',
    'visitor_give_access',
    'access_control_id',
    'registered_site',
    'uid',
    'is_email_verified',
    'url',
    'shorten_url',
    'vehicle_id',
    'employee_id',
    'ticket_id',
    'employee_linked',
    'is_blacklist',
    'selfie image',
    'selfie_image',
    'trx_card_access_id',
    'payload',
    'approval_actor_status'
  ];

  const isStickyColumn = (colName: string) => isStickyColumns.includes(colName);

  const fallbackColumns = React.useMemo(() => {
    if (data.length > 0) {
      return Object.keys(data[0]).filter((k) => !hiddenColumns.includes(k));
    }

    const expectedColCount = 5;
    return Array.from({ length: expectedColCount }, (_, i) => ``);
  }, [data, hiddenColumns]);

  const columns =
    loading || data.length === 0
      ? fallbackColumns
      : (Object.keys(data[0]).filter((k) => !hiddenColumns.includes(k)) as Extract<
        keyof T,
        string
      >[]);

  const columnss =
    sortColumns && sortColumns.length > 0
      ? columns.filter((col) => sortColumns.includes(col))
      : columns;

  const handleCheckAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    const currentPageIds = paginatedData.map((row) => row.id);
    let newCheckedSet = new Set(checkedIds);

    if (event.target.checked) {
      currentPageIds.forEach((id) => newCheckedSet.add(id));
    } else {
      currentPageIds.forEach((id) => newCheckedSet.delete(id));
    }

    const newChecked = Array.from(newCheckedSet);

    setCheckedIds(newChecked);
    onCheckedChange?.(data.filter((row) => newChecked.includes(row.id)));
  };
  useEffect(() => {
    if (triggerCheckAll) {
      handleCheckAll({
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [triggerCheckAll]);

  const handleCheckRow = (id: string, checked: boolean) => {
    const newChecked = checked
      ? [...checkedIds, id]
      : checkedIds.filter((checkedId) => checkedId !== id);

    setCheckedIds(newChecked);
    onCheckedChange?.(data.filter((row) => newChecked.includes(row.id)));
  };

  const handleSearch = () => {
    onSearch?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleAddData = () => {
    onAddData?.(true);
  };
  const handleColumnChange = (value: string) => {
    setSelectedColumn(value);
    onFilterByColumn?.({ column: value });
  };

  const onApplyFilterCalender = (ranges: { startDate: Date; endDate: Date }) => {
    onFilterCalenderChange?.(ranges);
    setShowDrawer(false);
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);

    // updateQuery({
    //   page: newPage,
    //   length: rowsPerPage,
    // });

    onPaginationChange?.(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    //  updateQuery({
    //    page: 0,
    //    length: newRowsPerPage,
    //  });

    onPaginationChange?.(0, newRowsPerPage);
  };

  const handleTableScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (!isInfiniteScroll || !hasNextPage || isFetchingNextPage) return;

    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;

    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

    if (distanceFromBottom <= 150) {
      onFetchNextPage?.();
    }
  };

  const paginatedData = useMemo(() => {
    return data;
  }, [data]);

  const toTitleCase = (text: string) => {
    return text
      .replace(/_/g, ' ') // ganti underscore jadi spasi
      .replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1));
  };

  const imageFields = ['faceimage', 'photo', 'avatar', 'image', 'selfie image', 'selfie_image'];
  const objectFields = ['multiple_option_fields'];
  const [openRow, setOpenRow] = useState<number | null>(null);

  const toggleRow = (id: number) => {
    setOpenRow((prev) => (prev === id ? null : id));
  };

  // const CHECKBOX_COL_WIDTH = 40;
  // const ACTION_COL_WIDTH = 105;
  // const INDEX_COL_WIDTH = 10;
  // const DATA_COL_WIDTH = 180;
  // const STICKY_DATA_COUNT = 2;

  const CHECKBOX_COL_WIDTH = 40;
  const ACTION_COL_WIDTH = 105;
  const INDEX_COL_WIDTH = 56;
  const DATA_COL_WIDTH = 180;
  const STICKY_DATA_COUNT = 1;

  const getLeftBase = () =>
    (isHaveChecked ? CHECKBOX_COL_WIDTH : 0) +
    (isActionVisitor ? ACTION_COL_WIDTH : 0) +
    INDEX_COL_WIDTH;

  const isStickyVisitorCol = (i: number) => isHaveVisitor && i < STICKY_DATA_COUNT;

  const isStickyColumnAtIndex = (i: number) => {
    return isStickyVisitorCol(i) || isStickyColumns.includes(columns[i]);
  };

  const getStickyLeft = (i: number) => {
    let left = getLeftBase();

    for (let index = 0; index < i; index++) {
      if (isStickyColumnAtIndex(index)) {
        left += DATA_COL_WIDTH;
      }
    }

    return left;
  };

  // const getLeftBase = () =>
  //   (isHaveChecked ? CHECKBOX_COL_WIDTH : 0) +
  //   (isActionVisitor ? ACTION_COL_WIDTH : 0) +
  //   INDEX_COL_WIDTH;

  // const getStickyLeft = (i: number) => getLeftBase() + i * DATA_COL_WIDTH;

  // const isStickyVisitorCol = (i: number) => isHaveVisitor && i < STICKY_DATA_COUNT;
  const headerMap: Record<string, string> = {
    companies: 'Companies',
    badge_type: 'Badge Type',
    clear_codes: 'Clearcodes',
    badge_status: 'Badge Status',
    floor_plan: 'Floor Plan',
    access_control: 'Access Control',
    organizations: 'Organization',
    departments: 'Department',
    card_access: 'Card Access',
    access_cctv: 'Access CCTV',
    districts: 'District',
    members: 'Member',
    card: 'Card',
    visitor: 'Visitor',
    trx_visitor: 'Trx Visitor',
    visitor_blacklist: 'Visitor Blacklist',
    brand: 'Brand',
    floor: 'Floor',
    floor_plan_masked_area: 'Floor Plan Masked Area',
    visitor_type: 'Visitor Type',
    building: 'Building',
    ble_reader: 'Ble Reader',
    alarm_record: 'Alarm Record',
    alarm_warning: 'Alarm Warning',
    tracking_transaction: 'Tracking Transaction',
    Checkin: 'Check In',
    Checkout: 'Check Out',
  };

  const [visiblePasswords, setVisiblePasswords] = useState<Record<string | number, boolean>>({});
  const togglePassword = (id: string | number) => {
    setVisiblePasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const tooltipLabels: Record<string, { true: string; false: string }> = {
    is_primary: {
      true: 'Primary',
      false: 'Not Primary',
    },
    can_signed: {
      true: 'Can Signed',
      false: 'Can Not Signed',
    },
    can_upload: {
      true: 'Can Upload',
      false: 'Can Not Upload',
    },
    can_declined: {
      true: 'Can Declined',
      false: 'Can Not Declined',
    },
    secure: {
      true: 'Secure Verified',
      false: 'Secure Not Verified',
    },
    early_access: {
      true: 'Early Access',
      false: 'Not Early Access',
    },
    is_employee_used: {
      true: 'Employee Used',
      false: 'Employee Not Used',
    },
    is_multi_site: {
      true: 'Multi Site Enabled',
      false: 'Multi Site Disabled',
    },
    is_used: {
      true: 'Active',
      false: 'Inactive',
    },
    link_status: {
      true: 'Active',
      false: 'Inactive',
    },
  };

  const getAccessActions = (row: any) => {
    const { visitor_give_access, can_grant, can_revoke, can_block, early_access } = row;

    const allDisabled = !can_grant && !can_revoke && !can_block;

    if (early_access === true) {
      switch (visitor_give_access) {
        case 0:
          return (
            <Box display="flex" gap={1}>
              <Button
                variant="contained"
                color="error"
                size="small"
                disabled={!can_revoke || allDisabled}
                onClick={() => onAccessAction?.(row, 'revoke')}
              >
                Revoke
              </Button>
              <Button
                variant="contained"
                sx={{ backgroundColor: '#000' }}
                size="small"
                disabled={!can_block || allDisabled}
                onClick={() => onAccessAction?.(row, 'block')}
              >
                Block
              </Button>
            </Box>
          );

        case 1: // Grant → boleh Revoke & Block
          return (
            <Box display="flex" gap={1}>
              <Button
                variant="contained"
                color="error"
                size="small"
                disabled={!can_revoke || allDisabled}
                onClick={() => onAccessAction?.(row, 'revoke')}
              >
                Revoke
              </Button>
              <Button
                variant="contained"
                sx={{ backgroundColor: '#000' }}
                size="small"
                disabled={!can_block || allDisabled}
                onClick={() => onAccessAction?.(row, 'block')}
              >
                Block
              </Button>
            </Box>
          );

        case 2:
        case 3:
          return <></>;

        default:
          return <></>;
      }
    }

    switch (visitor_give_access) {
      case 1: // Grant
        return (
          <Box display="flex" gap={1}>
            <Button
              variant="contained"
              color="error"
              size="small"
              disabled={!can_revoke || allDisabled}
              onClick={() => onAccessAction?.(row, 'revoke')}
            >
              Revoke
            </Button>
            <Button
              variant="contained"
              sx={{ backgroundColor: '#000' }}
              size="small"
              disabled={!can_block || allDisabled}
              onClick={() => onAccessAction?.(row, 'block')}
            >
              Block
            </Button>
          </Box>
        );

      case 2: // Revoke
        return <></>;

      case 3: // Block
        return <></>;

      case 4: // Unblock (opsional)
        return (
          <Button
            variant="contained"
            sx={{ backgroundColor: '#000' }}
            size="small"
            disabled={allDisabled}
            onClick={() => onAccessAction?.(row, 'block')}
          >
            Block
          </Button>
        );

      default: // No Action
        return (
          <Button
            variant="contained"
            color="primary"
            size="small"
            disabled={!can_grant || allDisabled}
            onClick={() => onAccessAction?.(row, 'grant')}
          >
            Grant
          </Button>
        );
    }
  };

  useEffect(() => {
    if (selectedHeaderItem) {
      setSelectedHeader(selectedHeaderItem);
    }
  }, [selectedHeaderItem]);

  const selectedTabIndex = Math.max(
    0,
    headerContent?.items.findIndex((item) => item.name === selectedHeaderItem) ?? 0,
  );

  const [roleMenuAnchor, setRoleMenuAnchor] = useState<HTMLElement | null>(null);

  const [activeRole, setActiveRole] = useState<HeaderItem | null>(null);

  const [selectedSubRole, setSelectedSubRole] = useState('All');

  return (
    <>
      {/* HEADER */}
      {isHaveHeader && headerContent && (
        <Box marginBottom={2}>
          <BlankCard>
            <CardContent sx={{ overflow: 'visible' }}>
              <Grid2 container size={{ xs: 12, sm: 12 }}>
                <Grid2
                  size={{ xs: 12, sm: 12 }}
                  display="flex"
                  alignItems="center"
                  justifyContent={{ xs: 'flex-start', sm: 'flex-start' }}
                >
                  <Stack direction="column" sx={{ width: '100%' }}>
                    <Typography sx={{ fontSize: '1rem' }} variant="subtitle1" fontWeight={600}>
                      {headerContent.title}
                    </Typography>
                    <Tabs
                      value={headerContent.items.findIndex((item) => item.name === selectedHeader)}
                      // onChange={(_e, newValue) => {
                      //   const selectedItem = headerContent.items[newValue];
                      //   // setSelectedHeaderItem(selectedItem.name);
                      //   onHeaderItemClick?.(selectedItem);
                      // }}
                      onChange={(_e, newValue) => {
                        const selectedItem = headerContent.items[newValue];

                        setSelectedHeader(selectedItem.name);
                        onHeaderItemClick?.(selectedItem);
                      }}
                      variant="scrollable"
                      scrollButtons="auto"
                      allowScrollButtonsMobile
                      textColor="primary"
                      indicatorColor="primary"
                      sx={{
                        maxWidth: '100%',
                        width: '100%',
                        minHeight: 20,
                        marginTop: '0 !important',
                        '& .MuiTabs-scroller': {
                          overflowX: 'auto !important',
                          WebkitOverflowScrolling: 'touch',
                        },
                        '& .MuiTabs-flexContainer': {
                          gap: 0.5,
                        },
                        // hover
                        // '& .MuiTab-root:hover': {
                        //   backgroundColor: 'primary.main',
                        //   color: '#fff',
                        //   border: '1px solid transparent',
                        // },
                        '& .MuiTab-root': {
                          minWidth: 'auto',
                          whiteSpace: 'nowrap',
                          minHeight: 20,
                          textTransform: 'none',
                          fontSize: '0.8rem',
                          px: 1.5,
                          // mt: { xs: 1, sm: 2 },
                          borderRadius: '999px',
                          border: '1px solid',
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          transition: 'all 0.3s',
                          mr: 1,
                        },
                        '& .MuiTab-root.Mui-selected': {
                          fontWeight: 'bold',
                          backgroundColor: 'primary.main',
                          color: '#fff',
                          border: '1px solid transparent',
                        },
                        '& .MuiTabs-indicator': { display: 'none' },
                      }}
                    >
                      {headerContent.items.map((item, idx) => (
                        <Tab
                          key={idx}
                          label={
                            headerMap[item.name] ||
                            item.name.charAt(0).toUpperCase() + item.name.slice(1)
                          }
                          disableRipple
                        />
                      ))}
                    </Tabs>
                  </Stack>
                </Grid2>
              </Grid2>
            </CardContent>
          </BlankCard>
        </Box>
      )}

      {isHaveRole && headerContent && (
        <Box marginBottom={2}>
          <BlankCard>
            <CardContent sx={{ overflow: 'visible' }}>
              <Stack spacing={1} sx={{ width: '100%' }}>
                <Typography sx={{ fontSize: '1rem' }} variant="subtitle1" fontWeight={600}>
                  {headerContent.title}
                </Typography>

                <Stack
                  direction="row"
                  alignItems="center"
                  gap={1}
                  sx={{
                    width: '100%',
                    overflowX: 'auto',
                    pb: 0.5,
                  }}
                >
                  {headerContent.items.map((item) => {
                    const isDropdown = Boolean(item.children?.length);
                    const isSelected = selectedHeader === item.name;

                    return (
                      <Button
                        key={item.name}
                        variant="outlined"
                        disableRipple
                        onClick={(event) => {
                          if (isDropdown) {
                            setActiveRole(item);
                            setRoleMenuAnchor(event.currentTarget);
                            return;
                          }

                          setSelectedHeader(item.name);
                          setSelectedSubRole('All');

                          // Kirim item, termasuk name dan id jika tersedia
                          onHeaderItemClick?.(item);
                        }}
                        endIcon={isDropdown ? <ArrowDropDownIcon /> : undefined}
                        sx={{
                          flexShrink: 0,
                          minWidth: 'auto',
                          whiteSpace: 'nowrap',
                          minHeight: 30,
                          textTransform: 'none',
                          fontSize: '0.8rem',
                          px: 1.5,
                          py: 1,
                          borderRadius: '999px',
                          borderColor: 'primary.main',
                          color: isSelected ? '#fff' : 'primary.main',
                          backgroundColor: isSelected ? 'primary.main' : 'transparent',
                          fontWeight: isSelected ? 'bold' : 'normal',
                          '&:hover': {
                            borderColor: 'primary.main',
                            // backgroundColor: isSelected ? 'primary.dark' : 'action.hover',
                          },
                        }}
                      >
                        {headerMap[item.name] ||
                          item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                      </Button>
                    );
                  })}
                </Stack>

                <Menu
                  anchorEl={roleMenuAnchor}
                  open={Boolean(roleMenuAnchor)}
                  onClose={() => {
                    setRoleMenuAnchor(null);
                    setActiveRole(null);
                  }}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                  }}
                  slotProps={{
                    paper: {
                      sx: {
                        minWidth: 180,
                        maxHeight: 320,
                      },
                    },
                  }}
                >
                  {activeRole?.children?.map((child) => (
                    <MenuItem
                      key={child.id}
                      selected={selectedSubRole === child.name}
                      onClick={() => {
                        setSelectedHeader(activeRole.name);
                        setSelectedSubRole(child.name);

                        // Kirim nama role yang dipilih ke halaman pemanggil.
                        onHeaderItemClick?.(child);

                        setRoleMenuAnchor(null);
                        setActiveRole(null);
                      }}
                    >
                      {child.name}
                    </MenuItem>
                  ))}
                </Menu>
              </Stack>
            </CardContent>
          </BlankCard>
        </Box>
      )}

      {/*  TABLE */}
      {/* <BlankCard sx={{ height: { height } }} borderRadius={borderRadius}>
        <CardContent sx={{ height: { height } }}> */}
      <BlankCard
        sx={{
          height: height ?? '100%',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
        borderRadius={borderRadius}
      >
        <CardContent
          sx={{
            height: height ?? '100%',
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            boxSizing: 'border-box',
          }}
        >
          <Grid2 container sx={{ marginBottom: 0.1 }}>
            {isSiteSpaceName && (
              <Grid2
                size={{ xs: 12 }}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap={'wrap'}
                sx={{
                  mb: 2,
                  gap: { xs: 1.5, md: 0 },
                }}
              >
                <Breadcrumbs aria-label="breadcrumb">
                  {breadcrumbItems?.map((item, index) => {
                    const isLast = index === breadcrumbItems.length - 1;
                    return isLast ? (
                      <Typography
                        key={item.id}
                        sx={{ color: 'primary.main', fontSize: '17px', fontWeight: 'semibold' }}
                      >
                        {item.name}
                      </Typography>
                    ) : (
                      <Link
                        key={item.id}
                        to={`/admin/manage/site-space/${item.id}`}
                        onClick={() => setCurrentId(item.id)}
                      >
                        <Typography sx={{ color: 'primary.main', fontSize: '16px' }}>
                          {item.name}
                        </Typography>
                      </Link>
                    );
                  })}
                </Breadcrumbs>
              </Grid2>
            )}
            {isHaveBack && (
              <Box display="flex" alignItems={'center'} gap={2} mb={1}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<IconArrowLeft />}
                  onClick={() => onBack?.()}
                  sx={{ mb: 0 }}
                >
                  {t('back')}
                </Button>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{
                    backgroundColor: 'primary.main',
                    color: 'white',
                    px: 2,
                    py: 0.8,
                    borderRadius: 1.5,
                  }}
                >
                  {isTitleIntegration}
                </Typography>
              </Box>
            )}
            <Grid2
              size={{ xs: 12 }}
              display="flex"
              // alignItems="center"
              flexDirection={{ xs: 'column', sm: 'row', xl: 'row' }}
              flexWrap="wrap"
              sx={{
                mb: 1,
                gap: 1,
              }}
              width="100%"
            >
              <Box sx={{ display: 'flex', flex: 1, minWidth: 0, alignItems: 'center' }}>
                <Stack direction="row" spacing={2} sx={{ flex: 1, minWidth: 0 }}>
                  {isHaveSearch && (
                    <SearchToolbar
                      value={searchKeyword}
                      searchPlaceholder={searchPlaceholder}
                      t={t}
                      onSearch={onSearch}
                      onKeyDown={handleKeyDown}
                      onNavigatePage={onNavigatePage}
                      isOperatorSetting={isOperatorSetting}
                      isBlacklistPage={isBlacklistPage}
                    />
                  )}
                  {isHaveHeaderTitle && (
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: '',
                        textTransform: 'capitalize',
                      }}
                    >
                      {titleHeader}
                    </Typography>
                  )}
                </Stack>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  gap: 0.5,
                  flexWrap: 'wrap',
                  justifyContent: {
                    xs: 'flex-start',
                    md: 'flex-end',
                  },
                }}
              >
                <Stack direction="row" spacing={0.5} alignItems="center" flexWrap={'wrap'} gap={0}>
                  {isHaveFilterData && filterDataOptions.length > 0 && (
                    <Box>
                      <CustomSelect
                        size="small"
                        value={filterDataValue}
                        onChange={(e: any) => {
                          onFilterDataChange?.(e.target.value);
                        }}
                        displayEmpty
                        sx={{
                          minWidth: 130,
                          height: 36,
                          fontSize: '0.7rem',
                        }}
                      >
                        <MenuItem value="">
                          <Typography fontSize="0.8rem" variant="caption">
                            All Status
                          </Typography>
                        </MenuItem>

                        {filterDataOptions.map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            <Typography fontSize="0.7rem" variant="caption">
                              {option.label}
                            </Typography>
                          </MenuItem>
                        ))}
                      </CustomSelect>
                    </Box>
                  )}
                  {/* view all */}
                  {isHaveViewAll && (
                    <Box>
                      <Typography
                        variant="body1"
                        color="primary"
                        sx={{
                          cursor: 'pointer',
                          fontWeight: 600,
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                        onClick={onHaveViewAll}
                      >
                        {t('viewAll')}
                      </Typography>
                    </Box>
                  )}
                  {/* PRINT */}
                  {isHavePrint && onPrint && (
                    <Button
                      size="medium"
                      variant="contained"
                      startIcon={<IconPrinter size={16} />}
                      color="primary"
                      sx={{ height: 36 }}
                      onClick={onPrint}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        {t('print')}
                      </Typography>
                    </Button>
                  )}

                  {/* EXPORT PDF */}
                  {isHaveExportPdf && onExportPdf && (
                    <Button
                      size="medium"
                      variant="contained"
                      startIcon={<IconFileTypePdf size={16} />}
                      color="error"
                      sx={{ height: 36 }}
                      onClick={onExportPdf}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        Export PDF
                      </Typography>
                    </Button>
                  )}

                  {/* EXPORT CSV */}
                  {isHaveExportCsv && onExportCsv && (
                    <Button
                      size="medium"
                      variant="contained"
                      startIcon={<IconFileSpreadsheet size={16} />}
                      color="success"
                      sx={{ height: 36 }}
                      onClick={onExportCsv}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        Export CSV
                      </Typography>
                    </Button>
                  )}

                  {/* EXPORT EXCEL */}
                  {isHaveExportExcel && onExportExcel && (
                    <Button
                      size="medium"
                      variant="contained"
                      startIcon={<IconFileExport size={16} />}
                      color="success"
                      sx={{ height: 36 }}
                      onClick={onExportExcel}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        Export Excel
                      </Typography>
                    </Button>
                  )}

                  {isHaveImportExcel && onImportExcel && (
                    <>
                      <input
                        type="file"
                        accept=".xlsx, .xls, .csv"
                        id="upload-excel"
                        style={{ display: 'none' }}
                        onChange={onImportExcel}
                      />
                      <label htmlFor="upload-excel">
                        <Button
                          component="span"
                          size="medium"
                          variant="contained"
                          startIcon={<InsertDriveFile sx={{ color: 'white' }} />}
                          color="success"
                          sx={{ height: 36 }}
                        >
                          <Typography variant="caption" fontSize={'0.7rem'}>
                            Import XLS
                          </Typography>
                        </Button>
                      </label>
                    </>
                  )}

                  {isHaveExportXlf && (
                    <Button
                      size="medium"
                      variant="outlined"
                      startIcon={<AddCircle />}
                      color="secondary"
                      sx={{ height: 36 }}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        Export xls
                      </Typography>
                    </Button>
                  )}

                  {isHaveFilterMore && (
                    <Button
                      onClick={() => setShowDrawerFilterMore(true)}
                      size="medium"
                      variant="outlined"
                      startIcon={<IconFilter />}
                      color="primary"
                      sx={{ height: 36 }}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        Filter
                      </Typography>
                    </Button>
                  )}

                  {isHaveFilterDuration && (
                    <Button
                      onClick={() => setShowDrawer(true)}
                      size="medium"
                      variant="outlined"
                      startIcon={<CalendarMonth />}
                      color="info"
                      sx={{ height: 36 }}
                    >
                      <Typography variant="caption" fontSize={'0.7rem'}>
                        By duration
                      </Typography>
                    </Button>
                  )}

                  {isHaveFilter && columnss.length > 0 && (
                    <FormControl size="small" sx={{ minWidth: 100 }}>
                      <Select
                        displayEmpty
                        value={selectedColumn}
                        onChange={(e) => handleColumnChange(e.target.value)}
                        sx={{
                          height: 36,
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          fontSize: '0.7rem',
                        }}
                        MenuProps={{
                          PaperProps: {
                            sx: { fontSize: '0.7rem' },
                          },
                        }}
                      >
                        <MenuItem value="">
                          <Typography fontSize={'0.7rem'} variant="caption">
                            Sort by column
                          </Typography>
                        </MenuItem>
                        {columnss.map((col) => (
                          <MenuItem key={col} value={col}>
                            <Typography fontSize={'0.7rem'} variant="caption">
                              {toTitleCase(col)}
                            </Typography>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}

                  {isHaveConnection && (
                    <Tooltip title={t('checkConnection')}>
                      <Button
                        startIcon={<IconLink />}
                        variant="contained"
                        onClick={onCheckConnection}
                      >
                        {t('checkConnection')}
                      </Button>
                    </Tooltip>
                  )}

                  {/* {isHaveAssign && (
                  <Tooltip title="Assign Employee">
                    <Button
                      onClick={() => onAssign?.(true)}
                      disableRipple
                      variant="contained"
                      sx={{
                        color: 'white',
                        // width: 28,
                        // height: 28,
                        // p: 0.5,
                        // borderRadius: '50%',
                      }}
                    >
                      Assign
                    </Button>
                  </Tooltip>
                )} */}

                  {isHaveAddData && (
                    <Tooltip title="Add Data" arrow>
                      <Fab
                        size="small"
                        color="primary"
                        sx={{ height: 36, width: 40 }}
                        onClick={handleAddData}
                      >
                        <IconPlus width={16} height={16} />
                      </Fab>
                    </Tooltip>
                  )}
                </Stack>
              </Box>
            </Grid2>
            {checkedIds.length > 0 && (
              <Grid2
                size={{ xs: 12, sm: 12 }}
                sx={{
                  padding: 1.6,
                  backgroundColor: 'primary.light',
                }}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <ChecklistOutlined sx={{ fontSize: '1.2rem' }} />
                  <Typography variant="caption" sx={{ fontSize: '0.9rem' }}>
                    {checkedIds.length} Selected
                  </Typography>
                </Box>

                {!isNoActionTableHead ? (
                  <Box display="flex" alignItems="center" gap={3} pr={2.5}>
                    {onBatchEdit && (
                      <EditIconOutline
                        sx={{ fontSize: '1.2rem', cursor: 'pointer' }}
                        onClick={() => {
                          if (!Array.isArray(selectedRows) || selectedRows.length === 0) return;

                          onBatchEdit(selectedRows);
                        }}
                      />
                    )}

                    <DeleteOutlineOutlinedIcon
                      sx={{ fontSize: '1.2rem', cursor: 'pointer' }}
                      onClick={async () => {
                        if (!Array.isArray(selectedRows) || selectedRows.length === 0) return;

                        const confirmed = await onBatchDelete?.(selectedRows);
                        if (confirmed) {
                          setCheckedIds([]);
                          if (setSelectedRows) {
                            setSelectedRows([]);
                          }
                        }
                      }}
                    />
                  </Box>
                ) : null}
              </Grid2>
            )}
          </Grid2>
          {/* <TableContainer
            sx={{
              overflowX: paginatedData.length === 0 ? 'hidden' : 'auto',
              overflowY: paginatedData.length === 0 ? 'hidden' : 'auto',
              width: '100%',
            }}
          > */}
          <TableContainer
            onScroll={isInfiniteScroll ? handleTableScroll : undefined}
            sx={{
              flex: 1,
              minHeight: 0,
              maxHeight: isInfiniteScroll ? '75vh' : undefined,
              overflowX: 'auto',
              overflowY: 'auto',
              width: '100%',
            }}
          >
            {paginatedData.length === 0 && !loading ? (
              <Table>
                <TableHead>
                  <TableRow
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: 300,
                    }}
                  >
                    <TableCell
                      colSpan={
                        columns.length + (isHaveChecked ? 1 : 0) + 1 + (isHaveAction ? 1 : 0)
                      }
                      sx={{ padding: 0, borderBottom: 'none !important' }}
                    >
                      <Box
                        height={150}
                        width="100%"
                        display="flex"
                        justifyContent="space-around"
                        alignItems="center"
                        flexDirection="column"
                        sx={{
                          fontSize: '0.9rem',
                          color: 'text.secondary',
                          gap: 1,
                        }}
                      >
                        <img src={backgroundnodata} alt="No Data" height="100" width="100%" />
                        <Typography variant="body1">{t('noDataAvailable')}</Typography>
                        {isHaveAddEmpty && (
                          <Button
                            variant="contained"
                            sx={{ mt: '5px' }}
                            onClick={onAddEmpty}
                            startIcon={<IconPlus />}
                          >
                            {addDataText}
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableHead>
              </Table>
            ) : (
              <Table
                aria-label="simple table"
                sx={{
                  width: '100%',
                  // tableLayout: 'fixed',
                  minWidth: `${columns.length * DATA_COL_WIDTH + CHECKBOX_COL_WIDTH + INDEX_COL_WIDTH + ACTION_COL_WIDTH}px`,
                }}
                stickyHeader={stickyHeader}
              >
                <TableHead>
                  <TableRow>
                    {isHaveChecked && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          left: 0,
                          zIndex: 2,
                          // background: 'white',
                          bgcolor: 'background.paper',
                          width: 40,
                          padding: 0,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton
                            variant="rectangular"
                            width={20}
                            height={20}
                            animation="wave"
                            sx={{ marginLeft: '16px' }}
                          />
                        ) : (
                          paginatedData.length > 0 && (
                            <Checkbox
                              checked={
                                paginatedData.length > 0 &&
                                paginatedData.every((r) => checkedIds.includes(r.id))
                              }
                              indeterminate={
                                paginatedData.some((r) => checkedIds.includes(r.id)) &&
                                !paginatedData.every((r) => checkedIds.includes(r.id))
                              }
                              onChange={handleCheckAll}
                            />
                          )
                        )}
                      </TableCell>
                    )}

                    {isTreeSiteType && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          left: 0,
                          zIndex: 2,
                          // background: 'white',
                          bgcolor: 'background.paper',
                          width: 40,
                          padding: 0,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton
                            variant="rectangular"
                            width={20}
                            height={20}
                            animation="wave"
                            sx={{ marginLeft: '16px' }}
                          />
                        ) : (
                          <></>
                        )}
                      </TableCell>
                    )}
                    {isHaveAction && isActionVisitor && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          left: isHaveChecked ? CHECKBOX_COL_WIDTH : 0,
                          zIndex: 4,
                          // background: 'white',
                          bgcolor: 'background.paper',
                          minWidth: ACTION_COL_WIDTH,
                          maxWidth: ACTION_COL_WIDTH,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="50%" height={18} animation="wave" />
                        ) : (
                          paginatedData.length > 0 && 'Action'
                        )}
                      </TableCell>
                    )}

                    {/* {paginatedData.length > 0 && ( */}
                    <TableCell
                      sx={{
                        position: { xs: 'static', lg: 'sticky' },
                        left:
                          (isHaveChecked ? CHECKBOX_COL_WIDTH : 0) +
                          (isActionVisitor ? ACTION_COL_WIDTH : 0),
                        zIndex: 4,
                        // background: 'white',
                        bgcolor: 'background.paper',
                        minWidth: INDEX_COL_WIDTH,
                        maxWidth: INDEX_COL_WIDTH,
                        fontSize: '0.8rem !important',
                      }}
                    >
                      {loading ? (
                        <Skeleton variant="text" width="40%" height={18} animation="wave" />
                      ) : paginatedData.length > 0 ? (
                        'No'
                      ) : (
                        ''
                      )}
                    </TableCell>
                    {/* )} */}
                    {columns.map((colName, idx) => {
                      const makeSticky = isStickyVisitorCol(idx) || isStickyColumn(colName);
                      const isEarlyAccess = colName === 'early_access';
                      let label: string = colName;
                      if (label.startsWith('is_')) {
                        label = label.replace(/^is_/, '');
                      }
                      const columnWidth = colName === 'type' ? 90 : undefined;

                      const pretty = label
                        .replace(/_/g, ' ')
                        .replace(/\b\w/g, (c) => c.toUpperCase());
                      return (
                        <TableCell
                          key={`col-${idx}`}
                          sx={{
                            ...(columnWidth && {
                              width: `${columnWidth}px`,
                              minWidth: `${columnWidth}px`,
                              maxWidth: `${columnWidth}px`,
                            }),
                            ...(makeSticky && {
                              position: { xs: 'static', lg: 'sticky' },
                              left: { xs: 'auto', lg: getStickyLeft(idx) },
                              zIndex: { xs: 'auto', lg: 4 },
                            }),
                            // background: 'white',
                            bgcolor: 'background.paper',
                            // minWidth: DATA_COL_WIDTH,
                            // maxWidth: DATA_COL_WIDTH,
                            fontSize: '0.85rem !important',
                            // ...(isEarlyAccess && { textAlign: 'center' }),
                          }}
                        >
                          {loading ? (
                            <Skeleton
                              variant="text"
                              width={`${40 + Math.random() * 40}%`}
                              height={18}
                              animation="wave"
                            />
                          ) : (
                            // colName.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
                            pretty
                          )}
                        </TableCell>
                      );
                    })}

                    {isHaveAction && !isActionVisitor && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          bgcolor: 'background.paper',
                          zIndex: 4,
                          textAlign: 'center',
                          fontSize: '0.85rem !important',
                        }}
                      >
                        {loading ? (
                          <Skeleton
                            variant="text"
                            width="50"
                            height={18}
                            animation="wave"
                            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                          />
                        ) : (
                          paginatedData.length > 0 && 'Action'
                        )}
                      </TableCell>
                    )}

                    {isHaveActionOnlyEdit && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isHaveActionRevoke && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isHavePayload && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isHaveDataQuickAccess && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isCopyLink && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isButtonRegisteredSite && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isButtonEnabled && (
                      <TableCell
                        sx={{
                          position: 'sticky',
                          right: 0,
                          background: 'white',
                          zIndex: 2,
                          textAlign: 'center',
                        }}
                      >
                        {loading ? (
                          <Skeleton variant="text" width="40%" height={18} animation="wave" />
                        ) : (
                          'Action'
                        )}
                      </TableCell>
                    )}

                    {isHaveArrival && (
                      <TableCell
                        sx={{ position: 'sticky', right: 0, background: 'white', zIndex: 2 }}
                      >
                        {loading ? (
                          <Skeleton variant="rectangular" width={80} height={30} animation="wave" />
                        ) : (
                          paginatedData.length > 0 && <Button variant="contained">Arrival</Button>
                        )}
                      </TableCell>
                    )}

                    {/* ✅ Choose Card button */}
                    {isHaveCard && (
                      <TableCell
                        sx={{ position: 'sticky', right: 0, background: 'white', zIndex: 2 }}
                      >
                        <Button
                          size="small"
                          color="primary"
                          variant="contained"
                          onClick={() => onChooseCard?.()}
                        >
                          Choose Card
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                </TableHead>

                <TableBodyContent
                  loading={loading}
                  rowsPerPage={rowsPerPage}
                  isHaveChecked={isHaveChecked}
                  isHaveAction={isHaveAction}
                  isActionVisitor={isActionVisitor}
                  paginatedData={paginatedData}
                  columns={columns}
                  checkedIds={checkedIds}
                  handleCheckRow={handleCheckRow}
                  isTreeSiteType={isTreeSiteType}
                  toggleRow={toggleRow}
                  isHaveAssignTracking={isHaveAssignTracking}
                  onAssignTracking={onAssignTracking}
                  isHaveAssignParking={isHaveAssignParking}
                  onAssignParking={onAssignParking}
                  openRow={openRow}
                  page={currentPage}
                  isHaveDataImage={isHaveDataImage}
                  isActionEmployee={isActionEmployee}
                  isHaveBlacklist={isHaveBlacklist}
                  isHaveVip={isHaveVip}
                  htmlFields={htmlFields}
                  htmlClampLines={htmlClampLines}
                  onRowClick={onRowClick}
                  selectedRowId={selectedRowId}
                  htmlMaxWidth={htmlMaxWidth}
                  isAccessControlType={isAccessControlType}
                  isHavePeriod={isHavePeriod}
                  isHaveEmployee={isHaveEmployee}
                  isHaveGender={isHaveGender}
                  isSiteSpaceType={isSiteSpaceType}
                  isHaveImage={isHaveImage}
                  imageFields={imageFields}
                  isCopy={isCopy}
                  isDataVerified={isDataVerified}
                  tooltipLabels={tooltipLabels}
                  isHavePdf={isHavePdf}
                  isHaveDataQuickAccess={isHaveDataQuickAccess}
                  onDetailQuickAccess={onDetailQuickAccess}
                  onFileClick={onFileClick}
                  isHaveActive={isHaveActive}
                  onActiveToggle={onActiveToggle}
                  onQuickAccessToggle={onQuickAccessToggle}
                  isHaveVerified={isHaveVerified}
                  visiblePasswords={visiblePasswords}
                  onQrCode={onQrCode}
                  togglePassword={togglePassword}
                  isStickyColumns={isStickyColumns}
                  isHavePassword={isHavePassword}
                  isOnlyBlacklist={isOnlyBlacklist}
                  isHaveAssign={isHaveAssign}
                  isHaveMap={isHaveMap}
                  isHaveUnAssign={isHaveUnAssign}
                  onAssign={onAssign}
                  onUnAssign={onUnAssign}
                  isHaveCard={isHaveCard}
                  isHaveBooleanSwitch={isHaveBooleanSwitch}
                  onBooleanSwitchChange={onBooleanSwitchChange}
                  isHaveAddEmpty={isHaveAddEmpty}
                  isHaveObjectData={isHaveObjectData}
                  objectFields={objectFields}
                  isHaveIntegration={isHaveIntegration}
                  onNameClick={onNameClick}
                  isHaveApproval={isHaveApproval}
                  onAccept={onAccept}
                  onDenied={onDenied}
                  isHaveAccess={isHaveAccess}
                  getAccessActions={getAccessActions}
                  isHaveView={isHaveView}
                  isCurrentUsed={isCurrentUsed}
                  onView={onView}
                  onCopy={onCopy}
                  onEdit={onEdit}
                  isHaveQrCode={isHaveQrCode}
                  isHavePermission={isHavePermission}
                  onPermission={onPermission}
                  isHaveViewAndAction={isHaveViewAndAction}
                  isBlacklistAction={isBlacklistAction}
                  onBlacklist={onBlacklist}
                  isActionListVisitor={isActionListVisitor}
                  isHaveSettingOperator={isHaveSettingOperator}
                  onSettingOperator={onSettingOperator}
                  isHaveActionRevoke={isHaveActionRevoke}
                  onActionAccess={onActionAccess}
                  isHaveActionOnlyEdit={isHaveActionOnlyEdit}
                  isSelectedType={isSelectedType}
                  isButtonGiveAccess={isButtonGiveAccess}
                  isButtonRegisteredSite={isButtonRegisteredSite}
                  isButtonSiteAccess={isButtonSiteAccess}
                  onGiveAccess={onGiveAccess}
                  onRegisteredSite={onRegisteredSite}
                  onEmployeeClick={onEmployeeClick}
                  onSiteAccess={onSiteAccess}
                  isCopyLink={isCopyLink}
                  onCopyLink={onCopyLink}
                  onDetailLink={onDetailLink}
                  isButtonEnabled={isButtonEnabled}
                  isButtonDisabled={isButtonDisabled}
                  onIsButtonDisabled={onIsButtonDisabled}
                  isHaveVisitor={isHaveVisitor}
                  isHavePayload={isHavePayload}
                  onHavePayload={onHavePayload}
                  onDelete={onDelete}
                  isHaveDuplicate={isHaveDuplicate}
                  onDuplicate={onDuplicate}
                  isHaveSecret={isHaveSecret}
                  visibleSecrets={visibleSecrets}
                  loadingSecrets={loadingSecrets}
                  onRevealSecret={onRevealSecret}
                  onHideSecret={onHideSecret}
                  isHaveGenerateApiKey={isHaveGenerateApiKey}
                  onGenerateApiKey={onGenerateApiKey}
                />
              </Table>
            )}
            {isInfiniteScroll && isFetchingNextPage && (
              <Box display="flex" justifyContent="center" alignItems="center" py={2}>
                <Skeleton variant="text" width={120} height={24} />
              </Box>
            )}
          </TableContainer>
          {/* {isHavePagination && (
            <TablePagination
              // rowsPerPageOptions={rowsPerPageOptions}
              rowsPerPageOptions={rowsPerPageOptions?.map((opt) =>
                opt === -1 ? { label: 'All', value: -1 } : opt,
              )}
              component="div"
              count={totalCount ?? data.length}
              rowsPerPage={rowsPerPage}
              page={currentPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ overflow: 'hidden' }}
            />
          )} */}
          {isHavePagination && !isInfiniteScroll && (
            <TablePagination
              rowsPerPageOptions={rowsPerPageOptions?.map((opt) =>
                opt === -1 ? { label: 'All', value: -1 } : opt,
              )}
              component="div"
              count={totalCount ?? data.length}
              rowsPerPage={rowsPerPage}
              page={currentPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ overflow: 'hidden' }}
            />
          )}
        </CardContent>
      </BlankCard>
      <Drawer anchor="right" open={showDrawer} onClose={() => setShowDrawer(false)}>
        <Calendar onChange={onApplyFilterCalender} />
      </Drawer>

      {/* <Drawer
        anchor="right"
        PaperProps={{
          sx: {
            width: { xs: '60vw', sm: '40vw' },
          },
        }}
        open={showDrawerFilterMore}
        onClose={() => setShowDrawerFilterMore(false)}
      >
        {filterMoreContent}
      </Drawer> */}
      <Drawer
        anchor="right"
        PaperProps={{
          sx: {
            width: { xs: '60vw', sm: '40vw' },
          },
        }}
        open={showDrawerFilterMore}
        onClose={() => setShowDrawerFilterMore(false)}
      >
        {React.isValidElement(filterMoreContent)
          ? React.cloneElement(
            filterMoreContent as React.ReactElement<{
              onClose?: () => void;
            }>,
            {
              onClose: () => setShowDrawerFilterMore(false),
            },
          )
          : filterMoreContent}
      </Drawer>
    </>
  );
}

export const DynamicTable = React.memo(DynamicTableBase) as typeof DynamicTableBase;
