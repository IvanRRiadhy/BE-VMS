import React, { useCallback, useEffect, useState } from 'react';
import PageContainer from 'src/customs/components/container/PageContainer';
import {
  AdminCustomSidebarItemsData,
  AdminNavListingData,
} from 'src/customs/components/header/navigation/AdminMenu';
import Container from 'src/components/container/PageContainer';
import { Box, Grid2 as Grid } from '@mui/material';
import { DynamicTable } from 'src/customs/components/table/DynamicTable';
import {
  useDetailShareLink,
  useShareLinkPagination,
} from 'src/hooks/Visitor/useShareLinkPagination';
import { getShareLinkById } from 'src/customs/api/Admin/ShareLink';
import CreateLinkDialog from '../Trx/components/Dialog/CreateLinkDialog';
import { useShareLinkMutation } from 'src/hooks/Visitor/useShareLinkMutation';
import { showSwal } from 'src/customs/components/alerts/alerts';
import { useTranslation } from 'react-i18next';
import { useTableQueryParams } from 'src/hooks/useTableQueryParams';
import SendEmailDialog from '../Trx/components/Dialog/SendEmailDialog';
import DetailLinkDialog from '../Trx/components/Dialog/DetailLinkDialog';
import InvitationShareDialog from '../Trx/components/Dialog/InvitationShareDialog';
import TopCard from 'src/customs/components/cards/TopCard';
import { IconLink, IconUsers } from '@tabler/icons-react';
import iconAdd from 'src/assets/images/svgs/add-circle.svg';

