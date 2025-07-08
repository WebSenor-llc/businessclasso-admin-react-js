import { useTranslation } from "react-i18next";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Typography,
} from "@mui/material";

const DigitalScreenBannerCommission = ({
  form,
  setForm,
  loading,
  onSubmit,
  actionType,
  setActionType,
}) => {
  const { t } = useTranslation("manage-commission");

  const handleKeyPress = (event) => {
    if (event.key === "-" || event.key === "e" || event.key === "E") {
      event.preventDefault();
    }
  };

  const handleChange = (action_type, value, name) => {
    const updatedForm = form?.map((item) => {
      if (item?.action_type === action_type) {
        const updatedItem = {
          ...item,
          [name]: value,
        };

        if (
          Number(value) <= 100 &&
          (name === "admin_fee" || name === "customer_fee")
        ) {
          const complementaryField =
            name === "admin_fee" ? "customer_fee" : "admin_fee";
          updatedItem[complementaryField] = Number(100 - value || 0);
        }

        return updatedItem;
      }
      return item;
    });

    setForm(updatedForm);
  };

  return (
    <div>
      <div
        onClick={() => {
          setActionType({
            ...actionType,
            digital_banner: !actionType.digital_banner,
          });
        }}
        className="bg-[#838383] text-white p-14 py-20 text-15 rounded cursor-pointer"
      >
        <AdsClickIcon className="mx-4" />
        {t("digitalScreenBanner")}
      </div>

      <div className="grid md:grid-cols-2 gap-28 grid-cols-1  bg-grey-200 -mt-10 px-14">
        {actionType.digital_banner &&
          form?.map((item, index) => {
            return (
              <Card key={index} className="my-14 ">
                <CardHeader
                  color="primary"
                  title={item?.label}
                  sx={{ fontSize: "18px" }}
                  className="bg-primary-color  text-white text-md"
                ></CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 grid-cols-1">
                    <TextField
                      type="number"
                      variant="outlined"
                      InputLabelProps={{
                        shrink: true,
                      }}
                      InputProps={{
                        inputProps: {
                          min: 0,
                          inputMode: "numeric",
                        },
                        onKeyPress: handleKeyPress,
                      }}
                      onChange={(ev) => {
                        handleChange(
                          item?.action_type,
                          ev.target.value,
                          "amount"
                        );
                      }}
                      value={item?.amount}
                      className="mx-4 mt-8 mb-16"
                      label={t("RATEFORPARTNERS")}
                    />

                    <div className="mx-4 mt-8 mb-16">
                      <TextField
                        type="number"
                        variant="outlined"
                        className="w-full"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        InputProps={{
                          inputProps: {
                            min: 0,
                            inputMode: "numeric",
                          },
                          onKeyPress: handleKeyPress,
                        }}
                        onChange={(ev) =>
                          handleChange(
                            item?.action_type,
                            ev.target.value,
                            "admin_fee"
                          )
                        }
                        value={item?.admin_fee}
                        label={t("ADMINCOMMISSION")}
                      />
                      <Typography className="text-sm mt-2">
                        {(
                          (Number(item?.amount) * Number(item?.admin_fee)) /
                          100
                        )?.toFixed(2)}
                        &nbsp;
                        {t("RS")}
                        ({Number(item?.admin_fee).toFixed(2)} % of {item?.amount}{" "}
                        {t("RS")})
                      </Typography>
                    </div>

                    <div className="mx-4 mt-8 mb-16">
                      <TextField
                        disabled
                        type="number"
                        className="w-full"
                        variant="outlined"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        InputProps={{
                          inputProps: {
                            min: 0,
                            inputMode: "numeric",
                          },
                          onKeyPress: handleKeyPress,
                        }}
                        onChange={(ev) =>
                          handleChange(
                            item?.action_type,
                            ev.target.value,
                            "customer_fee"
                          )
                        }
                        value={item?.customer_fee}
                        label={t("DIGITALPARTNERCOMMISSION")}
                      />
                      <Typography className="text-sm mt-2">
                        {(
                          (Number(item?.amount) * Number(item?.customer_fee)) /
                          100
                        ).toFixed(2)}
                        &nbsp;
                        ({Number(item?.customer_fee)?.toFixed(2)}% of{" "}
                        {item?.amount} {t("RS")})
                      </Typography>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    color="secondary"
                    variant="contained"
                    disabled={loading}
                    onClick={() =>
                      onSubmit(item, item?.action_type, item?.type)
                    }
                    className="text-white w-fit flex items-center float-right mb-10"
                  >
                    {loading ? "Please wait" : "Submit"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
      </div>
    </div>
  );
};

export default DigitalScreenBannerCommission;
