import { Button, TextField } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";

const CreateHSNCode = ({ show, setShow, setValue, type }) => {
  const [loading, setloading] = useState(false);
  const [form, setForm] = useState({ code: "", services: "" });

  const onSubmit = async () => {
    setloading(true);
    try {
      const payload = new FormData();
      payload.append("type", type);
      payload.append("code", form.code);
      payload.append("services", form.services);
      const response = await apiService.createHSNCode(payload)

      if (response?.code == 200) {
        setValue("hsn_code", {id: response?.data?.code, label: response?.data?.code})
        setShow(false)
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <CommonActionModal
      open={show}
      handleClose={() => setShow(false)}
      title={"HSN Code"}
      content={
        <div className="p-5 grid gap-10">
          <TextField
            label={"Code"}
            variant="outlined"
            value={form.code}
            onChange={(ev) => setForm({ ...form, code: ev.target.value })}
          />

          <TextField
            label={"Name"}
            variant="outlined"
            value={form.services}
            onChange={(ev) => setForm({ ...form, services: ev.target.value })}
          />
        </div>
      }
      actions={
        <React.Fragment>
          <Button onClick={() => setShow(false)}>Cancel</Button>
          <Button
            color="secondary"
            variant="contained"
            onClick={onSubmit}
            disabled={Boolean(loading) || !form?.code || !form.services}
          >
            {loading ? "Please wait" : "Submit"}
          </Button>
        </React.Fragment>
      }
    />
  );
};

export default CreateHSNCode;
