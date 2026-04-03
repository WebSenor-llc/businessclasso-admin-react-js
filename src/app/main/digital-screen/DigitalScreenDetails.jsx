import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Box,
  Paper,
} from "@mui/material";

const DigitalScreenDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [screen, setScreen] = useState(null);
  const [loading, setloading] = useState(false);

  const getDetails = async () => {
    try {
      setloading(true);
      const response = await apiService.getDigitalScreenDetails(id);
      if (response?.data) {
        setScreen(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  const formatKey = (key) => {
    return key
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const renderContent = () => {
    if (loading) {
      return <FuseLoading />;
    }

    if (!screen) {
      return (
        <div className="flex items-center justify-center h-full w-full">
          <Typography color="textSecondary" variant="h6">
            No Details Found
          </Typography>
        </div>
      );
    }

    return (
      <div className="p-24 sm:p-32 w-full max-w-7xl mx-auto overflow-y-auto">
        <Grid container spacing={3}>
          {/* Media Section */}
          <Grid item xs={12} md={6}>
            <Card className="h-full shadow rounded-16">
              <CardContent>
                <Typography variant="h6" className="mb-16 font-semibold">
                  Media
                </Typography>
                <div className="flex flex-col gap-16">
                  {screen.image_url && (
                    <Box>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        className="mb-8"
                      >
                        Screen Image
                      </Typography>
                      <img
                        src={screen.image_url}
                        alt="Digital Screen"
                        className="w-full h-[300px] object-contain rounded-8 shadow-sm border border-gray-200 bg-gray-50"
                      />
                    </Box>
                  )}
                  {screen.video_url && (
                    <Box>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        className="mb-8"
                      >
                        Screen Video
                      </Typography>
                      <video
                        controls
                        src={screen.video_url}
                        className="w-full h-[300px] object-contain rounded-8 shadow-sm border border-gray-200 bg-gray-50"
                      />
                    </Box>
                  )}
                  {!screen.image_url && !screen.video_url && (
                    <Typography variant="body2" color="textSecondary">
                      No media available.
                    </Typography>
                  )}
                </div>
              </CardContent>
            </Card>
          </Grid>

          {/* Details Section */}
          <Grid item xs={12} md={6}>
            <Grid container spacing={3}>
              {/* Basic Info */}
              <Grid item xs={12}>
                <Card className="shadow rounded-16">
                  <CardContent>
                    <Typography variant="h6" className="mb-16 font-semibold">
                      Basic Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Status
                        </Typography>
                        <Chip
                          label={screen.status || "N/A"}
                          color={
                            screen.status === "Active"
                              ? "success"
                              : screen.status === "Pending"
                              ? "warning"
                              : "default"
                          }
                          size="small"
                          className="mt-4 font-medium"
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Free Ads Limit
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4"
                        >
                          {screen.free_ads_limit ?? "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Category
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4 border-l-4 border-blue-500 pl-8 bg-blue-50 py-4 rounded-r"
                        >
                          {screen.category?.name || "N/A"}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>

              {/* Digital Partner */}
              <Grid item xs={12}>
                <Card className="shadow rounded-16">
                  <CardContent>
                    <Typography variant="h6" className="mb-16 font-semibold">
                      Digital Partner
                    </Typography>
                    {screen.digital_partner ? (
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="textSecondary">
                            Name
                          </Typography>
                          <Typography
                            variant="body1"
                            className="font-medium mt-4"
                          >
                            {screen.digital_partner.name}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="textSecondary">
                            Mobile
                          </Typography>
                          <Typography
                            variant="body1"
                            className="font-medium mt-4"
                          >
                            {screen.digital_partner.mobile}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="textSecondary">
                            Username
                          </Typography>
                          <Typography
                            variant="body1"
                            className="font-medium mt-4"
                          >
                            {screen.digital_partner.username}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="textSecondary">
                            Status
                          </Typography>
                          <Chip
                            label={screen.digital_partner.status || "N/A"}
                            color={
                              screen.digital_partner.status === "Active"
                                ? "success"
                                : "default"
                            }
                            size="small"
                            className="mt-4 font-medium"
                          />
                        </Grid>
                      </Grid>
                    ) : (
                      <Typography variant="body2" color="textSecondary">
                        No Partner Info
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>

              {/* Price Distribution */}
              <Grid item xs={12}>
                <Card className="shadow rounded-16">
                  <CardContent>
                    <Typography variant="h6" className="mb-16 font-semibold">
                      Price Distribution
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Price Per Day
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4"
                        >
                          {screen.price_per_day ?? "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Max Ad Duration (Sec)
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4"
                        >
                          {screen.max_ad_duration ?? "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Max Number of Ads
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4"
                        >
                          {screen.max_number_of_ads ?? "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Repetition
                        </Typography>
                        <Typography
                          variant="body1"
                          className="font-medium mt-4"
                        >
                          {screen.repetition ?? "N/A"}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>

          {/* Form Submissions (Dynamic Data) */}
          {screen.form_submissions?.data &&
            Object.keys(screen.form_submissions.data).length > 0 && (
              <Grid item xs={12}>
                <Card className="shadow rounded-16">
                  <CardContent>
                    <Typography variant="h6" className="mb-16 font-semibold">
                      Additional Information
                    </Typography>
                    <Grid container spacing={3}>
                      {Object.entries(screen.form_submissions.data).map(
                        ([key, value]) => (
                          <Grid item xs={12} sm={6} md={4} key={key}>
                            <Paper className="p-16 border border-gray-200 shadow-sm rounded-8 bg-gray-50 h-full">
                              <Typography
                                variant="subtitle2"
                                color="textSecondary"
                                className="mb-4"
                              >
                                {formatKey(key)}
                              </Typography>
                              <Typography
                                variant="body1"
                                className="font-medium break-words"
                              >
                                {Array.isArray(value)
                                  ? value.join(", ")
                                  : value?.toString() || "N/A"}
                              </Typography>
                            </Paper>
                          </Grid>
                        ),
                      )}
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            )}

          {/* Address */}
          {screen.address && (
            <Grid item xs={12}>
              <Card className="shadow rounded-16">
                <CardContent>
                  <Typography variant="h6" className="mb-16 font-semibold">
                    Location & Address
                  </Typography>
                  <Grid container spacing={3}>
                    {[
                      "shop_no",
                      "street_name",
                      "street_no",
                      "ward_no",
                      "sector",
                      "area",
                      "tehsil",
                      "pincode",
                      "city",
                      "state",
                      "country",
                    ].map(
                      (field) =>
                        screen.address[field] && (
                          <Grid item xs={6} sm={4} md={3} key={field}>
                            <Typography
                              variant="subtitle2"
                              color="textSecondary"
                            >
                              {formatKey(field)}
                            </Typography>
                            <Typography
                              variant="body1"
                              className="font-medium mt-4"
                            >
                              {screen.address[field]}
                            </Typography>
                          </Grid>
                        ),
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </div>
    );
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex flex-col min-h-full",
        contentCard: "overflow-hidden flex flex-col",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          navigateBack={() => navigate(-1)}
          title={"Digital Screen Details"}
        />
      }
      content={renderContent()}
    />
  );
};

export default DigitalScreenDetails;
