import { IconButton, Box, AppBar, Toolbar, Stack, Theme } from '@mui/material';

import { useSelector, useDispatch } from 'src/store/Store';
import { IconMenu2, IconMoon, IconMoonFilled } from '@tabler/icons-react';
// import Notifications from 'src/layouts/full/vertical/header/Notification';

import Profile from 'src/layouts/full/vertical/header/Profile';
import { AppState } from 'src/store/Store';
import { styled, useMediaQuery, useTheme } from '@mui/material';
import Language from 'src/layouts/full/vertical/header/Language';
import Logo from 'src/assets/images/logos/BI_Logo.png';
// import Logo from 'src/assets/images/logos/bio-experience-1x1-logo.png';
import CustomNavigation from 'src/customs/components/header/navigation/CustomNavigation';
import { toggleMobileSidebar, setDarkMode } from 'src/store/customizer/CustomizerSlice';
import { lazy } from 'react';
import { getConfig } from 'src/config';

const Notifications = lazy(() => import('src/layouts/full/vertical/header/Notification'));

const AppBarStyled = styled(AppBar)(({ theme }) => ({
  background: theme.palette.background.paper,
  justifyContent: 'center',
  backdropFilter: 'blur(4px)',
  boxShadow: 'none',
  padding: '2.5px',
  width: '100%',
  zIndex: 1200,
  borderBottom: '1px solid rgba(0,0,0,0.05)',
  // [theme.breakpoints.up('lg')]: {
  //   minHeight: customizer.TopbarHeight,
  // },
}));

const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
  // paddingLeft: lgUp ? '10px !important' : '10px !important',
  paddingRight: theme.spacing(2),
  width: '100%',
  color: `${theme.palette.text.secondary} !important`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
}));

const HeaderHorizontal = ({ itemDataCustomNavListing, itemDataCustomSidebarItems }: any) => {
  const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up('xl'));
  const xl = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'));
  const lgDown = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'));
  const customizer = useSelector((state: AppState) => state.customizer);
  const dispatch = useDispatch();

  const isDark = customizer.activeMode === 'dark';

  const handleToggleTheme = () => {
    dispatch(setDarkMode(isDark ? 'light' : 'dark'));
  };

  const config = getConfig();

  const logoUrl = config.LOGO_URL || Logo;

  return (
    <AppBarStyled
      position="sticky"
      color="default"
      elevation={8}
      sx={{
        borderBottom: '1px solid rgba(0,0,0,0.1)',
        minHeight: {
          lg: customizer.TopbarHeight,
        },
      }}
    >
      <ToolbarStyled
        sx={{
          paddingLeft: '10px !important',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* {!isMobile && (
              <Box sx={{ width: xl ? '0px' : 'none', overflow: 'hidden' }}>
                <img src={Logo} width={45} height={45} />
              </Box>
            )} */}
            {/* {lgUp && (
              <Box sx={{ width: xl ? '0px' : 'none', overflow: 'hidden' }}>
                <img src={logoUrl} width={45} height={45} />
              </Box>
            )} */}
          </Box>
          {xl && (
            <IconButton
              color="inherit"
              aria-label="menu"
              onClick={() => dispatch(toggleMobileSidebar())}
            >
              <IconMenu2 />
            </IconButton>
          )}
        </Box>

        {customizer.isHorizontal && (
          <CustomNavigation
            itemDataCustomNavListing={itemDataCustomNavListing}
            itemDataCustomSidebarItems={itemDataCustomSidebarItems}
          />
        )}

        {/* Kanan: Mode, Notifikasi, Profile */}
        <Stack spacing={1} direction="row" alignItems="center">
          {/* <IconButton color="inherit" onClick={handleToggleTheme}>
            {isDark ? <IconMoonFilled size={20} /> : <IconMoon size={20} />}
          </IconButton> */}

          <Notifications />
          <Language />
          <Profile />
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
};

export default HeaderHorizontal;
