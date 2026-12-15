import {
  IconHome,
  IconSettings,
  IconUserCircle,
  IconBuildingSkyscraper,
  IconUsers,
  IconSitemap,
  IconCards,
  IconUsersGroup,
  IconScript,
  IconWorldCog,
  IconAccessible,
  IconMailFilled,
  IconCalendarCheck,
  IconSettingsFilled,
  IconCheck,
  IconMail,
  IconHistory,
  IconFile,
  IconReport,
  IconSteeringWheel,
  IconCalendarClock,
  IconPackageExport,
  IconUser,
  IconEye,
  IconPrinter,
  IconRun,
  IconBell,
  IconLink,
  IconCar,
} from '@tabler/icons-react';
import { uniqueId } from 'lodash';
import { ItemDataCustomNavListing } from './CustomNavListing';
import { ItemDataCustomSidebarItems } from './CustomSidebarItems';

export const AdminNavListingData: ItemDataCustomNavListing[] = [
  // DASHBOARD.
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/admin/dashboard',
    children: [
      {
        id: uniqueId(),
        title: 'Dashboard',
        icon: IconHome,
        href: '/admin/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Insight',
        icon: IconEye,
        href: '/admin/insight',
      },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'Dashboard',
  //   icon: IconHome,
  //   href: '/admin/dashboard',
  // },
  {
    id: uniqueId(),
    title: 'navigation.manage_system',
    icon: IconSettings,
    href: '/admin/manage/',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.company_department',
        icon: IconBuildingSkyscraper,
        href: '/admin/manage/companys-deparments',
      },
      {
        id: uniqueId(),
        title: 'Enrollment',
        icon: IconPackageExport,
        href: '/admin/manage/enrollment',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.employees',
            icon: IconUsers,
            href: '/admin/manage/employees',
          },
          {
            id: uniqueId(),
            title: 'navigation.blacklist_employee',
            icon: IconUsers,
            href: '/admin/manage/blacklist-employees',
          },
          // {
          //   id: uniqueId(),
          //   title: 'navigation.staff',
          //   icon: IconSteeringWheel,
          //   href: '/admin/manage/delivery/staff',
          // },

          // {
          //   id: uniqueId(),
          //   title: 'VIP',
          //   icon: IconStars,
          //   href: '/admin/manage/vip',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'Vendor',
          //   icon: IconUsers,
          //   href: '/admin/manage/vendor',
          // },
        ],
      },

      {
        id: uniqueId(),
        title: 'Site & Visitor Type',
        icon: IconPackageExport,
        href: '/admin/manage/configuration',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.access_control',
            icon: IconAccessible,
            href: '/admin/manage/access-control',
          },
          {
            id: uniqueId(),
            title: 'navigation.custom_field',
            icon: IconSettings,
            href: '/admin/manage/custom-field',
          },
          {
            id: uniqueId(),
            title: 'navigation.site_space',
            icon: IconSitemap,
            href: '/admin/manage/site-space',
          },
          {
            id: uniqueId(),
            title: 'navigation.visitor_type',
            icon: IconUsersGroup,
            href: '/admin/manage/visitor-type',
          },
        ],
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.site_space',
      //   icon: IconSitemap,
      //   href: '/admin/manage/site-space',
      // },
      {
        id: uniqueId(),
        title: 'navigation.card',
        icon: IconCards,
        href: '/admin/manage/card',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.timeaccess',
      //   icon: IconCalendarCheck,
      //   href: '/admin/manage/time-access',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_type',
      //   icon: IconUsersGroup,
      //   href: '/admin/manage/visitor-type',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.document',
      //   icon: IconScript,
      //   href: '/admin/manage/document',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.brand',
      //   icon: IconBrandMedium,
      //   href: '/admin/manage/brand',
      // },

      {
        id: uniqueId(),
        title: 'Integration',
        icon: IconPackageExport,
        href: '/admin/manage/integration',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.integration',
            icon: IconWorldCog,
            href: '/admin/manage/integration',
          },
          {
            id: uniqueId(),
            title: 'Event Logs',
            icon: IconWorldCog,
            href: '/admin/manage/integration/event-logs',
          },
          {
            id: uniqueId(),
            title: 'Event Subscription',
            icon: IconWorldCog,
            href: '/admin/manage/integration/event-subscription',
          },
        ],
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.setting_smtp',
      //   icon: IconMailFilled,
      //   href: '/admin/manage/setting-smtp',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.access_control',
      //   icon: IconAccessible,
      //   href: '/admin/manage/access-control',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.custom_field',
      //   icon: IconSettings,
      //   href: '/admin/manage/custom-field',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_role',
      //   icon: IconUserCircle,
      //   href: '/admin/manage/visitor-role',
      // },

      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_providers',
      //   icon: IconUserCircle,
      //   href: '/admin/manage/visitor-providers',
      // },

      // {
      //   id: uniqueId(),
      //   title: 'navigation.zone',
      //   icon: IconMapPin,
      //   href: '/admin/manage/zone',
      // },

      {
        id: uniqueId(),
        title: 'navigation.settings',
        icon: IconSettingsFilled,
        chipColor: 'secondary',
        href: '/admin/settings',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.notification',
      //   icon: IconBell,
      //   chipColor: 'secondary',
      //   href: '/admin/notification',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'navigation.visitor',
    icon: IconUser,
    href: '/admin/visitor',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.list_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/list-visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Live Visitor',
      //   icon: IconUserCircle,
      //   chipColor: 'secondary',
      //   href: '/admin/visitor/live-visitor',
      // },
      {
        id: uniqueId(),
        title: 'transction_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/transaction-visitor',
      },
      {
        id: uniqueId(),
        title: 'navigation.shareLink',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/share-link',
      },
      {
        id: uniqueId(),
        title: 'blacklist_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/blacklist-visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.scheduler',
      //   icon: IconCalendarClock,
      //   href: '/admin/visitor/scheduler',
      // },
    ],
  },

  {
    id: uniqueId(),
    title: 'User',
    icon: IconUser,
    href: '/admin/user',
    children: [
      {
        id: uniqueId(),
        title: 'User',
        icon: IconUsers,
        chipColor: 'secondary',
        href: '/admin/users',
      },
      {
        id: uniqueId(),
        title: 'User Group',
        icon: IconUsers,
        chipColor: 'secondary',
        href: '/admin/users-group',
      },
    ],
  },

  {
    id: uniqueId(),
    title: 'report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/admin/report',
    children: [
      {
        id: uniqueId(),
        title: 'Invitation',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/transaction-log',
      },
      {
        id: uniqueId(),
        title: 'Investigate',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/investigate',
      },
      {
        id: uniqueId(),
        title: 'Activity Logs',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/activity-logs',
      },
      {
        id: uniqueId(),
        title: 'Approval',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/approval-workflow',
      },
      {
        id: uniqueId(),
        title: 'Incident',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/security-incident',
      },
      {
        id: uniqueId(),
        title: 'Parking',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/parking',
      },
      {
        id: uniqueId(),
        title: 'Visitor',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Invitation',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/invitation',
      // },

      // {
      //   id: uniqueId(),
      //   title: 'Operator Activity Log',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/operator-activity-log',
      // },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'print_badge',
  //   icon: IconPrinter,
  //   chipColor: 'secondary',
  //   href: '/admin/print-badge',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Parking Access',
  //   icon: IconCar,
  //   href: '/admin/sso',
  //   color: '#FFFFFF',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'evacuate',
  //   icon: IconRun,
  //   href: '/admin/evacuate',
  //   backgroundColor: '#D32F2F',
  //   color: '#FFFFFF',
  // },

  // {
  //   id: uniqueId(),
  //   title: 'Operator View',
  //   icon: IconEye,
  //   href: '/admin/view',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.helps',
  //   icon: IconCommand,
  //   href: '/',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.faq',
  //   icon: IconHelp,
  //   href: '/',
  // },
];

export const AdminCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    navlabel: true,
    subheader: 'MENU',
  },
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/admin/dashboard',
    children: [
      {
        id: uniqueId(),
        title: 'Dashboard',
        icon: IconHome,
        href: '/admin/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Insight',
        icon: IconEye,
        href: '/admin/insight',
      },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'Monitoring',
  //   icon: IconEye,
  //   href: '/admin/monitoring',
  // },
  {
    id: uniqueId(),
    title: 'Manages system',
    icon: IconSettings,
    href: '/admin/manage/',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.company_department',
        icon: IconBuildingSkyscraper,
        href: '/admin/manage/companys-deparments',
      },
      {
        id: uniqueId(),
        title: 'Enrollment',
        icon: IconPackageExport,
        href: '/admin/manage/enrollment',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.employees',
            icon: IconUsers,
            href: '/admin/manage/employees',
          },
          {
            id: uniqueId(),
            title: 'navigation.blacklist_employee',
            icon: IconUsers,
            href: '/admin/manage/blacklist-employees',
          },
          // {
          //   id: uniqueId(),
          //   title: 'navigation.staff',
          //   icon: IconSteeringWheel,
          //   href: '/admin/manage/delivery/staff',
          // },

          // {
          //   id: uniqueId(),
          //   title: 'VIP',
          //   icon: IconStars,
          //   href: '/admin/manage/vip',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'Vendor',
          //   icon: IconUsers,
          //   href: '/admin/manage/vendor',
          // },
        ],
      },

      // {
      //   id: uniqueId(),
      //   title: 'navigation.site_space',
      //   icon: IconSitemap,
      //   href: '/admin/manage/site-space',
      // },
      {
        id: uniqueId(),
        title: 'Site & Visitor Type',
        icon: IconPackageExport,
        href: '/admin/manage/configuration',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.access_control',
            icon: IconAccessible,
            href: '/admin/manage/access-control',
          },
          {
            id: uniqueId(),
            title: 'navigation.custom_field',
            icon: IconSettings,
            href: '/admin/manage/custom-field',
          },
          {
            id: uniqueId(),
            title: 'navigation.site_space',
            icon: IconSitemap,
            href: '/admin/manage/site-space',
          },
          {
            id: uniqueId(),
            title: 'navigation.visitor_type',
            icon: IconUsersGroup,
            href: '/admin/manage/visitor-type',
          },
        ],
      },
      {
        id: uniqueId(),
        title: 'navigation.card',
        icon: IconCards,
        href: '/admin/manage/card',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.timeaccess',
      //   icon: IconCalendarCheck,
      //   href: '/admin/manage/time-access',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_type',
      //   icon: IconUsersGroup,
      //   href: '/admin/manage/visitor-type',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.document',
      //   icon: IconScript,
      //   href: '/admin/manage/document',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.brand',
      //   icon: IconBrandMedium,
      //   href: '/admin/manage/brand',
      // },
      {
        id: uniqueId(),
        title: 'Integration',
        icon: IconPackageExport,
        href: '/admin/manage/integration',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.integration',
            icon: IconWorldCog,
            href: '/admin/manage/integration',
          },
          {
            id: uniqueId(),
            title: 'Event Logs',
            icon: IconWorldCog,
            href: '/admin/manage/integration/event-logs',
          },
          {
            id: uniqueId(),
            title: 'Event Subscription',
            icon: IconWorldCog,
            href: '/admin/manage/integration/event-subscription',
          },
        ],
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.setting_smtp',
      //   icon: IconMailFilled,
      //   href: '/admin/manage/setting-smtp',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.access_control',
      //   icon: IconAccessible,
      //   href: '/admin/manage/access-control',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.custom_field',
      //   icon: IconSettings,
      //   href: '/admin/manage/custom-field',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_role',
      //   icon: IconUserCircle,
      //   href: '/admin/manage/visitor-role',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.visitor_providers',
      //   icon: IconUserCircle,
      //   href: '/admin/manage/visitor-providers',
      // },
      {
        id: uniqueId(),
        title: 'navigation.settings',
        icon: IconSettingsFilled,
        chipColor: 'secondary',
        href: '/admin/settings',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.notification',
      //   icon: IconBell,
      //   chipColor: 'secondary',
      //   href: '/admin/notification',
      // },
    ],
  },

  {
    id: uniqueId(),
    title: 'navigation.visitor',
    icon: IconUser,
    href: '/admin/visitor',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.list_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/list-visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Live Visitor',
      //   icon: IconUserCircle,
      //   chipColor: 'secondary',
      //   href: '/admin/visitor/live-visitor',
      // },
      {
        id: uniqueId(),
        title: 'transction_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/transaction-visitor',
      },
      {
        id: uniqueId(),
        title: 'navigation.shareLink',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/share-link',
      },
      {
        id: uniqueId(),
        title: 'blacklist_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/admin/visitor/blacklist-visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.scheduler',
      //   icon: IconCalendarClock,
      //   href: '/admin/visitor/scheduler',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'Approval Workflow',
      //   icon: IconCheck,
      //   href: '/admin/approval-workflow',
      // },
    ],
  },

  {
    id: uniqueId(),
    title: 'User',
    icon: IconUser,
    href: '/admin/user',
    children: [
      {
        id: uniqueId(),
        title: 'User',
        icon: IconUsers,
        chipColor: 'secondary',
        href: '/admin/users',
      },
      {
        id: uniqueId(),
        title: 'User Group',
        icon: IconUsers,
        chipColor: 'secondary',
        href: '/admin/users-group',
      },
    ],
  },
  {
    id: uniqueId(),
    title: 'report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/admin/report',
    children: [
      {
        id: uniqueId(),
        title: 'Invitation',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/transaction-log',
      },
      {
        id: uniqueId(),
        title: 'Investigate',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/investigate',
      },
      {
        id: uniqueId(),
        title: 'Activity Logs',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/activity-logs',
      },
      {
        id: uniqueId(),
        title: 'Incident',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/security-incident',
      },
      {
        id: uniqueId(),
        title: 'Parking',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/parking',
      },
      {
        id: uniqueId(),
        title: 'Visitor',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/admin/report/visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Operator Activity Log',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/operator-activity-log',
      // },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'print_badge',
  //   icon: IconPrinter,
  //   chipColor: 'secondary',
  //   href: '/admin/print-badge',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'evacuate',
  //   icon: IconRun,
  //   href: '/admin/evacuate',
  // },

  // {
  //   id: uniqueId(),
  //   title: 'Operator View',
  //   icon: IconEye,
  //   href: '/admin/view',
  // },

  // {
  //   id: uniqueId(),
  //   title: 'navigation.helps',
  //   icon: IconCommand,
  //   href: '/',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.faq',
  //   icon: IconHelp,
  //   href: '/',
  // },
];

export const OperatorAdminNavListingData: ItemDataCustomNavListing[] = [
  // Operator Admin
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    chip: 'Main View',
    chipColor: 'secondary',
    href: '/operator-admin/dashboard',
  },
  {
    id: uniqueId(),
    title: 'navigation.manage_system',
    icon: IconSettings,
    href: '/operator-admin/manage/',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.company_department',
        icon: IconBuildingSkyscraper,
        href: '/operator-admin/manage/companys-deparments',
      },
      {
        id: uniqueId(),
        title: 'Enrollment',
        icon: IconPackageExport,
        href: '/operator-admin/manage/enrollment',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.employees',
            icon: IconUsers,
            href: '/operator-admin/manage/employees',
          },
          // {
          //   id: uniqueId(),
          //   title: 'navigation.staff',
          //   icon: IconSteeringWheel,
          //   href: '/operator-admin/manage/delivery/staff',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'VIP',
          //   icon: IconStars,
          //   href: '/operator-admin/manage/vip',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'Vendor',
          //   icon: IconUsers,
          //   href: '/operator-admin/manage/vendor',
          // },
        ],
      },
      {
        id: uniqueId(),
        title: 'navigation.site_space',
        icon: IconSitemap,
        href: '/operator-admin/manage/site-space',
      },
      {
        id: uniqueId(),
        title: 'navigation.card',
        icon: IconCards,
        href: '/operator-admin/manage/card',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.timeaccess',
      //   icon: IconCalendarCheck,
      //   href: '/operator-admin/manage/time-access',
      // },
      {
        id: uniqueId(),
        title: 'navigation.visitor_type',
        icon: IconUsersGroup,
        href: '/operator-admin/manage/visitor-type',
      },
      {
        id: uniqueId(),
        title: 'navigation.document',
        icon: IconScript,
        href: '/operator-admin/manage/document',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.brand',
      //   icon: IconBrandMedium,
      //   href: '/operator-admin/manage/brand',
      // },
      {
        id: uniqueId(),
        title: 'navigation.integration',
        icon: IconWorldCog,
        href: '/operator-admin/manage/integration',
      },
      {
        id: uniqueId(),
        title: 'navigation.setting_smtp',
        icon: IconMailFilled,
        href: '/operator-admin/manage/setting-smtp',
      },
      {
        id: uniqueId(),
        title: 'navigation.access_control',
        icon: IconAccessible,
        href: '/operator-admin/manage/access-control',
      },
      {
        id: uniqueId(),
        title: 'navigation.custom_field',
        icon: IconSettings,
        href: '/operator-admin/manage/custom-field',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.zone',
      //   icon: IconMapPin,
      //   href: '/operator-admin/manage/zone',
      // },
      {
        id: uniqueId(),
        title: 'navigation.settings',
        icon: IconSettingsFilled,
        chipColor: 'secondary',
        href: '/operator-admin/settings',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.notification',
      //   icon: IconBell,
      //   chipColor: 'secondary',
      //   href: '/operator-admin/notification',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'navigation.visitor',
    icon: IconUser,
    href: '/operator-admin/visitor',
    children: [
      {
        id: uniqueId(),
        title: 'List Visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/list-visitor',
      },
      {
        id: uniqueId(),
        title: 'Live Visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/live-visitor',
      },
      {
        id: uniqueId(),
        title: 'Transaction Visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/transaction-visitor',
      },
      {
        id: uniqueId(),
        title: 'Share Link Invitation',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/share-link',
      },
      {
        id: uniqueId(),
        title: 'blacklist_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/blacklist-visitor',
      },
      {
        id: uniqueId(),
        title: 'navigation.scheduler',
        icon: IconCalendarClock,
        href: '/operator-admin/visitor/scheduler',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Approval Workflow',
      //   icon: IconCalendarClock,
      //   href: '/operator-admin/approval-workflow',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'User',
    icon: IconUsers,
    chipColor: 'secondary',
    href: '/operator-admin/user',
  },
  {
    id: uniqueId(),
    title: 'report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/operator-admin/report',
    children: [
      {
        id: uniqueId(),
        title: 'Invitation',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/operator-admin/report/transaction-log',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Approval Workflow',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/approval-workflow',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'Operator Activity Log',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/operator-activity-log',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'print_badge',
    icon: IconPrinter,
    chipColor: 'secondary',
    href: '/operator-admin/print-badge',
  },
  // {
  //   id: uniqueId(),
  //   title: 'evacuate',
  //   icon: IconRun,
  //   href: '/operator-admin/evacuate',
  // },
  {
    id: uniqueId(),
    title: 'Operator View',
    icon: IconEye,
    href: '/operator-admin/view',
  },
];

export const OperatorAdminCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    chip: 'Main View',
    chipColor: 'secondary',
    href: '/operator-admin/dashboard',
  },
  // Operator Admin
  {
    id: uniqueId(),
    title: 'navigation.manage_system',
    icon: IconSettings,
    href: '/operator-admin/manage/',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.company_department',
        icon: IconBuildingSkyscraper,
        href: '/operator-admin/manage/companys-deparments',
      },
      {
        id: uniqueId(),
        title: 'Enrollment',
        icon: IconPackageExport,
        href: '/operator-admin/manage/enrollment',
        children: [
          {
            id: uniqueId(),
            title: 'navigation.employees',
            icon: IconUsers,
            href: '/operator-admin/manage/employees',
          },
          // {
          //   id: uniqueId(),
          //   title: 'navigation.staff',
          //   icon: IconSteeringWheel,
          //   href: '/operator-admin/manage/delivery/staff',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'VIP',
          //   icon: IconStars,
          //   href: '/operator-admin/manage/vip',
          // },
          // {
          //   id: uniqueId(),
          //   title: 'Vendor',
          //   icon: IconUsers,
          //   href: '/operator-admin/manage/vendor',
          // },
        ],
      },
      {
        id: uniqueId(),
        title: 'navigation.site_space',
        icon: IconSitemap,
        href: '/operator-admin/manage/site-space',
      },
      {
        id: uniqueId(),
        title: 'navigation.card',
        icon: IconCards,
        href: '/operator-admin/manage/card',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.timeaccess',
      //   icon: IconCalendarCheck,
      //   href: '/operator-admin/manage/time-access',
      // },
      {
        id: uniqueId(),
        title: 'navigation.visitor_type',
        icon: IconUsersGroup,
        href: '/operator-admin/manage/visitor-type',
      },
      {
        id: uniqueId(),
        title: 'navigation.document',
        icon: IconScript,
        href: '/operator-admin/manage/document',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.brand',
      //   icon: IconBrandMedium,
      //   href: '/operator-admin/manage/brand',
      // },
      {
        id: uniqueId(),
        title: 'navigation.integration',
        icon: IconWorldCog,
        href: '/operator-admin/manage/integration',
      },
      {
        id: uniqueId(),
        title: 'navigation.setting_smtp',
        icon: IconMailFilled,
        href: '/operator-admin/manage/setting-smtp',
      },
      {
        id: uniqueId(),
        title: 'navigation.access_control',
        icon: IconAccessible,
        href: '/operator-admin/manage/access-control',
      },
      {
        id: uniqueId(),
        title: 'navigation.custom_field',
        icon: IconSettings,
        href: '/operator-admin/manage/custom-field',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.zone',
      //   icon: IconMapPin,
      //   href: '/operator-admin/manage/zone',
      // },
      {
        id: uniqueId(),
        title: 'navigation.settings',
        icon: IconSettingsFilled,
        chipColor: 'secondary',
        href: '/operator-admin/settings',
      },
      {
        id: uniqueId(),
        title: 'navigation.notification',
        icon: IconBell,
        chipColor: 'secondary',
        href: '/operator-admin/notification',
      },
    ],
  },
  {
    id: uniqueId(),
    title: 'navigation.visitor',
    icon: IconUser,
    href: '/operator-admin/visitor',
    children: [
      {
        id: uniqueId(),
        title: 'List Visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/list-visitor',
      },
      {
        id: uniqueId(),
        title: 'Live Visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/live-visitor',
      },
      {
        id: uniqueId(),
        title: 'transction_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/transaction-visitor',
      },
      {
        id: uniqueId(),
        title: 'Share Link Invitation',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/share-link',
      },
      {
        id: uniqueId(),
        title: 'blacklist_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/operator-admin/visitor/blacklist-visitor',
      },
      {
        id: uniqueId(),
        title: 'navigation.scheduler',
        icon: IconCalendarClock,
        href: '/operator-admin/visitor/scheduler',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Approval Workflow',
      //   icon: IconCalendarClock,
      //   href: '/operator-admin/approval-workflow',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'User',
    icon: IconUsers,
    chipColor: 'secondary',
    href: '/operator-admin/user',
  },
  {
    id: uniqueId(),
    title: 'report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/operator-admin/report',
    children: [
      {
        id: uniqueId(),
        title: 'transaction_log',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/operator-admin/report/transaction-log',
      },
      // {
      //   id: uniqueId(),
      //   title: 'Approval Workflow',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/approval-workflow',
      // },
      // {
      //   id: uniqueId(),
      //   title: 'Operator Activity Log',
      //   icon: IconReport,
      //   chipColor: 'secondary',
      //   href: '/admin/report/operator-activity-log',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'print_badge',
    icon: IconPrinter,
    chipColor: 'secondary',
    href: '/operator-admin/print-badge',
  },
  // {
  //   id: uniqueId(),
  //   title: 'evacuate',
  //   icon: IconRun,
  //   href: '/operator-admin/evacuate',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Operator View',
  //   icon: IconEye,
  //   href: '/operator-admin/view',
  // },
];

export const EmployeeNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/employee/dashboard',
    children: [
      {
        id: uniqueId(),
        title: 'Dashboard',
        icon: IconHome,
        href: '/employee/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Insight',
        icon: IconEye,
        href: '/employee/insight',
      },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'Dashboard',
  //   icon: IconHome,
  //   href: '/employee/dashboard',
  // },
  {
    id: uniqueId(),
    title: 'navigation.invitation',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/employee/my-invitation',
  },
  {
    id: uniqueId(),
    title: 'navigation.shareLink',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/employee/share-link',
  },
  {
    id: uniqueId(),
    title: 'navigation.approval',
    icon: IconCheck,
    chipColor: 'secondary',
    href: '/employee/approval',
  },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.history',
  //   icon: IconHistory,
  //   chipColor: 'secondary',
  //   href: '/employee/history',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.notification',
  //   icon: IconBell,
  //   chipColor: 'secondary',
  //   href: '/employee/notification',
  // },
  {
    id: uniqueId(),
    title: 'Parking',
    icon: IconCar,
    chipColor: 'secondary',
    href: '/employee/parking',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Report',
  //   icon: IconReport,
  //   chipColor: 'secondary',
  //   href: '/employee/report',
  // },
];

export const EmployeeCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    navlabel: true,
    subheader: 'MENU',
  },
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/employee/dashboard',
    children: [
      {
        id: uniqueId(),
        title: 'Dashboard',
        icon: IconHome,
        href: '/employee/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Insight',
        icon: IconEye,
        href: '/employee/insight',
      },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'Dashboard',
  //   icon: IconHome,
  //   chip: 'Main View',
  //   chipColor: 'secondary',
  //   href: '/employee/dashboard',
  // },
  {
    id: uniqueId(),
    title: 'navigation.invitation',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/employee/my-invitation',
  },
  {
    id: uniqueId(),
    title: 'navigation.shareLink',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/employee/share-link',
  },
  {
    id: uniqueId(),
    title: 'navigation.approval',
    icon: IconCheck,
    chipColor: 'secondary',
    href: '/employee/approval',
  },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.history',
  //   icon: IconHistory,
  //   chipColor: 'secondary',
  //   href: '/employee/history',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.notification',
  //   icon: IconBell,
  //   chipColor: 'secondary',
  //   href: '/employee/notification',
  // },
  {
    id: uniqueId(),
    title: 'Parking',
    icon: IconCar,
    chipColor: 'secondary',
    href: '/employee/parking',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Report',
  //   icon: IconReport,
  //   chipColor: 'secondary',
  //   href: '/employee/report',
  // },
];

export const SecurityMonitorNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/security-monitor/dashboard',
    children: [
      {
        id: uniqueId(),
        title: 'Dashboard',
        icon: IconHome,
        href: '/security-monitor/dashboard',
      },
      {
        id: uniqueId(),
        title: 'Insight',
        icon: IconEye,
        href: '/security-monitor/insight',
      },
    ],
  },
  // {
  //   id: uniqueId(),
  //   title: 'Dashboard',
  //   icon: IconHome,
  //   href: '/security-monitor/dashboard',
  // },
  {
    id: uniqueId(),
    title: 'Monitoring',
    icon: IconEye,
    href: '/security-monitor/monitoring',
    children: [
      {
        id: uniqueId(),
        title: 'Monitoring',
        icon: IconEye,
        href: '/security-monitor/monitoring',
      },
      {
        id: uniqueId(),
        title: 'Event Logs',
        icon: IconEye,
        href: '/security-monitor/monitoring/event-logs',
      },
    ],
  },

  // {
  //   id: uniqueId(),
  //   title: 'Monitoring',
  //   icon: IconMail,
  //   chipColor: 'secondary',
  //   href: '/security-monitor/monitoring',
  // },
  {
    id: uniqueId(),
    title: 'Visitor',
    icon: IconUser,
    href: '/security-monitor/visitor',
    children: [
      {
        id: uniqueId(),
        title: 'navigation.list_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/security-monitor/list-visitor',
      },
      {
        id: uniqueId(),
        title: 'blacklist_visitor',
        icon: IconUserCircle,
        chipColor: 'secondary',
        href: '/security-monitor/blacklist-visitor',
      },
      // {
      //   id: uniqueId(),
      //   title: 'navigation.scheduler',
      //   icon: IconCalendarClock,
      //   href: '/admin/visitor/scheduler',
      // },
    ],
  },
  {
    id: uniqueId(),
    title: 'report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/security-monitor/report',
    children: [
      {
        id: uniqueId(),
        title: 'invitation',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/security-monitor/report/transaction-log',
      },
      {
        id: uniqueId(),
        title: 'investigate',
        icon: IconReport,
        chipColor: 'secondary',
        href: '/security-monitor/report/investigate',
      },
    ],
  },
];

export const StaffNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/delivery-staff/dashboard',
  },
  {
    id: uniqueId(),
    title: 'navigation.invitation',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/delivery-staff/schedule-invitation',
  },
];

export const StaffCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    navlabel: true,
    subheader: 'MENU',
  },
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    chip: 'Main View',
    chipColor: 'secondary',
    href: '/delivery-staff/dashboard',
  },
  {
    id: uniqueId(),
    title: 'navigation.invitation',
    icon: IconMail,
    chipColor: 'secondary',
    href: '/delivery-staff/schedule-invitation',
  },
];

export const ManagerNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/manager/dashboard',
  },
  {
    id: uniqueId(),
    title: 'navigation.approval',
    icon: IconCheck,
    chipColor: 'secondary',
    href: '/manager/approval',
  },

  // {
  //   id: uniqueId(),
  //   title: 'navigation.notification',
  //   icon: IconBell,
  //   chipColor: 'secondary',
  //   href: '/manager/notification',
  // },

  {
    id: uniqueId(),
    title: 'Report',
    icon: IconReport,
    chipColor: 'secondary',
    href: '/manager/report',
  },
];

