import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup";

const schema = yup.object({
  label: yup.string().required("Label is required"),
  type: yup.string().required("Type is required"),
  options: yup.array().nullable(),
  is_required: yup.boolean().required("Is required is required"),
});

const defaultValues = {
  label: "",
  name: "",
  type: "text",
  placeholder: "",
  options: null,
  is_required: true,
  is_visible: true,
  error_message: "",
  sort_order: 0,
};

const DigitalPartnerForm = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  const getDetails = async () => {
    try {
      setLoading(true);
      const response = await apiService.getDigitalPartnerFieldsByFormId(formId);
      if (response?.data) {
        setFields(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  const onSubmit = async (data) => {
    try {
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          navigateBack={() => navigate(-1)}
          title={"Digital Partner Form"}
        />
      }
      content={loading ? <FuseLoading /> : <div></div>}
    />
  );
};

export default DigitalPartnerForm;
