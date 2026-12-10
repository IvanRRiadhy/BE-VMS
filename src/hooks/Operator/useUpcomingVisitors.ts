import { useQuery } from '@tanstack/react-query';
import { getUpComingVisitors } from 'src/customs/api/operator';
import { formatDateTime } from 'src/utils/formatDatePeriodEnd';

export const useUpcomingVisitors = ({
  today,
  page,
  rowsPerPage,
  sortDir,
  search,
  visitorType,
  allVisitorType,
  showCheckout,
  showBlock,
  showExpired,
  showHost,
  startDate,
  endDate,
  tz,
}: {
  today?: boolean;
  page?: number;
  rowsPerPage?: number;
  sortDir: string;
  search?: string;
  visitorType?: string;
  allVisitorType?: boolean;
  showCheckout?: boolean;
  showBlock?: boolean;
  showExpired?: boolean;
  showHost?: boolean;
  startDate?: string;
  endDate?: string;
  tz?: string;
}) => {
  return useQuery({
    queryKey: [
      'upcoming-visitors',
      page,
      rowsPerPage,
      sortDir,
      search,
      visitorType,
      allVisitorType,
      showCheckout,
      showBlock,
      showExpired,
      showHost,
      startDate,
      endDate,
      tz,
    ],
    queryFn: async () => {
      const res = await getUpComingVisitors({
        today: today ?? true,
        visitor_type: visitorType,
        all_visitor_type: allVisitorType ? 'true' : undefined,
        ...(page !== undefined && rowsPerPage !== undefined
          ? {
              start: page * rowsPerPage,
              length: rowsPerPage,
            }
          : {}),
        sortDir,
        search,
        showCheckout,
        showBlock,
        showExpired,
        showHost,
        startDate,
        endDate,
        tz,
      });

      const filteredCollection = res.collection.filter((items: any) => items.is_host !== true);

      return {
        recordsTotal: res.RecordsTotal,
        recordsFiltered: res.RecordsFiltered,
        collection: filteredCollection.map((items: any) => ({
          id: items.id,
          name: items.visitor_name,
          invitation_code: items.invitation_code,
          host: items.host_name,
          visitor_type: items.visitor_type_name,
          organization: items.visitor_organization_name,
          site_place_name: items.site_place_name,
          agenda: items.agenda,
          visitor_period_start: formatDateTime(items.visitor_period_start),
          visitor_period_end:
            items.visitor_period_end === '9999-01-01T00:00:00'
              ? '-'
              : formatDateTime(items.visitor_period_end, items.extend_visitor_period),
          visitor_status: items.visitor_status,
          vehicle_type: items.vehicle_type,
          vehicle_plate_number: items.vehicle_plate_number,
          selfie_image: items.selfie_image,
        })),
      };
    },
    placeholderData: (previousData) => previousData,
  });
};