const Content = () => {
  const { page, search, setPage, setSearch } = useTableQueryParams();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedShareLink, setSelectedShareLink] = useState(null);
  const [selectedShareLinkId, setSelectedShareLinkId] = useState<string | null>(null);
  const [generatedLink, setGeneratedLink] = useState('');
  const [expiredAt, setExpiredAt] = useState<string | null>(null);
  const [openInviteViaLinkEmail, setOpenInviteViaLinkEmail] = useState(false);
  const [openCreateLink, setOpenCreateLink] = useState(false);
  const [openDetailLink, setOpenDetailLink] = useState(false);
  const { createMutation, deleteMutation, sendEmailMutation } = useShareLinkMutation();
  const [pendingPayload, setPendingPayload] = useState<any>(null);
  const isGenerating =
    createMutation.isPending || sendEmailMutation.isPending || deleteMutation.isPending;
  const [openSendEmail, setOpenSendEmail] = useState(false);
  const { t } = useTranslation();
  const { data, isLoading } = useShareLinkPagination({
    page,
    rowsPerPage,
    search: searchKeyword,
    sortDir,
  });

  const shareLinkList = data?.collection ?? [];
  const totalFilterRecords = data?.RecordsFiltered ?? 0;

  const handleSearch = useCallback(
    (keyword: string) => {
      setPage(0);
      setSearch(keyword);
    },
    [setPage, setSearch],
  );

  const cards = [
    {
      title: 'Total ' + t("linkInvitation"),
      icon: IconLink,
      subTitle: `${totalFilterRecords}`,
      color: 'none',
    },
    {
      title: t('createShareLink'),
      icon: IconLink,
      subTitle: iconAdd,
      subTitleSetting: 'image',
      color: 'none',
    },
  ];

  const handleOpenInviteDialog = async (row: any) => {
    const res = await getShareLinkById(row.id);
    setSelectedShareLink(res.collection);
    setSelectedShareLinkId(row.id);
    setGeneratedLink(row.shorten_url || row.url);
    setExpiredAt(row.expired_at);
    setOpenInviteViaLinkEmail(true);
  };

  const handleAddShareLink = () => {
    setOpenCreateLink(true);
  };

  const handleCreateLink = async (payload: any) => {
    try {
      await createMutation.mutateAsync(payload);
      setOpenCreateLink(false);
      // showSwal('success', 'Successfully created share link');
      showSwal('success', t('createSuccess', { name: 'share link' }));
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

  const handleSendEmail = async (emails: string[]) => {
    try {
      const finalPayload = {
        ...pendingPayload,
        emails: emails,
      };
      // await createShareLink(finalPayload);
      await createMutation.mutateAsync(finalPayload);
      setOpenSendEmail(false);
      setOpenCreateLink(false);
      showSwal('success', t('successSendShareLink'));
    } catch (err: any) {
      showSwal('error', err?.response.data.message || 'Failed to send share link');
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

  const handleDetailLink = (row: any) => {
    setSelectedDetailShareLinkId(row.id);
    setOpenDetailLink(true);
  };

  const handleDeleteLink = async (id: string) => {
    try {
      // const confirm = await Swal.fire({
      //   title: 'Do you want to delete this link?',
      //   icon: 'question',
      //   showCancelButton: true,
      //   confirmButtonText: 'Yes',
      //   cancelButtonText: 'Cancel',
      //   reverseButtons: true,
      //   confirmButtonColor: '#4caf50',
      //   customClass: {
      //     title: 'swal2-title-custom',
      //     htmlContainer: 'swal2-text-custom',
      //   },
      // });

      const confirm = await showSwal('confirm', t('confirmDelete', { name: 'Share Link' }));

      if (!confirm.isConfirmed) return;

      await deleteMutation.mutateAsync(id);
      showSwal('success', t('deleteSuccess', { name: 'share link' }));
    } catch (error: any) {
      showSwal('error', error?.response?.data?.message ?? 'Failed to delete link.');
    }
  };

  const getExpireText = () => {
    if (!expiredAt) return '';

    const cleanDate = expiredAt.replace(/\.\d+/, '') + 'Z';
    const expireDate = new Date(cleanDate);

    if (isNaN(expireDate.getTime())) return '';

    const now = new Date();
    const diffMs = expireDate.getTime() - now.getTime();

    if (diffMs <= 0) return 'Expired';

    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ${hours} hour${hours !== 1 ? 's' : ''} left`;
    }

    return `${hours} hour${hours !== 1 ? 's' : ''} left`;
  };

  const handleSendInvitation = async (emails: string[]) => {
    const validEmails = emails.filter((email: any) => email?.trim() !== '');

    if (!validEmails.length || !selectedShareLinkId) {
      showSwal('error', t('pleaseSendAtleastOneEmail'));
      return;
    }

    try {
      await sendEmailMutation.mutateAsync({
        id: selectedShareLinkId,
        payload: {
          emails: validEmails,
        },
      });
      showSwal('success', t('successSendInvitation'));
      // setRefreshKey((prev) => prev + 1);
    } catch (error: any) {
      showSwal('error', error?.response.data.msg || 'Failed to send invitation');
    }
  };

  const [selectedDetailShareLinkId, setSelectedDetailShareLinkId] = useState<string | null>(null);

  const { data: detailVisitorList = [], isLoading: isLoadingDetail } = useDetailShareLink(
    selectedDetailShareLinkId as any,
    openDetailLink,
  );

  return (
    <PageContainer
      itemDataCustomNavListing={AdminNavListingData}
      itemDataCustomSidebarItems={AdminCustomSidebarItemsData}
    >
      <Container title={t("navigation.shareLink")} description="Manage Share Link">
        <Box>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 12 }}>
              <TopCard
                items={cards}
                size={{ xs: 12, lg: 4 }}
                onImageClick={(_, index) => {
                  if (index === 1) {
                    handleAddShareLink();
                  }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 12 }}>
              <DynamicTable
                data={shareLinkList}
                loading={isLoading}
                isHaveHeaderTitle={false}
                isHaveSearch={true}
                onSearch={handleSearch}
                isHaveChecked={true}
                isNoActionTableHead={true}
                currentPage={page}
                // titleHeader="Share Link"
                searchPlaceholder="Search Share Link"
                isCopyLink={true}
                isHavePagination={true}
                defaultRowsPerPage={rowsPerPage}
                totalCount={totalFilterRecords}
                rowsPerPageOptions={[10, 50, 100]}
                onPaginationChange={(newPage: any, newRowsPerPage: any) => {
                  setPage(newPage);
                  setRowsPerPage(newRowsPerPage);
                }}
                onCopyLink={(row: any) => handleOpenInviteDialog(row)}
                onDetailLink={(row: any) => handleDetailLink(row)}
                onDelete={(row: any) => handleDeleteLink(row.id)}
                isHaveAddData={true}
                onAddData={handleAddShareLink}
                isHaveAddEmpty={true}
                addDataText={t('add') + ' Share Link'}
                onAddEmpty={() => {
                  setOpenCreateLink(true);
                }}
              />
            </Grid>
          </Grid>
        </Box>
        <CreateLinkDialog
          open={openCreateLink}
          onClose={() => setOpenCreateLink(false)}
          onCreateLink={handleCreateLink}
          onSendEmail={(payload) => {
            setPendingPayload(payload);
            setOpenSendEmail(true);
          }}
          loading={isGenerating}
        />
        <SendEmailDialog
          open={openSendEmail}
          onClose={() => setOpenSendEmail(false)}
          onSend={handleSendEmail}
          loading={isGenerating}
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
        <InvitationShareDialog
          open={openInviteViaLinkEmail}
          onClose={() => setOpenInviteViaLinkEmail(false)}
          generatedLink={generatedLink}
          getExpireText={getExpireText}
          expiredAt={expiredAt}
          handleCopyLink={handleCopyLink}
          handleSendInvitation={handleSendInvitation}
          shareLinkData={selectedShareLink}
          loading={isGenerating}
        />
      </Container>
    </PageContainer>
  );
};

export default Content;
