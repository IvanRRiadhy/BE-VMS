import {
  Autocomplete,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid2 as Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { IconDeviceFloppy, IconInfoCircle } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { getSettingVms, updateSettingVms } from 'src/customs/api/Admin/Setting';
import { showSwal } from 'src/customs/components/alerts/alerts';
import { useSites } from 'src/hooks/Sites/useSites';

interface Props {
  configuration: any;
  setConfiguration: React.Dispatch<React.SetStateAction<any>>;
  initialCardAccessEnabled: boolean;
  setInitialCardAccessEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  giveCardSettingEnabled: boolean;
  setGiveCardSettingEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function VMSConfigurationTab() {
  const [configuration, setConfiguration] = useState({
    default_site_id: null,
    employeeInvitationMode: '',
    visitorInvitationMode: '',
    grant_access_mode: 0,
    grantAccessWhen: 0,
    initialGrantAcess: '',
    temporaryAccessBeforeMinutes: 0,
    temporaryAccessAfterMinutes: 0,
    needHostApproval: false,
    approval_workflow_id: null,
    autoCheckout: false,
    autoCheckoutAfterMinutes: 0,
    // QR & Checkout Configuration
    accessScheduleMode: 'DailyRolling',
    checkoutClearancePolicy: 'Immediate',
    exitGracePeriodMinutes: 0,

    // Cancellation default (hidden from form)
    allowInvitationCancel: true,
    cancelationDurationMode: 'None',
    cancelationDuration: 0,
  });

  const [initialCardAccessEnabled, setInitialCardAccessEnabled] = useState(false);
  const [giveCardSettingEnabled, setGiveCardSettingEnabled] = useState(false);
  const { data: sites = [] } = useSites();
  // const { data: approvalWorkflow = [], isLoading } = useApprovalWorkflow();

  const handleChange = (key: keyof typeof configuration, value: any) => {
    setConfiguration((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const handleSwitch =
    (key: keyof typeof configuration) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setConfiguration((prev) => ({
        ...prev,
        [key]: event.target.checked,
      }));
    };

  const fetchConfiguration = async () => {
    try {
      const res = await getSettingVms();

      const data = res.collection;

      setConfiguration({
        default_site_id: data.default_site_id,
        employeeInvitationMode: data.employee_access_mode,
        visitorInvitationMode: data.visitor_access_mode,
        grant_access_mode: data.grant_access_mode,
        grantAccessWhen: data.grant_access_when,
        initialGrantAcess: data.initial_grant_access,
        temporaryAccessBeforeMinutes: data.temporary_access_before_minutes,
        temporaryAccessAfterMinutes: data.temporary_access_after_minutes,
        needHostApproval: data.need_host_approval,
        approval_workflow_id: data.approval_workflow_id,
        autoCheckout: data.auto_signout,
        autoCheckoutAfterMinutes: data.auto_signout_after_minutes,
        accessScheduleMode: data.access_schedule_mode ?? 'DailyRolling',
        checkoutClearancePolicy: data.checkout_clearance_policy ?? 'Immediate',
        exitGracePeriodMinutes: data.exit_grace_period_minutes ?? 0,

        // Cancellation default
        allowInvitationCancel: true,
        cancelationDurationMode: 'None',
        cancelationDuration: 0,
      });
    } catch (err) {
      showSwal('error', 'Failed to load configuration.');
    }
  };

  useEffect(() => {
    fetchConfiguration();
  }, []);

  const handleSubmit = async () => {
    try {
      const payload = {
        default_site_id: configuration.default_site_id,

        employee_access_mode: configuration.employeeInvitationMode,
        visitor_access_mode: configuration.visitorInvitationMode,

        grant_access_mode: configuration.grant_access_mode,
        grant_access_when: configuration.grantAccessWhen,
        initial_grant_access: configuration.initialGrantAcess,

        temporary_access_before_minutes: Number(
          configuration.temporaryAccessBeforeMinutes || 0
        ),
        temporary_access_after_minutes: Number(
          configuration.temporaryAccessAfterMinutes || 0
        ),

        need_host_approval: configuration.needHostApproval,
        approval_workflow_id: configuration.needHostApproval
          ? configuration.approval_workflow_id
          : null,

        auto_signout: configuration.autoCheckout,
        auto_signout_after_minutes: configuration.autoCheckout
          ? Number(configuration.autoCheckoutAfterMinutes || 0)
          : 0,

        // QR & Checkout Configuration
        access_schedule_mode: configuration.accessScheduleMode,
        checkout_clearance_policy: configuration.checkoutClearancePolicy,
        exit_grace_period_minutes:
          configuration.checkoutClearancePolicy === 'TemporaryExitPass'
            ? Number(configuration.exitGracePeriodMinutes || 0)
            : 0,

        // Cancellation Configuration (hidden defaults)
        allow_invitation_cancel: true,
        cancelation_duration_mode: 'None',
        cancelation_duration: 0,
      };

      await updateSettingVms(payload);

      showSwal('success', 'Configuration saved successfully.');
    } catch (err: any) {
      showSwal(
        'error',
        err?.response?.data?.collection ||
        err?.response?.data?.msg ||
        'Failed to save configuration.',
      );
    }
  };
  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      <Grid container spacing={3}>
        {/* Site */}
        <Grid size={{ xs: 12 }}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Location
            </Typography>
            <FormControl fullWidth>
              <Autocomplete
                fullWidth
                options={sites}
                getOptionKey={(option) => option.id}
                value={
                  sites.find(
                    (site) =>
                      String(site.id).toLowerCase() ===
                      String(configuration.default_site_id ?? '').toLowerCase(),
                  ) ?? null
                }
                getOptionLabel={(option) => option.name ?? ''}
                isOptionEqualToValue={(option, value) =>
                  String(option.id).toLowerCase() === String(value.id).toLowerCase()
                }
                onChange={(_, value) => handleChange('default_site_id', value?.id ?? '')}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Select Default Site" />
                )}
              />
            </FormControl>
          </Paper>
        </Grid>
        {/* Employee */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Employee Configuration
            </Typography>

            <Typography sx={{ mb: 1 }}>Access Mode</Typography>
            {/* <FormControl fullWidth> */}
            {/* <InputLabel>Employee Access Mode</InputLabel> */}
            <Select
              label="Invitation Mode"
              value={configuration.employeeInvitationMode}
              onChange={(e) => handleChange('employeeInvitationMode', e.target.value)}
              fullWidth
            >
              <MenuItem value="DirectAccess">Direct Access</MenuItem>
              <MenuItem value="NeedCheckIn">Need Check In</MenuItem>
              <MenuItem value="NeedVisitorCard">Need Visitor Card</MenuItem>
              <MenuItem value="TemporaryAccess">Temporary Access</MenuItem>
            </Select>
            {/* </FormControl> */}
          </Paper>
        </Grid>

        {/* Visitor */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Visitor Configuration
            </Typography>

            <Typography sx={{ mb: 1 }}>Access Mode</Typography>
            {/* <FormControl fullWidth>
              <InputLabel>Visitor Access Mode</InputLabel> */}
            <Select
              label="Invitation Mode"
              value={configuration.visitorInvitationMode}
              onChange={(e) => handleChange('visitorInvitationMode', e.target.value)}
              fullWidth
            >
              <MenuItem value="QRCode">QR Code</MenuItem>
              <MenuItem value="TemporaryCard">Temporary Card</MenuItem>
              <MenuItem value="FaceRecognition">Face Recognition</MenuItem>
              <MenuItem value="ManualRegistration">Manual Registration</MenuItem>
            </Select>
            {/* </FormControl> */}
          </Paper>
        </Grid>

        {/* Credential */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Grant Access
            </Typography>

            <FormControl fullWidth sx={{ mt: 0 }}>
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 1 }}>
                <Typography>Disable Previous Access</Typography>

                <Tooltip
                  title="When Disable Old QR Access is selected, previous Visitor QR access will be disabled. Employee QR access will not be affected."
                  placement="top"
                  arrow
                >
                  <IconButton
                    size="small"
                    sx={{
                      p: 0.25,
                      color: 'text.secondary',
                    }}
                  >
                    <IconInfoCircle size={16} />
                  </IconButton>
                </Tooltip>
              </Stack>

              <Select
                label=""
                value={configuration.grant_access_mode}
                onChange={(e) => handleChange('grant_access_mode', e.target.value)}
              >
                <MenuItem value="DisableOldQRAccess">Disable Old QR Access</MenuItem>
                <MenuItem value="None">None</MenuItem>
              </Select>
            </FormControl>


            {/* <InputLabel>When Grant Access</InputLabel> */}
            <Typography sx={{ my: 1 }}>When Grant Access</Typography>
            <Select
              label="Grant Access"
              value={configuration.grantAccessWhen}
              onChange={(e) => handleChange('grantAccessWhen', e.target.value)}
              fullWidth
            >
              <MenuItem value="TimeVisit">Time Visit</MenuItem>
            </Select>

          </Paper>
        </Grid>

        {/* Access */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Access Configuration
            </Typography>

            {/* <Grid container spacing={2}> */}
            {/* <Grid size={{ xs: 12, md: 4 }}> */}

            <Typography mb={1}>
              Initial Grant Access
            </Typography>
            <Select
              label="Grant Access"
              value={configuration.initialGrantAcess}
              onChange={(e) => handleChange('initialGrantAcess', e.target.value)}
              fullWidth
            >
              <MenuItem value={'QRCode'}>QR Code</MenuItem>
              <MenuItem value={'TimeVisit'}>TimeVisit</MenuItem>
            </Select>

            {/* </Grid> */}

            {/* <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Before (Minutes)"
                  value={configuration.temporaryAccessBeforeMinutes}
                  onChange={(e) => handleChange('temporaryAccessBeforeMinutes', e.target.value)}
                  slotProps={{
                    htmlInput: {
                      min: 0,
                    },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="After (Minutes)"
                  value={configuration.temporaryAccessAfterMinutes}
                  onChange={(e) => handleChange('temporaryAccessAfterMinutes', e.target.value)}
                  slotProps={{
                    htmlInput: {
                      min: 0,
                    },
                  }}
                />
              </Grid> */}
            {/* </Grid> */}
          </Paper>
        </Grid>

        {/* Automation */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Automation
            </Typography>

            <Stack spacing={2}>
              {/* <FormControlLabel
                control={
                  <Switch
                    checked={configuration.needHostApproval}
                    onChange={handleSwitch('needHostApproval')}
                  />
                }
                label="Need Host Approval"
              />
              {configuration.needHostApproval && (
                <>
                  <Typography variant="h6" fontWeight={600} mb={1} mt={2}>
                    Approval Workflow
                  </Typography>

                  <Autocomplete
                    fullWidth
                    options={approvalWorkflow}
                    value={
                      approvalWorkflow.find(
                        (item: any) => item.id === configuration.approval_workflow_id,
                      ) ?? null
                    }
                    getOptionLabel={(option) => option.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(_, value) => handleChange('approval_workflow_id', value?.id ?? '')}
                    renderInput={(params) => (
                      <TextField {...params} placeholder="Select Approval Workflow" />
                    )}
                  />
                </>
              )} */}

              <FormControlLabel
                control={
                  <Switch
                    checked={configuration.autoCheckout}
                    onChange={handleSwitch('autoCheckout')}
                  />
                }
                label="Enable Auto Checkout"
              />

              {configuration.autoCheckout && (
                <Box>
                  <Typography mb={1}>Auto Checkout After (Minutes)</Typography>
                  <TextField
                    sx={{ maxWidth: 300 }}
                    type="number"
                    // label="Auto Checkout After (Minutes)"
                    value={configuration.autoCheckoutAfterMinutes}
                    onChange={(e) => handleChange('autoCheckoutAfterMinutes', e.target.value)}
                  />
                </Box>
              )}
            </Stack>
          </Paper>
        </Grid>
        {/* QR & Checkout Configuration */}
        <Grid size={12}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              QR & Checkout Configuration
            </Typography>

            <Grid container spacing={3}>
              {/* Access Schedule Mode */}
              <Grid size={{ xs: 12, md: 6 }}>
                {/* <FormControl fullWidth>
                  <InputLabel>Access Schedule Mode</InputLabel> */}
                <Typography>Access Schedule Mode</Typography>
                <Select
                  label="Access Schedule Mode"
                  value={configuration.accessScheduleMode}
                  onChange={(e) =>
                    handleChange('accessScheduleMode', e.target.value)
                  }
                  fullWidth
                >
                  <MenuItem value="DailyRolling">Daily Rolling</MenuItem>
                  <MenuItem value="FixedSchedule">Fixed Schedule</MenuItem>
                </Select>
                {/* </FormControl> */}
                {/* 
                <Typography variant="caption" color="text.secondary" mt={1} display="block">
                  {configuration.accessScheduleMode === 'DailyRolling'
                    ? 'QR Code akan diperbarui setiap hari.'
                    : 'QR Code akan tetap sama selama jadwal kunjungan.'}
                </Typography> */}
              </Grid>

              {/* Checkout Clearance Policy */}
              <Grid size={{ xs: 12, md: 6 }}>
                {/* <FormControl fullWidth>
                  <InputLabel>Checkout Clearance Policy</InputLabel> */}
                <Typography>Checkout Clearance Policy</Typography>
                <Select
                  label="Checkout Clearance Policy"
                  value={configuration.checkoutClearancePolicy}
                  onChange={(e) =>
                    handleChange('checkoutClearancePolicy', e.target.value)
                  }
                  fullWidth
                >
                  <MenuItem value="Immediate">Immediate</MenuItem>
                  <MenuItem value="TemporaryExitPass">
                    Temporary Exit Pass
                  </MenuItem>
                </Select>
                {/* </FormControl> */}

                {/* <Typography variant="caption" color="text.secondary" mt={1} display="block">
                  {configuration.checkoutClearancePolicy === 'Immediate'
                    ? 'Semua akses akan langsung direvoke setelah checkout.'
                    : 'QR Code tetap aktif selama masa tenggang setelah checkout.'}
                </Typography> */}
              </Grid>

              {/* Exit Grace Period */}
              {configuration.checkoutClearancePolicy === 'TemporaryExitPass' && (
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Exit Grace Period (Minutes)"
                    value={configuration.exitGracePeriodMinutes}
                    onChange={(e) =>
                      handleChange('exitGracePeriodMinutes', e.target.value)
                    }
                    slotProps={{
                      htmlInput: {
                        min: 1,
                      },
                    }}
                    helperText=""
                  />
                </Grid>
              )}
            </Grid>
          </Paper>
        </Grid>


        <Grid size={12} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            size="medium"
            onClick={handleSubmit}
            startIcon={<IconDeviceFloppy />}
          >
            Save Configuration
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
