import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Checkbox, FormControlLabel, TextField } from "@mui/material";
import WYSIWYGEditor from "app/shared-components/WYSIWYGEditor";
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";

export default function CMSForm() {
  const params = useParams();
  const navigate=useNavigate();
  const [loading, setLoading] = useState(false);
  const [cmsData, setCmsData] = useState(null);
  const [error,setError]=useState(null);
  const handleChange = (data) => {
    setCmsData({ ...cmsData, description: data });
  };
  const onSubmit = () => {
    if(cmsData.title===''){
        setError({title:"please enter title"})
    }else{
    const formData = new FormData();
    formData.append("type", cmsData?.type);
    formData.append("title", cmsData?.title);
    formData.append("description", cmsData?.description);
    formData.append("active", cmsData?.active);
    if (params?.id) {
      formData.append("_method", "PUT");
      apiService.updateCMSById(formData, params?.id).then((res) => {
        if(res.code===200){
            navigate(-1);
        }
      });
    } else {
    }
}
  };

  const getData = () => {
    apiService.getCMSById(params?.id).then((res) => {
      if (res.code === 200) {
        setLoading(false);
        setCmsData(res.data?.data);
      }else{
        setLoading(false);
      }
    });
  };
  useEffect(() => {
    setLoading(true);
    getData();
  }, []);
  return (
    <>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "h-full",
        }}
        header={
          <CommonFormHeader
            handleSubmit={onSubmit}
            redirectUrl={"/apps/cms"}
            title={"Update CMS"}
            id={params.id}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <>
              <div className="p-16 sm:p-24 w-full">
                <div>
                  <TextField
                    className="mx-4 w-full mt-8 mb-16"
                    type="text"
                    value={cmsData?.title}
                    name="title"
                    label="Title"
                    onChange={(e)=>{
                        setCmsData({...cmsData,'title':e.target.value})
                    }}
                    variant="outlined"
                    InputLabelProps={{
                      shrink: true,
                    }}
                    error={error?.title || ""}
                        helperText={error?.title || ""}
                  />
                </div>

                {cmsData?.description !== undefined && (
                  <WYSIWYGEditor
                  setError={setError}
                  error={error}
                    onChange={handleChange}
                    data={cmsData?.description}
                  />
                )}

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={cmsData?.active === "Y" ? true : false}
                      onChange={() => {
                        if (cmsData?.active === "Y") {
                          setCmsData({ ...cmsData, active: "N" });
                        } else {
                          setCmsData({ ...cmsData, active: "Y" });
                        }
                      }}
                    />
                  }
                  label="Status"
                />
              </div>
            </>
          )
        }
      />
    </>
  );
}
