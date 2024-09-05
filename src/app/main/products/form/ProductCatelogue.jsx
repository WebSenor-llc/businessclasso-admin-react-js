import { Button, CircularProgress, IconButton } from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import { useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import clsx from "clsx";

const ProductCatelogue = ({ t, setValue, catelogue, setCatelogue }) => {
  const [loading, setloading] = useState(false);

  const handleFileChange = (ev) => {
    const file = ev?.target?.files?.[0];
    if (file) {
      setValue("catalog", file);
      setCatelogue(file);
    }
  };

  const remove = () => {
    setValue("catalog", null);
    setCatelogue(null);
  };

  const deleteCatelogue = async () => {
    if (catelogue?.id) {
      setloading(true);
      try {
        const response = await apiService.deleteProductImage(catelogue?.id);
        if (response?.code == 200) {
          remove();
        }
      } catch (error) {
        console.log(error);
      } finally {
        setloading(false);
      }
    } else {
      remove();
    }
  };

  console.log(catelogue);

  return (
    <div className="mt-20">
      {catelogue ? (
        <div className="relative flex gap-6 items-center font-medium text-gray-800 w-fit bg-gray-200 rounded-md px-20 py-10">
          {loading ? (
            <CircularProgress size={15} />
          ) : (
            <img
              src="assets/icons/pdficon.png"
              className="min-w-[20px] w-[20px] h-[20px]"
            />
          )}

          <span
            className={clsx(
              catelogue?.id && "cursor-pointer hover:text-blue-900"
            )}
            onClick={() => (catelogue?.id ? window.open(catelogue?.url) : "")}
          >
            {catelogue?.id ? catelogue?.url : catelogue?.name}
          </span>

          {!loading && (
            <IconButton
              onClick={deleteCatelogue}
              className="absolute -top-[14px] -right-[15px]"
            >
              <CancelIcon className="text-red-600" fontSize="small" />
            </IconButton>
          )}
        </div>
      ) : (
        <Button size="small" variant="outlined" color="secondary">
          <label htmlFor="file-3" className="cursor-pointer">
            + {t("choosecatelogue")}
            <input
              id="file-3"
              type="file"
              className="hidden"
              accept="application/pdf"
              onChange={handleFileChange}
            />
          </label>
        </Button>
      )}
    </div>
  );
};

export default ProductCatelogue;
