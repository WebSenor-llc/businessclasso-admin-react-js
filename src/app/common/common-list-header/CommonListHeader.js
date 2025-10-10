import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import FuseAnimate from "@fuse/core/FuseAnimate";
import { Icon, useTheme } from "@mui/material";
import { CSVLink } from "react-csv";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import permissionUtils from "src/utils/permissionUtils";
import jsPDF from "jspdf";
import formattedTitle from "src/utils/formattedTitle";
import dayjs from "dayjs";
import i18n from "src/i18n";
import en from "../i18n/en"
import hi from "../i18n/hi"

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

function CommonListHeader(props) {
  const { t } = useTranslation("common")
  const theme = useTheme();
  const [header, setHeader] = useState([])
  const [excelData, setExcelData] = useState([]);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  function formatExcelData() {
    const headerData = []
    const key = props?.columns ?? props?.cols
    key?.forEach(col => headerData.push({ label: formattedTitle(col), key: col }))
    setHeader(headerData)

    const formattedData = props?.downloadData?.map(row => {
      const cols = props?.columns ?? props?.cols
      const formattedRow = {};

      cols?.forEach(col => {
        if (col?.includes(".")) {
          const keys = col?.split(".");
          let nestedValue = row;
          keys?.forEach(key => {
            nestedValue = nestedValue?.[key];
          });
          formattedRow[col] = nestedValue;
        } else if (col?.includes("[0]")) {
          const [parent, child] = col?.split("[0]");
          formattedRow[col] = row?.[parent]?.[0]?.[child];
        } else if (
          col == 'created_on' ||
          col == 'created_at' ||
          col == 'dob' ||
          col == 'date'
        ) {
          formattedRow[col] = dayjs(row?.[col])?.format("DD-MM-YYYY HH:mm")
        } else {
          formattedRow[col] = row?.[col];
        }
      });
      return formattedRow;
    });

    setExcelData(formattedData)
  }

  useEffect(() => {
    if (props?.checkPermission) {
      if (allPermissions?.length > 0) {
        const hasPermission = permissionUtils.hasPermission(props?.permission, allPermissions)
        props?.checkPermission(hasPermission)
      }
    }

    if (props?.downloadData?.length > 0) {
      formatExcelData()
    }
  }, [props?.downloadData?.length])

  const handleDownloadPDF = () => {
    const rows = []
    const columns = [];
    const key = props?.columns ?? props?.cols

    key?.forEach(col => {
      columns.push(formattedTitle(col));
    });

    props?.downloadData?.forEach(row => {
      const rowData = []
      key?.forEach(col => {
        let value;
        if (col.includes("[0]")) {
          const [parent, child] = col?.split("[0]");
          value = row?.[parent]?.[0]?.[child];
        } else if (col?.includes(".")) {
          const [parent, child] = col?.split(".");
          value = row?.[parent]?.[child];
        } else if (col == 'created_on' || col == 'created_at' || col == 'dob' || col == 'date') {
          value = dayjs(row?.[col])?.format("DD-MM-YYYY HH:mm")
        } else {
          value = row?.[col];
        }
        rowData.push(value);
      })
      rows.push(rowData)
    })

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
              <span className="mx-4">
                {t("GOBACK")}
              </span>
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
          <React.Fragment>
            {props.downloadPdf && (
              <Button
                className="text-white rounded-md primary-color "
                variant="contained"
                onClick={() => handleDownloadPDF()}
              >
                {t("EXPORTPDF")}
              </Button>
            )}
          </React.Fragment>
        )}

        {props?.downloadData?.length > 0 && (
          <React.Fragment>
            {(props?.download || props?.downloadExcel) && (
              <CSVLink
                headers={header}
                data={excelData}
                filename={`${props.title}.csv`}
                className="downloadbtn text-white"
              >
                <Button
                  className="text-white rounded-md  "
                  variant="outlined"
                  style={{ background: "#134697" }}
                >
                  {t("EXPORTCSV")}
                </Button>
              </CSVLink>
            )}
          </React.Fragment>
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
          <React.Fragment>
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
                  {props?.actionTitle || props.title.includes('QR') ? t("GENERATE") : t("ADD")}
                </Button>
              </motion.div>
            )}
          </React.Fragment>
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
              {props?.popupActionTitle || t("ADD")}
            </Button>
          </motion.div>
        )}

        {props?.printInvoice && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
          >
            <Button
              className=""
              variant="contained"
              color="secondary"
              onClick={props?.printInvoice}
            >
              {t("THERMALPRINT")}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default CommonListHeader;
