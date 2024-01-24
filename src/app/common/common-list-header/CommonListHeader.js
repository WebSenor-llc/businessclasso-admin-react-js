import Button from "@mui/material/Button";
import Input from "@mui/material/Input";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import FuseAnimate from "@fuse/core/FuseAnimate";
import { Icon, useTheme } from "@mui/material";
import { CSVLink } from "react-csv";
import { useEffect, useState } from "react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import permissionUtils from "src/utils/permissionUtils";
import jsPDF from "jspdf";

function CommonListHeader(props) {
  const theme = useTheme();
  const [downloadData, setDownloadData] = useState([]);
  const [excelData, setExcelData] = useState([]);
  const [header, setHeader] = useState([])
  const { t } = useTranslation('role');
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  useEffect(() => {
    if (props?.checkPermission) {
      if (allPermissions?.length > 0) {
        const hasPermission = permissionUtils.hasPermission(props?.permission, allPermissions)
        props?.checkPermission(hasPermission)
      }
    }
  }, [])

  useEffect(() => {
    if (props?.columns?.length > 0 && props?.downloadData?.length > 0) {
      const headerRow = props?.columns
      const dataRows = props?.downloadData?.map(dataItem => {
        return headerRow?.map((columName) => dataItem?.[columName])
      })
      setDownloadData(dataRows);
    }
    if (props.downloadExcel && props?.cols) {
      const column = []
      props?.cols?.forEach(element => {
        if (element.showInExcel) {
          column.push({ id: element.id, label: element.label });
        }
      })
      setHeader(column)
      const rows = []
      props.downloadData?.forEach((ele) => {
        let final = [];
        column.map(child => {
          if (child.id.includes('.')) {
            let first = child.id.split('.');
            if (first.length === 2) {
              if (ele?.[first?.[0]] && ele?.[first?.[0]]?.[first?.[1]]) {
                final.push(ele?.[first?.[0]]?.[first?.[1]])
              } else {
                final.push('')
              }
            }
          } else if (child?.id.includes('created')) {
            final.push(moment(ele?.[child?.id]).format('YYYY-MM-DD'))
          } else {
            final.push(ele?.[child?.id])
          }
        })
        rows.push(final)
      })
      const header = column.map(({ label, id }) => label)
      const finalData = [header, ...rows]
      setExcelData(finalData)
    }
  }, [props?.downloadData])

  const handleDownloadPDF = () => {
    let rows;
    let columns = [];
    if(props?.columns){
      columns = props?.columns;
      rows = props?.downloadData?.map((ele)=>{
        let data = [];
        props?.columns?.map((item)=>{
          if(item.includes('.')){
            let splitedItem = item.split('.');
            data.push(ele[splitedItem[0]][splitedItem[1]]);
          } else {
            data.push(ele[item]);
          }
        });
        return data;
      })
    } else if(props?.cols){
      let colNames = [];
      props?.cols?.map((col)=>colNames.push(col?.id));
      columns = colNames;
      rows = props?.downloadData?.map((ele)=>{
        let data = [];
        colNames?.map((item)=>{
          if(item.includes('.')){
            let splitedItem = item.split('.');
            data.push(ele[splitedItem[0]][splitedItem[1]])
          } else {
            data.push(ele[item] || "")
          }
        });
        return data;
      })
    }

    const pdfDoc = new jsPDF("l");
    pdfDoc.setFontSize(20);
    pdfDoc.text(props?.title, 15, 20);
    pdfDoc.autoTable({
      head: [columns],
      body: rows,
      startY: 40,
      margin: { top: 40 },
      theme: "grid",
      pageBreak: "auto",
      rowPageBreak: "avoid",
      headStyles: {
          fillColor: "#ffffff",
          textColor: "#333333",
      },
    });
    pdfDoc.save(props?.title + ".pdf")
  }

  return (
    <div className="flex flex-col sm:flex-row space-y-16 sm:space-y-0 flex-1 w-full items-center justify-between py-32 px-24 md:px-32">
      <div>
        {props?.redirectUrl || props?.navigateBack ? (
          <FuseAnimate animation="transition.slideRightIn" delay={300}>
            <Typography
              className="flex items-center normal-case sm:mb-12"
              role="button"
              color="inherit"
              component={Link}
              to={props?.redirectUrl}
              onClick={props?.navigateBack}
            >
              <Icon className="text-20">
                {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
              </Icon>
              <span className="mx-4">{t("GOBACK")}</span>
            </Typography>
          </FuseAnimate>
        ) : null}
        <div>

          <Typography
            component={motion.span}
            initial={{ x: -20 }}
            animate={{ x: 0, transition: { delay: 0.2 } }}
            delay={300}
            className="text-24 md:text-32 font-extrabold tracking-tight"
          >
            {props.title}
          </Typography>


        </div>
      </div>

      <div className="flex flex-col w-full sm:w-auto sm:flex-row space-y-16 sm:space-y-0 flex-1 items-center justify-end space-x-8">
      {props?.downloadData?.length > 0 && (
          <>
            {props.downloadPdf && (
              <Button
                className="text-white rounded-md primary-color "
                variant="contained"
                onClick={()=>handleDownloadPDF()}
              >
                {t('EXPORTPDF')}
              </Button>
            )}
          </>
        )}
        {props?.downloadData?.length > 0 && (
          <>
            {props.download && (
              <CSVLink className="downloadbtn  text-white" filename={`${props.title}.csv`} data={downloadData}>
                <Button
                  className="text-white rounded-md  "
                  variant="outlined"
                  style={{background:"#134697"}}
                >
                  {t('EXPORTCSV')}
                </Button>
              </CSVLink>
            )}
          </>
        )}

        {props.downloadExcel && (
          <CSVLink className="downloadbtn  text-white" filename={`${props.title}.csv`} data={excelData}>
            <Button
              className="text-white rounded-md primary-color "
              variant="contained"
            >
              {t("DOWNLOADREPORT")}
            </Button>
          </CSVLink>
        )}

        {props?.downloadData?.length > 0 && props.isMetaCategory && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
          >
            <Button
              className="primary-color rounded-md"
              variant="outlined"
              onClick={() => {
                if (props.setOpenModal) {
                  props.setOpenModal(true);
                }
              }}
            >
              {props.uploadButtonLabel}
            </Button>
          </motion.div>
        )}

        {props?.visibleButton && (
          <>
            {props?.action && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
              >
                <Button
                  className="primary-color rounded-md"
                  component={Link}
                  to={props?.action}
                  variant="contained"
                  
                  startIcon={<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>}
                >
                  {props?.actionTitle || props.title.includes('QR') ? "Generate" : "Add"}
                </Button>
              </motion.div>
            )}
          </>
        )}

        {props?.popupAction && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
          >
            <Button
              className="primary-color rounded-md"
              variant="outlined"
              
              onClick={props?.popupAction}
              disabled={props?.disabled}
              startIcon={!props?.hideActionIcon && <FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>}
            >
              {props?.popupActionTitle || "Add"}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default CommonListHeader;
