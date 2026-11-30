import { useQuery } from '@tanstack/react-query';
import { getInvitationVisitorTypeVehicles } from 'src/customs/api/Admin/InvitationData';
import { getParkingEmployee } from 'src/customs/api/Employee/Dashboard';


export const useInvitationVisitorTypeVehicles = () => {
  return useQuery({
    queryKey: ['invitation-visitor-type-vehicles'],
    queryFn: async () => {
      const response = await getParkingEmployee();
      return response?.collection ?? [];
    },
  });
};
