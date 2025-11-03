import { Button, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { useState } from "react";
import UpdateBalance from "../update-balance/UpdateBalance";
import { useNavigate } from "react-router-dom";

function Ledger({
  t,
  setValue,
  item,
  index,
  setLoading,
  control,
  errors,
  getOpeningBalanceDetails,
  allLedgers,
}) {
  const navigate = useNavigate();
  const [modal, setModal] = useState({ show: false, data: null });

  function handleModalOpen() {
    if (item?.ledger_type == "Assets") {
      navigate("/apps/my-assets/list");
    } else if (item?.ledger_type == "Liabilities") {
      navigate("/apps/liability-management/list");
    } else if (item?.ledger_type == "Capital") {
      navigate("/apps/capital-management/list");
    } else {
      setModal({ show: true, data: item });
    }
  }

  const handleClickOnField = (ledger_type) => {
    switch (ledger_type) {
      case "Assets":
        navigate("/apps/my-assets/list");
        break;
      case "Liabilities":
        navigate("/apps/liability-management/list");
        break;
      case "Capital":
        navigate("/apps/capital-management/list");
        break;
    }
  };

  return (
    <div key={index}>
      <div className="flex items-center gap-5 px-5">
        <Typography className="font-semibold text-lg">
          {item?.ledger_type}
        </Typography>
      </div>

      <div className="flex items-center gap-5">
        <div className="grid gap-10 lg:grid-cols-2 mt-6 w-full">
          <Controller
            name={`opening_balance[${index}].balance`}
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                onChange={(e) => {
                  field.onChange(e);
                  setValue(`opening_balance[${index}].isEdited`, true);
                }}
                className="mx-4 mt-8 mb-16"
                label={t("BALANCE")}
                type="number"
                variant="outlined"
                onKeyDown={(e) => {
                  if (["e", "E", "+"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                InputProps={{ readOnly: !item?.isEditable }}
                onClick={() => handleClickOnField(item?.ledger_type)}
                error={Boolean(errors?.openeing_balance?.[index]?.balance)}
                helperText={errors?.openeing_balance?.[index]?.balance?.message}
              />
            )}
          />
          <Controller
            name={`opening_balance[${index}].migration_date`}
            control={control}
            defaultValue=""
            render={({ field }) => (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={["DatePicker", "DatePicker"]}>
                  <DatePicker
                    className="w-full"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      setValue(`opening_balance[${index}].isEdited`, true);
                    }}
                    format="DD-MM-YYYY"
                    label={t("MIGRATIONDATE")}
                    disableFuture
                    readOnly={item?.migration_date}
                    slotProps={{
                      textField: {
                        helperText:
                          errors?.openeing_balance?.[index]?.migration_date
                            ?.message || "",
                        error:
                          errors?.openeing_balance?.[index]?.migration_date
                            ?.message || "",
                      },
                    }}
                  />
                </DemoContainer>
              </LocalizationProvider>
            )}
          />
        </div>

        <div className="min-w-[100px]">
          <Button
            className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
            onClick={handleModalOpen}
            variant="contained"
            color="secondary"
            size="small"
          >
            {t("EDIT")}
          </Button>
        </div>
      </div>

      {modal.show && (
        <UpdateBalance
          t={t}
          item={item}
          modal={modal}
          setLoading={setLoading}
          setModal={setModal}
          allLedgers={allLedgers}
          getOpeningBalanceDetails={getOpeningBalanceDetails}
        />
      )}
    </div>
  );
}

export default Ledger;