export const ManagerCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    navlabel: true,
    subheader: 'MENU',
  },
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/manager/dashboard',
  },
  {
    id: uniqueId(),
    title: 'navigation.approval',
    icon: IconCheck,
    chipColor: 'secondary',
    href: '/manager/approval',
  },

  // {
  //   id: uniqueId(),
  //   title: 'navigation.notification',
  //   icon: IconBell,
  //   chipColor: 'secondary',
  //   href: '/manager/notification',
  // },
  {
    id: uniqueId(),
    title: 'Report',
    icon: IconFile,
    chipColor: 'secondary',
    href: '/manager/report',
  },
];

export const OperatorNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/operator/dashboard',
  },
  {
    id: uniqueId(),
    title: 'Operator View',
    icon: IconEye,
    href: '/operator/view',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Security',
  //   icon: IconEye,
  //   href: '/operator/security',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'View',
  //   icon: IconEye,
  //   href: '/operator/vms-view',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Monitoring',
  //   icon: IconDeviceCctv,
  //   href: '/operator/monitoring',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.transaction_log',
  //   icon: IconReport,
  //   href: '/operator/transaction-log',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.visitor',
  //   icon: IconUser,
  //   href: '/operator/visitor',
  // },

  // {
  //   id: uniqueId(),
  //   title: 'navigation.notification',
  //   icon: IconBell,
  //   chipColor: 'secondary',
  //   href: '/operator/notification',
  // },

  // {
  //   id: uniqueId(),
  //   title: 'Approval Workflow',
  //   icon: IconReport,
  //   href: '/operator/approval-workflow',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Operator Activity Log',
  //   icon: IconReport,
  //   href: '/operator/operator-activity-log',
  // },
];

export const OperatorCustomSidebarItemsData: ItemDataCustomSidebarItems[] = [
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconHome,
    href: '/operator/dashboard',
  },
  {
    id: uniqueId(),
    title: 'Operator View',
    icon: IconEye,
    href: '/operator/view',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Security',
  //   icon: IconEye,
  //   href: '/operator/security',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'View',
  //   icon: IconEye,
  //   href: '/operator/view-vms',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Monitoring',
  //   icon: IconDeviceCctv,
  //   href: '/operator/monitoring',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'navigation.transaction_log',
  //   icon: IconReport,
  //   href: '/operator/transaction-log',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Approval Workflow',
  //   icon: IconReport,
  //   href: '/operator/approval-workflow',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Operator Activity Log',
  //   icon: IconReport,
  //   href: '/operator/operator-activity-log',
  // },
];

export const MonitoringOperatorNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Monitoring',
    icon: IconHome,
    href: '/monitoring',
  },
];

export const MonitoringOperatorSidebarNavListingData: ItemDataCustomNavListing[] = [
  {
    id: uniqueId(),
    title: 'Monitoring',
    icon: IconHome,
    href: '/monitoring',
  },
];
