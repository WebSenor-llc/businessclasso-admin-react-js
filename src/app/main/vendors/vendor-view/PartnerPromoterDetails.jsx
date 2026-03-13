import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

const PartnerPromoterDetails = () => {
  const navigate = useNavigate();
  const { vendor_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [promoterData, setPromoterData] = useState(null);

  const getPartnerPromoter = async () => {
    try {
      setLoading(true);
      const response = await apiService.getPartnerPromoterDetails(vendor_id);
      if (response?.data) {
        setPromoterData(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPartnerPromoter();
  }, []);

  const promoter = promoterData?.promoter;

  if (!promoter) return null;

  return (
    <div className="mt-16">
      <Card
        sx={{
          borderRadius: "16px",
          boxShadow: "0 4px 20px 0 rgba(0,0,0,0.05)",
        }}
      >
        <CardHeader
          title="Partner Promoter Details"
          className="bg-primary-color font-medium"
        />
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          {loading ? (
            <Grid container spacing={4}>
              <Grid
                item
                xs={12}
                md={4}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Skeleton variant="circular" width={120} height={120} />
                <Skeleton variant="text" width="60%" sx={{ mt: 2 }} />
                <Skeleton variant="text" width="40%" />
              </Grid>
              <Grid item xs={12} md={8}>
                <Stack spacing={2}>
                  <Skeleton variant="rectangular" height={60} />
                  <Skeleton variant="rectangular" height={60} />
                </Stack>
              </Grid>
            </Grid>
          ) : promoterData ? (
            <Grid container spacing={4}>
              <Grid
                item
                xs={12}
                md={4}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  borderRight: { md: "1px solid #f0f0f0" },
                  textAlign: "center",
                }}
              >
                <Avatar
                  src={promoter?.profile_src}
                  alt={promoter?.name}
                  sx={{
                    width: 140,
                    height: 140,
                    mb: 2,
                    boxShadow: "0 8px 16px 0 rgba(0,0,0,0.1)",
                    bgcolor: "primary.main",
                    fontSize: "3.5rem",
                  }}
                >
                  {promoter?.name?.charAt(0)}
                </Avatar>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {promoter?.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  Partner ID: {promoter?.promo_code}
                </Typography>
                <Chip
                  label="Verified Promoter"
                  color="success"
                  size="small"
                  sx={{ fontWeight: 600, px: 1 }}
                />
                <Button
                  variant="outlined"
                  sx={{
                    mt: 2,
                    borderRadius: "20px",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                  onClick={() =>
                    navigate(`/apps/promoters/overview/${promoter?.id}`)
                  }
                >
                  View More Details
                </Button>
              </Grid>

              <Grid item xs={12} md={8}>
                <Stack spacing={4}>
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: "text.secondary",
                        fontWeight: 700,
                        letterSpacing: 1.2,
                      }}
                    >
                      Contact Details
                    </Typography>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item xs={12} sm={6}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              bgcolor: "primary.light",
                              p: 1,
                              borderRadius: "10px",
                              display: "flex",
                              color: "primary.main",
                            }}
                          >
                            <EmailIcon fontSize="small" />
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              display="block"
                            >
                              Email Address
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{ fontWeight: 500 }}
                            >
                              {promoter?.email || "N/A"}
                            </Typography>
                          </Box>
                        </Stack>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              bgcolor: "info.light",
                              p: 1,
                              borderRadius: "10px",
                              display: "flex",
                              color: "info.main",
                            }}
                          >
                            <PhoneIcon fontSize="small" />
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              display="block"
                            >
                              Mobile Number
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{ fontWeight: 500 }}
                            >
                              {promoter?.mobile || "N/A"}
                            </Typography>
                          </Box>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>

                  <Divider sx={{ borderStyle: "dashed" }} />

                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: "text.secondary",
                        fontWeight: 700,
                        letterSpacing: 1.2,
                      }}
                    >
                      Engagement & Benefits
                    </Typography>
                    <Grid container spacing={3} sx={{ mt: 1 }}>
                      <Grid item xs={12} sm={6}>
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: "12px",
                            bgcolor: "#f8f9fa",
                            border: "1px solid #edf2f7",
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                          >
                            <LocalOfferIcon color="primary" />
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Active Promo Code
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 800, color: "primary.main" }}
                              >
                                {promoter?.promo_code || "NONE"}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: "12px",
                            bgcolor: "#f0fff4",
                            border: "1px solid #c6f6d5",
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                          >
                            <AccountBalanceWalletIcon
                              sx={{ color: "#38a169" }}
                            />
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                              >
                                Career Commission
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 800, color: "#2f855a" }}
                              >
                                ₹{promoterData?.commission_from_user || 0}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          ) : (
            <Box sx={{ py: 6, textAlign: "center" }}>
              <Typography variant="h6" color="text.secondary">
                No promoter details found for this vendor.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PartnerPromoterDetails;
