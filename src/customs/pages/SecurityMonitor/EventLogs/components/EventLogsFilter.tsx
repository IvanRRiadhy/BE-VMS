import { Box, Grid2 as Grid, MenuItem, Button, Autocomplete } from '@mui/material';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/id';
import { IconRefresh } from '@tabler/icons-react';
import { useEmployeePagination } from 'src/hooks/Employee/useEmployeePagination';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import { useEffect, useMemo, useState } from 'react';
import { useDebounce } from 'src/hooks/useDebounce';
import { useInvitationVisitor } from 'src/hooks/Invitation/useInvitationVisitor';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import { useInvitationAccessControl } from 'src/hooks/Invitation/useInvitationAccessControl';
import useInvitationSite from 'src/hooks/Invitation/useInvitationSite';

dayjs.extend(utc);

interface VisitorFilters {
    site: string;
    host: string;
    visitorName: string;
    access: string;
}

interface VisitorFilterProps {
    filters: any;
    setFilters: React.Dispatch<React.SetStateAction<VisitorFilters>>;
    startDate: string;
    setStartDate: (value: string) => void;
    endDate: string;
    setEndDate: (value: string) => void;
    handleResetFilter: () => void;
    search: string;
    setSearch: (value: string) => void;
}

const EventLogsFilter = ({
    filters,
    setFilters,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    handleResetFilter,
    search,
    setSearch,
}: VisitorFilterProps) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    // const [search, setSearch] = useState<string>('');
    const debounceSearch = useDebounce(search, 500);
    const { data: visitor, isLoading, isFetching } = useInvitationVisitor({
        search: debounceSearch,
        page,
        rowsPerPage,
    });
    // const visitorOptions = visitor?.collection ?? [];
    const { sites = [] } = useInvitationSite();
    const [pageEmployee, setPageEmployee] = useState(0);
    const [rowsPerPageEmployee, setRowsPerPageEmployee] = useState(10);
    const [searchEmployee, setSearchEmployee] = useState('');
    const debouncedSearchEmployee = useDebounce(searchEmployee, 500);
    const [sortDir, setSortDir] = useState('desc');
    const { data: allVisitorEmployee = [], isFetching: isFetchingVisitor } = useEmployeePagination({
        page: pageEmployee,
        rowsPerPage: rowsPerPageEmployee,
        sortDir,
        sort_column: 'created_at',
        search: debouncedSearchEmployee,
    });
    const employeeOptions = allVisitorEmployee?.collection ?? [];
    const [selectedVisitor, setSelectedVisitor] = useState<any | null>(null);
    const [visitorInputValue, setVisitorInputValue] = useState('');
    const [selectedHost, setSelectedHost] = useState<any | null>(null);
    const [hostInputValue, setHostInputValue] = useState('');
    const [selectedSite, setSelectedSite] = useState<any | null>(null);
    const visitorOptions = useMemo(() => {
        const options = visitor?.collection ?? [];

        if (
            selectedVisitor &&
            !options.some((item: any) => String(item.id) === String(selectedVisitor.id))
        ) {
            return [selectedVisitor, ...options];
        }

        return options;
    }, [visitor?.collection, selectedVisitor]);
    const hostOptions = useMemo(() => {
        const options = employeeOptions ?? [];

        if (
            selectedHost &&
            !options.some(
                (item: any) =>
                    String(item.id ?? item.Id) ===
                    String(selectedHost.id ?? selectedHost.Id)
            )
        ) {
            return [selectedHost, ...options];
        }

        return options;
    }, [employeeOptions, selectedHost]);
    // const {
    //   data: invitationAccessControl,
    //   isLoading: isLoadingAccess,
    //   refetch,
    // } = useInvitationAccessControl();

    // const accessControls = invitationAccessControl?.collection ?? [];
    useEffect(() => {
        if (!filters.visitorName) {
            setSelectedVisitor(null);
            setVisitorInputValue('');
            setSearch('');
            setPage(0);
        }

        if (!filters.host) {
            setSelectedHost(null);
            setHostInputValue('');
            setSearchEmployee('');
            setPageEmployee(0);
        }

        if (!filters.site) {
            setSelectedSite(null);
        }
    }, [filters.visitorName, filters.host, filters.site]);

    const sourceTypeOptions = [
        'AccessControl',
        'CameraCCTV',
        'System',
        'Alarm',
        'Event',
        'PersonCategory',
        'Parking',
        'Other',
    ];

    const sectionOptions = [
        'Activity',
        'AccessControl',
        'CameraCCTV',
        'Parking',
        'TrackingPeople',
        'Other',
        'Visit',
    ];

    const eventTypeOptions = [
        'TapReader',
        'CameraCapture',
        'Alarm',
        'AlarmAck',
        'Event',
        'Status',
        'EvacuateTrigger',
        'Movement',
        'Exit',
        'Other',
    ];
    return (
        <Box
            sx={{
                p: 2,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                mb: 2,
            }}
        >
            <Grid container spacing={2} alignItems="center">

                {/* Search Keyword */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>Keyword</CustomFormLabel>

                    <CustomTextField
                        fullWidth
                        size="small"
                        value={search}
                        placeholder="Search by visitor name, host, site"
                        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                            setSearch(event.target.value);
                        }}
                    />
                </Grid>
                {/* Site */}

                {/* Start Date */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>Start Date</CustomFormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="id">
                        <DatePicker
                            format="DD/MM/YYYY"
                            value={startDate ? dayjs(startDate) : null}
                            onChange={(value) => {
                                const date = value?.isValid() ? value.format('YYYY-MM-DD') : '';

                                setStartDate(date);

                                if (date && endDate && dayjs.utc(date).isAfter(dayjs.utc(endDate), 'day')) {
                                    setEndDate(date);
                                }
                            }}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: 'small',
                                    placeholder: 'DD/MM/YYYY',
                                },
                            }}
                        />
                    </LocalizationProvider>
                </Grid>

                {/* End Date */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>End Date</CustomFormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="id">
                        <DatePicker
                            format="DD/MM/YYYY"
                            value={endDate ? dayjs(endDate) : null}
                            minDate={startDate ? dayjs(startDate) : undefined}
                            onChange={(value) => {
                                setEndDate(value?.isValid() ? value.format('YYYY-MM-DD') : '');
                            }}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: 'small',
                                    placeholder: 'DD/MM/YYYY',
                                },
                            }}
                        />
                    </LocalizationProvider>
                </Grid>
                {/* Source Type */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>Source Type</CustomFormLabel>
                    <CustomSelect
                        fullWidth
                        size="small"
                        value={filters.sourceType}
                        onChange={(event: any) => {
                            setFilters((prev) => ({
                                ...prev,
                                sourceType: event.target.value,
                            }));
                        }}
                        displayEmpty
                    >
                        <MenuItem value="">All Source Types</MenuItem>
                        {sourceTypeOptions.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </CustomSelect>
                </Grid>

                {/* Section */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>Section</CustomFormLabel>
                    <CustomSelect
                        fullWidth
                        size="small"
                        value={filters.section}
                        onChange={(event: any) => {
                            setFilters((prev) => ({
                                ...prev,
                                section: event.target.value,
                            }));
                        }}
                        displayEmpty
                    >
                        <MenuItem value="">All Sections</MenuItem>
                        {sectionOptions.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </CustomSelect>
                </Grid>

                {/* Event Type */}
                <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
                    <CustomFormLabel sx={{ mt: 0 }}>Event Type</CustomFormLabel>
                    <CustomSelect
                        fullWidth
                        size="small"
                        value={filters.eventType}
                        onChange={(event: any) => {
                            setFilters((prev) => ({
                                ...prev,
                                eventType: event.target.value,
                            }));
                        }}
                        displayEmpty
                    >
                        <MenuItem value="">All Event Types</MenuItem>
                        {eventTypeOptions.map((item) => (
                            <MenuItem key={item} value={item}>
                                {item}
                            </MenuItem>
                        ))}
                    </CustomSelect>
                </Grid>

                {/* Reset */}

                <Grid
                    size={{ xs: 12, sm: 12, xl: 1 }}
                    sx={{
                        ml: 'auto',
                    }}
                >
                    {/* <CustomFormLabel sx={{ mt: 0 }}>Action</CustomFormLabel> */}
                    <Button
                        fullWidth
                        size="small"
                        variant="contained"
                        color="primary"
                        startIcon={<IconRefresh />}
                        onClick={handleResetFilter}
                    >
                        Reset
                    </Button>
                </Grid>
            </Grid>

        </Box>
    );
};

export default EventLogsFilter;
