import { useEffect, useState } from "react";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import {
  TextField,
  FormControl,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import apiService from "src/app/services/apiService/apiService";
import dayjs from "dayjs";

function UpdateBalance({
  modal,
  item,
  setModal,
  getOpeningBalanceDetails,
  allLedgers,
}) {
  const [loading, setLoading] = useState(false);
  const [selectedLedger, setSelectedLedger] = useState(null);
  const [form, setForm] = useState({
    newBalance: "",
    editType: "incr",
    affectedLedgerType: "",
    balanceAfterUpdate: 0,
    affectedBalanceAfterUpdate: 0,
  });

  const handleChangeAmount = (value) => {
    if (value == "") {
      const updatedForm = { ...form, newBalance: value };
      updatedForm.balanceAfterUpdate = 0;
      updatedForm.affectedBalanceAfterUpdate = 0;
      setForm(updatedForm);
    } else {
      const updatedForm = { ...form, newBalance: value };

      updatedForm.balanceAfterUpdate =
        form?.editType === "incr"
          ? Number(item?.balance) + Number(value)
          : Number(item?.balance) - Number(value);

      updatedForm.affectedBalanceAfterUpdate = selectedLedger
        ? form?.editType === "incr"
          ? Number(selectedLedger?.balance) - Number(value)
          : Number(selectedLedger?.balance) + Number(value)
        : 0;

      setForm(updatedForm);
    }
  };

  useEffect(() => {
    handleChangeAmount(form.newBalance);
  }, [selectedLedger, form?.editType]);

  const onSubmit = () => {
    const _form = new FormData();
    _form.append("_method", "PUT");
    _form.append("type", "edit");
    _form.append("balance", form?.balanceAfterUpdate || 0);
    _form.append(
      "migration_date",
      dayjs(item?.migration_date).format("YYYY-MM-DD")
    );
    _form.append("updated_balance", form?.newBalance || 0);
    _form.append(
      "amount_status",
      form?.editType == "incr" ? "increase" : "decrease"
    );
    _form.append("affected_ledger_type", selectedLedger?.ledger_type);
    _form.append("affected_opening_bal_id", form?.affectedLedgerType);
    _form.append("affected_balance", form?.affectedBalanceAfterUpdate || 0);

    setLoading(true);
    apiService
      .updateOpeningBalance(item?.id, _form)
      .then((res) => {
        if (res?.code == 200) {
          getOpeningBalanceDetails();
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  return (
    <CommonActionModal
      open={modal.show}
      handleClose={() => setModal({ show: false, data: null })}
      title={`Update ${modal?.data?.ledger_type} Opening Balance`}
      content={
        <div className="mx-4 grid gap-20">
          <FormControl disabled={Boolean(loading)}>
            <RadioGroup
              row
              value={form?.editType}
              onChange={(e) => setForm({ ...form, editType: e.target.value })}
            >
              <FormControlLabel label="Add" value="incr" control={<Radio />} />
              <FormControlLabel value="dcr" label="Less" control={<Radio />} />
            </RadioGroup>
          </FormControl>

          <div className="flex flex-col gap-10">
            <TextField
              autoFocus
              type="number"
              autoComplete="off"
              onKeyDown={(e) => {
                if (
                  e.key === "-" ||
                  e.key === "+" ||
                  e.key === "e" ||
                  e.key === "E"
                ) {
                  e.preventDefault();
                }
              }}
              value={form?.newBalance}
              onChange={(e) => handleChangeAmount(e.target.value)}
              label={`${form?.editType == "incr" ? "Add" : "Less"} Balance`}
            />

            <div className="flex gap-5 mx-3">
              <Typography variant="body1">
                Current {modal?.data?.ledger_type} Balance:{" "}
                <b>{Number(item?.balance).toFixed(2) || 0}</b>
              </Typography>

              {form?.newBalance && (
                <Typography variant="body1">
                  {modal?.data?.ledger_type} after update:{" "}
                  <b>{Number(form?.balanceAfterUpdate).toFixed(2) || 0}</b>
                </Typography>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <FormControl>
              <InputLabel id="demo-simple-select-label">
                Affected Ledger
              </InputLabel>
              <Select
                label="Affected Ledger"
                value={form?.affectedLedgerType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    affectedLedgerType: e.target.value,
                  })
                }
              >
                {allLedgers
                  ?.filter(
                    (ledger) =>
                      ledger?.ledger_type !== item?.ledger_type &&
                      !ignoreLedgerTypes.includes(ledger?.ledger_type)
                  )
                  ?.map((ledger) => (
                    <MenuItem
                      key={ledger?.id}
                      value={ledger?.id}
                      onClick={() => setSelectedLedger(ledger)}
                    >
                      {ledger?.ledger_type}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            {form?.affectedLedgerType && (
              <div className="flex gap-5 mx-3">
                <Typography variant="body1">
                  Affected {selectedLedger?.ledger_type} Balance:{" "}
                  <b>{Number(selectedLedger?.balance).toFixed(2) || 0}</b>
                </Typography>

                {form?.newBalance && (
                  <Typography variant="body1">
                    Affected {selectedLedger?.ledger_type} Balance after update:{" "}
                    <b>
                      {Number(form?.affectedBalanceAfterUpdate).toFixed(2) || 0}
                    </b>
                  </Typography>
                )}
              </div>
            )}
          </div>
        </div>
      }
      actions={
        <>
          <Button
            className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
            onClick={() => setModal({ show: false, data: null })}
          >
            Cancel
          </Button>
          <Button
            color="secondary"
            onClick={onSubmit}
            variant="contained"
            className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
            disabled={Boolean(
              !form?.newBalance || !form?.affectedLedgerType || loading
            )}
          >
            Update
          </Button>
        </>
      }
    />
  );
}

export default UpdateBalance;

const ignoreLedgerTypes = ["Capital", "Assets", "Liabilities"];
