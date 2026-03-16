/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
/* eslint-disable react/jsx-fragments */
import { SelectFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import FuseLoading from "@fuse/core/FuseLoading";
// import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FuseScrollbars from "@fuse/core/FuseScrollbars";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import withRouter from "@fuse/core/withRouter";
import { useForm } from "@fuse/hooks";
import {
  AppBar,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Icon,
  IconButton,
  ListItemText,
  Menu,
  MenuItem,
  MenuList,
  TablePagination,
  TableSortLabel,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Box, lighten } from "@mui/system";
import { PDFDownloadLink } from "@react-pdf/renderer";
import store from "app/store";
import { showMessage } from "app/store/fuse/messageSlice";
import Formsy from "formsy-react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import ReactHtmlParser from "react-html-parser";
import { useHistory } from "react-router";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import ApiService from "src/app/services/apiService";
import apiService from "src/app/services/apiService/apiService";
import http from "src/utils/http";
import permissionUtils from "src/utils/permissionUtils";
import formattedTitle from "src/utils/formattedTitle";
import { globalSearchService } from "src/utils/subscribe";
// import GenerateQR from "../../main/create-empty-qr/list/GenerateQR";
import NewQRTemplate from "src/app/main/create-empty-qr/list/NewQRTemplate";
import TableDropDown from "../tabledropdown/TableDropDown";
import TableFilter from "./TableFilter";
import DownloadStoreQR from "../../main/all-businesses/DownloadStoreQr";

import i18n from "src/i18n";
import en from "../../common/i18n/en";
import hi from "../../common/i18n/hi";
import { useTranslation } from "react-i18next";
import commonUtils from "src/utils/commonUtils";

i18n.addResourceBundle("en", "common", en);
i18n.addResourceBundle("tr", "common", hi);

const links = [
  { id: "follow_fb", name: "Follow Facebook" },
  { id: "install_app", name: "Install App" },
  { id: "buy_now", name: "Buy Now" },
  { id: "visit_website", name: "Visit Website" },
  { id: "follow_insta", name: "Follow Insta" },
  { id: "follow_twitter", name: "Follow Twitter" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "subscribe", name: "Subscribe" },
  { id: "share", name: "Share" },
  { id: "view", name: "View" },
  { id: "download", name: "Download" },
];

function ListTable(props) {
  const { t } = useTranslation("common");
  const [promoterId, setPromoterId] = useState({ id: "", label: "" });
  const [filterData, setFilterData] = useState({
    from_id: "",
    to_id: "",
  });
  const history = useHistory();
  const [loadingMain, setLoadingMain] = useState(true);
  const [loading, setLoading] = useState(true);
  const [pdfCols, setPdfCols] = useState([]);
  const [pdfData, setPdfData] = useState([]);
  const [tableObjectCols, setTableObjectCols] = useState(null);
  const [openDeleteModal, setDeleteModal] = React.useState(false);
  const [deleteModal, setDeleteRowModal] = React.useState(false);
  const [openNotificationModal, setNotificationModal] = React.useState(false);
  const [openPdfModal, setPdfModal] = React.useState(false);
  const [selected, setSelected] = useState([]);
  const [isShowPageDropdown, setPageDropdown] = useState(false);
  const [isShowFilter, showFilter] = useState(false);
  const [hideExport, setHideExport] = useState(false);
  const [pdfPage, setPdfPage] = useState([]);
  const [rowDatas, setRowData] = useState(null);
  const [isShowCharges, showCharges] = useState(false);
  const [propsFilter, setPropsFilter] = useState(false);
  const [filterCols, setColFilter] = useState([]);
  const [tableCols, setTableCols] = useState([]);
  const [isCheckbox, setPropsCheckbox] = useState(false);

  const [isTotalRow, setTotalRow] = useState(false);
  const [showProgressBar, setProgressBar] = useState(false);
  const [isChargesOverview, setChargesOverview] = useState(false);
  const [showPdfAction, setPdfAction] = useState(false);
  const [showNotificationAction, setNotificationAction] = useState(false);
  const [deletableRow, setDeletableRow] = useState(true);
  const [notificationSending, setNotificationSending] = useState(false);
  let myTabelRef = useRef();
  const { form, handleChange, setForm } = useForm({});
  const [data, setData] = useState([]);
  const [notificationImg, setNotificationImg] = useState(null);
  const [query, setQuery] = useState({
    rowsPerPage: 25,
    sortBy: "",
    descending: false,
    page: 1,
    totalItems: 0,
    query: "",
    from: "",
    to: "",
  });
  const [pdfQuery, setPdfQuery] = useState({
    rowsPerPage: 25,
    sortBy: "",
    descending: false,
    page: 1,
    totalItems: 0,
    query: "",
    from: "",
    to: "",
  });
  // const classes = useStyles(props);

  const [selectedProductsMenu, setSelectedProductsMenu] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [selectedQr, setSelectedQr] = useState([]);

  const [order, setOrder] = useState({
    direction: "asc",
    id: null,
  });

  const createSortHandler = (property) => {
    console.log("clicked");
    const propertyNotation = property;
    console.log(propertyNotation, order);

    if (order?.direction === "asc") {
      const sorted = [...data.data].sort((a, b) => {
        console.log(propertyNotation);
        if (
          property.includes("created_at") ||
          property.includes("updated_at")
        ) {
          let date1 = new Date(eval(`a?.${propertyNotation}`));
          let date2 = new Date(eval(`b?.${propertyNotation}`));
          return date1 - date2;
        } else if (
          property.includes("amount") ||
          property.includes("price") ||
          property.includes("rank") ||
          property.includes("days") ||
          property.includes("duration") ||
          typeof a[property] === "number"
        ) {
          let num1 = Number(eval(`a.${propertyNotation}`));
          let num2 = Number(eval(`b.${propertyNotation}`));

          return num1 - num2;
        } else if (typeof eval(`a.${propertyNotation}`) === "string") {
          // console.log(a);
          let var1 = eval(`a.${propertyNotation}`).toLowerCase();
          let var2 = eval(`b.${propertyNotation}`).toLowerCase();
          // console.log(var1, var2);
          return var1.localeCompare(var2);
        } else {
          //
        }
      });
      setData({ ...data, data: sorted });
      setOrder({ direction: "desc", id: property });
    }
    if (order?.direction === "desc") {
      const sorted = [...data.data].sort((a, b) => {
        console.log(propertyNotation);
        if (
          property?.includes("created_at") ||
          property?.includes("updated_at")
        ) {
          let date1 = new Date(eval(`a?.${propertyNotation}`));
          let date2 = new Date(eval(`b?.${propertyNotation}`));
          return date2 - date1;
        } else if (
          property?.includes("amount") ||
          property?.includes("price") ||
          property?.includes("rank") ||
          property?.includes("days") ||
          property?.includes("duration") ||
          typeof a[property] === "number"
        ) {
          let num1 = Number(eval(`a.${propertyNotation}`));
          let num2 = Number(eval(`b.${propertyNotation}`));

          return num2 - num1;
        } else if (typeof eval(`a.${propertyNotation}`) === "string") {
          // console.log(a);
          let var1 = eval(`a.${propertyNotation}`).toLowerCase();
          let var2 = eval(`b.${propertyNotation}`).toLowerCase();
          // console.log(var1, var2);
          return var2.localeCompare(var1);
        } else {
          //
        }
      });
      setData({ ...data, data: sorted });
      setOrder({ direction: "asc", id: property });
    }
  };

  function openSelectedProductsMenu(event) {
    setSelectedProductsMenu(event.currentTarget);
  }

  function closeSelectedProductsMenu() {
    setSelectedProductsMenu(null);
  }

  function onAccountRedirect(params, col) {
    if (col.label.search("Customer") === 0) {
      history.push(
        "/apps/customers/customer-view/" +
          (params.user ? params?.user?.id : params.user_id),
      );
    } else if (
      col.label.search("Agent") === 0 ||
      col.label.search("IBP") === 0
    ) {
      history.push(
        "/apps/ibps/ibps-view/" +
          (params.user ? params?.user?.id : params.user_id),
      );
    } else if (col.label.search("Sponser") === 0) {
      history.push("/apps/customers/customer-view/" + params?.id);
    }
  }

  const applyFilter = (childData) => {
    const updatedChildData = {
      ...childData,
      field: childData?.field?.replace("[0]", "."),
      query: childData?.query?.map((item) => ({
        ...item,
        field: item?.field?.replace("[0]", "."),
      })),
    };
    getTableData(
      1,
      query.rowsPerPage ? query.rowsPerPage : 25,
      query.sortBy ? query.sortBy : "",
      query.descending ? query.descending : "",
      updatedChildData,
    );
  };

  const clearFilter = (childData) => {
    console.log(childData);
    getTableClearData(1);
  };

  function handleChangePage(event, value) {
    getTableData(value + 1, data.per_page, "", false, {
      from: query.from,
      to: query.to,
    });
    setPage(value);
  }

  function handleChangeRowsPerPage(event) {
    getTableData(query.page, event.target.value, "", false, {
      from: query.from,
      to: query.to,
    });
    setRowsPerPage(event.target.value);
  }

  const getTableClearData = async (
    page,
    rowsPerPage,
    sortBy = "",
    descending = false,
    filter = null,
  ) => {
    setLoading(true);
    let _query = query;
    _query.page = page;
    _query.rowsPerPage = rowsPerPage ? rowsPerPage : 25;
    _query.sortBy = sortBy ? sortBy : "";
    _query.descending = descending ? descending : false;
    _query.query = null;
    _query.from_date = filter !== null ? filter.from : "";
    _query.to_date = filter !== null ? filter.to : "";
    if (filter === null) {
      query.from_date = "";
      query.to_date = "";
    }
    delete query.from;
    delete query.to;
    setQuery(_query);
    console.log(_query, filter);
    if (props.resource.includes("offer-list")) {
      await ApiService.getOfferProjects(props.resource).then((res) => {
        if (res) {
          console.log(res);
          setData(res.data.data);
          setLoading(false);
          setLoadingMain(false);
        }
      });
    } else {
      await ApiService.getProjects(
        props.resource,
        query,
        props.resourceId ? props.resourceId : "",
      ).then((res) => {
        if (res) {
          console.log(res);
          setData(res.data);
          setLoading(false);
          setLoadingMain(false);
        }
      });
    }
  };
  const getTableData = async (
    page,
    rowsPerPage,
    sortBy = "",
    descending = false,
    filter = null,
  ) => {
    setLoading(true);
    let _sortBy = "";
    if (props?.resource?.search("customerpaymentterms") >= 0) {
      _sortBy = "installment_date";
    } else {
      _sortBy = sortBy;
    }

    let _query = query;

    _query.page = page;
    _query.search = props?.advanceSearch || "";
    _query.rowsPerPage = rowsPerPage ? rowsPerPage : 25;
    _query.sortBy = _sortBy ? _sortBy : "";
    _query.descending = descending ? descending : false;
    _query.query = filter?.query;
    _query.from_date = filter !== null ? filter.from : "";
    _query.to_date = filter !== null ? filter.to : "";
    _query.type = filter ? filter.type : "";
    setQuery(_query);
    delete query.from;
    delete query.to;
    if (filter === null) {
      query.from_date = "";
      query.to_date = "";
    }
    setPdfQuery(_query);
    if (
      props.resource === "admin-user" ||
      props.resource === "admin-user?type=agent"
    ) {
      await ApiService.getProjects(
        props.resource,
        query,
        props.resourceId ? props.resourceId : "",
      )
        .then((res) => {
          if (res) {
            if (props.hideRemovePlot) {
              if (props.resource.search("getcustomerplot") === 0) {
                if (res.data.length === 0) {
                  props.hideRemovePlot(false);
                } else {
                  props.hideRemovePlot(true);
                }
              }
            }

            if (props.hideAgreementButton) {
              if (props.resource.search("getcustomerplot") === 0) {
                if (res.data.Agreementsrc) {
                  props.hideAgreementButton(false);
                } else {
                  props.hideAgreementButton(true);
                }
              }
            }
            if (props.resource.search("getNotification") === 0) {
              let _apiResponse = res;
              let _data = [];
              res.data.forEach((element) => {
                _data.push(JSON.parse(element.data));
              });
              _apiResponse.data = _data;
              setData(_apiResponse);
            } else {
              let _pages = [];
              let pageCount = Math.ceil(
                parseInt(res.total) / parseInt(res.per_page),
              );
              for (var i = 0; i < pageCount; i++) {
                _pages.push(i + 1);
              }
              setPdfPage(_pages);
              setPageDropdown(true);
              setPdfData(res.data);
              setHideExport(false);
              setData(res);
              if (props.onGetTableData) {
                props.onGetTableData(res);
              }
            }
            setLoading(false);
            setLoadingMain(false);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => {
          setLoading(false);
          setLoadingMain(false);
        });
    } else {
      const filter = {};
      if (props?.finalFilters) {
        for (const [key, value] of Object.entries(props?.finalFilters)) {
          if (typeof value === "string") {
            filter[`${key}`] = value;
          } else {
            value.map((item, index) => {
              filter[`${key}[${index}]`] = item;
            });
          }
        }
      }
      const final_query = props?.finalFilters
        ? props?.advanceFilterApplied
          ? { ...query, ...filter }
          : { ...query }
        : { ...query };
      await ApiService.getProjects(
        props.resource,
        final_query,
        props.resourceId ? props.resourceId : "",
      )
        .then((res) => {
          if (res) {
            if (props.hideRemovePlot) {
              if (props.resource.search("getcustomerplot") === 0) {
                if (res.data.length === 0) {
                  props.hideRemovePlot(false);
                } else {
                  props.hideRemovePlot(true);
                }
              }
            }
            if (props.hideAgreementButton) {
              if (props.resource.search("getcustomerplot") === 0) {
                if (res.data.Agreementsrc) {
                  props.hideAgreementButton(false);
                } else {
                  props.hideAgreementButton(true);
                }
              }
            }
            if (props.resource.search("getNotification") === 0) {
              let _apiResponse = res;
              let _data = [];
              res.data.forEach((element) => {
                _data.push(JSON.parse(element.data));
              });
              _apiResponse.data = _data;
              setData(_apiResponse);
            } else {
              let _pages = [];
              let pageCount = Math.ceil(
                parseInt(res.total) / parseInt(res.per_page),
              );
              for (var i = 0; i < pageCount; i++) {
                _pages.push(i + 1);
              }
              setPdfPage(_pages);
              setPageDropdown(true);
              setPdfData(res.data);
              setHideExport(false);
              if (props?.vendorReviewList) {
                setData(res?.data?.list);
              } else {
                setData(res.data);
              }
              if (props.onGetTableData) {
                props.onGetTableData(res);
              }
            }
            setLoading(false);
            setLoadingMain(false);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => {
          setLoading(false);
          setLoadingMain(false);
        });
    }

    // }
  };

  const handleApplyFilter = async (type) => {
    const queryNew = {
      ...query,
      from_id: filterData.from_id,
      to_id: filterData.to_id,
    };
    if (type === "clear") {
      delete queryNew.from_id;
      delete queryNew.to_id;
    }
    await ApiService.getProjects(
      props.resource,
      queryNew,
      props.resourceId ? props.resourceId : "",
    )
      .then((res) => {
        if (res) {
          if (props.hideRemovePlot) {
            if (props.resource.search("getcustomerplot") === 0) {
              if (res.data.length === 0) {
                props.hideRemovePlot(false);
              } else {
                props.hideRemovePlot(true);
              }
            }
          }
          if (props.hideAgreementButton) {
            if (props.resource.search("getcustomerplot") === 0) {
              if (res.data.Agreementsrc) {
                props.hideAgreementButton(false);
              } else {
                props.hideAgreementButton(true);
              }
            }
          }
          if (props.resource.search("getNotification") === 0) {
            let _apiResponse = res;
            let _data = [];
            res.data.forEach((element) => {
              _data.push(JSON.parse(element.data));
            });
            _apiResponse.data = _data;
            setData(_apiResponse);
          } else {
            let _pages = [];
            let pageCount = Math.ceil(
              parseInt(res.total) / parseInt(res.per_page),
            );
            for (var i = 0; i < pageCount; i++) {
              _pages.push(i + 1);
            }
            setPdfPage(_pages);
            setPageDropdown(true);
            setPdfData(res.data);
            setHideExport(false);
            setData(res.data);
            if (props.onGetTableData) {
              props.onGetTableData(res);
            }
          }
          setLoading(false);
          setLoadingMain(false);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => {
        setLoading(false);
        setLoadingMain(false);
      });
  };
  useEffect(() => {
    if (props?.isCategories) {
      getTableData(1);
    }
  }, [props.resource]);

  useEffect(() => {
    if (props?.advanceFilterApplied !== undefined) {
      getTableData(1);
    }
  }, [props?.finalFilters]);

  const [role, setRole] = useState();
  const [permissions, setPermissions] = useState([]);

  useEffect(() => {
    setPermissions(props.permissions);
    let path = props.location.pathname;
    let data = path.split("/apps/");
    let data1 = data[1].split("/");
    setRole(data1[0]);
    let columnArray = [];
    props?.cols?.length > 0 &&
      props?.cols?.forEach((element) => {
        if (
          typeof element.showInTable === "undefined" &&
          typeof element.showInTableKey === "undefined"
        ) {
          element["showInTable"] = true;
          element["showInTableKey"] = "show";
          columnArray.push(element);
        } else {
          columnArray.push(element);
        }
      });
    setTableCols(columnArray);
    setColFilter(props.cols);

    if (typeof props.deletableRow !== "undefined") {
      setDeletableRow(props.deletableRow);
    } else {
      setDeletableRow(true);
    }
    if (typeof props.propsFilter !== "undefined") {
      setPropsFilter(props.propsFilter);
    } else {
      setPropsFilter(true);
    }
    if (typeof props.isCheckbox !== "undefined") {
      setPropsCheckbox(props.isCheckbox);
    } else {
      setPropsCheckbox(true);
    }
    if (typeof props.isChargesOverview !== "undefined") {
      setChargesOverview(props.isChargesOverview);
    } else {
      setChargesOverview(false);
    }
    if (typeof props.showPdfAction !== "undefined") {
      setPdfAction(props.showPdfAction);
    } else {
      setPdfAction(false);
    }
    if (typeof props.showNotificationAction !== "undefined") {
      setNotificationAction(props.showNotificationAction);
    } else {
      setNotificationAction(false);
    }
    if (typeof props.isTotalRow !== "undefined") {
      setTotalRow(props.isTotalRow);
    } else {
      setTotalRow(true);
    }
    if (props.autoShowDate === true) {
      showFilter(true);
    }
    if (!props?.isCategories && props?.advanceFilterApplied === undefined) {
      getTableData(1);
    }
  }, []);

  useEffect(() => {
    let searchSubscription = globalSearchService
      .getMessage()
      .subscribe((searchedData) => {
        setData(searchedData.searchedData);
      });

    /**
     * unsubscribe to prevent memory leaks
     */
    return () => {
      searchSubscription.unsubscribe();
    };
  }, [data]);

  useEffect(() => {
    if (props.isRefresh && !props?.isCategories) {
      getTableData(1);
      props.resetRefresh(false);
    }
  }, [props.isRefresh]);

  useEffect(() => {
    if (props.isRefresh) {
      getTableData(1);
      props.resetRefresh(false);
    }
  }, [props.isRefresh]);

  let newSelected = [];

  function handleCheck(event, id) {
    if (event.target.checked) {
      const tempQr = [...selectedQr];
      const selected_qr = data?.data?.find((item) => item?.id == id);
      tempQr.push(selected_qr);
      setSelectedQr(tempQr);
    } else {
      const updated = selectedQr?.filter((item) => item?.id != id);
      setSelectedQr(updated);
    }

    const selectedIndex = selected.indexOf(id);

    if (props.resource.includes("offer-list")) {
      newSelected.push(id);
    } else {
      if (selectedIndex === -1) {
        newSelected = newSelected.concat(selected, id);
      } else if (selectedIndex === 0) {
        newSelected = newSelected.concat(selected.slice(1));
      } else if (selectedIndex === selected.length - 1) {
        newSelected = newSelected.concat(selected.slice(0, -1));
      } else if (selectedIndex > 0) {
        newSelected = newSelected.concat(
          selected.slice(0, selectedIndex),
          selected.slice(selectedIndex + 1),
        );
      }
    }
    setSelected(newSelected);
  }

  function onSelectAllClick(event) {
    if (event.target.checked) {
      setSelected(data?.data?.map((n) => n.id));
      setSelectedQr(data?.data);
      return;
    }
    setSelected([]);
    setSelectedQr([]);
  }

  if (loadingMain) {
    return <FuseLoading />;
  }

  // if (data?.data?.length === 0) {
  // 	return <FuseNoDataFound title={'Data'} />;
  // }

  function onDeleteRow() {
    setDeleteModal(true);
  }
  function downloadQR() {
    let _form = new FormData();
    selected.forEach((item) => {
      _form.append(`empty_qr_id[]`, item);
    });
    _form.append("promoter_id", promoterId?.id);
    apiService.downloadQR(_form).then((res) => {
      // commonUtils.fileDownload(res?.data?.data?.pdf);
      setDeleteModal(false);
      setPromoterId({ id: "", label: "" });
      setSelected([]);
      handleApplyFilter();
    });
  }

  const handleModalClose = () => {
    setPromoterId({ id: "", label: "" });
    setDeleteModal(false);
    setSelected([]);
  };
  const handleNotificationModalClose = () => {
    setForm({
      title: "",
      message: "",
    });
    setNotificationImg(null);
    setNotificationModal(false);
  };

  const handlePdfModalClose = () => {
    setPdfQuery({
      rowsPerPage: "",
      sortBy: "",
      descending: false,
      page: 1,
      totalItems: 0,
      query: "",
      from: "",
      to: "",
    });
    setHideExport(false);
    setPdfModal(false);
  };
  const onPdfRowsPerPageChange = async (childData) => {
    setHideExport(true);

    let _pdfQuery = pdfQuery;
    _pdfQuery.rowsPerPage = childData.target.value;
    _pdfQuery.sortBy = query.sortBy;
    _pdfQuery.descending = query.descending;
    _pdfQuery.page = query.page;
    _pdfQuery.totalItems = 0;
    _pdfQuery.query = query.query;
    _pdfQuery.from = query.from;
    _pdfQuery.to = query.to;
    setPdfQuery(_pdfQuery);
    await ApiService.getExportableData(
      props.resource,
      _pdfQuery,
      props.resourceId ? props.resourceId : "",
    ).then((res) => {
      if (res) {
        let _pages = [];
        let pageCount = Math.ceil(parseInt(res.total) / parseInt(res.per_page));
        for (var i = 0; i < pageCount; i++) {
          _pages.push(i + 1);
        }
        setPdfPage(_pages);
        setPdfData(res.data);
        setHideExport(false);
        setPageDropdown(true);
      }
    });
  };
  const onPdfPageChange = async (childData) => {
    setHideExport(true);
    let _pdfQuery = pdfQuery;
    _pdfQuery.rowsPerPage = pdfQuery.rowsPerPage;
    _pdfQuery.sortBy = pdfQuery.sortBy;
    _pdfQuery.descending = pdfQuery.descending;
    _pdfQuery.page = childData.target.value;
    _pdfQuery.totalItems = 0;
    _pdfQuery.query = pdfQuery.query;
    _pdfQuery.from = pdfQuery.from;
    _pdfQuery.to = pdfQuery.to;
    setPdfQuery(_pdfQuery);
    await ApiService.getExportableData(
      props.resource,
      _pdfQuery,
      props.resourceId ? props.resourceId : "",
    ).then((res) => {
      if (res) {
        setPdfData(res.data);
        setHideExport(false);
      }
    });
  };
  const handleModalSuccess = async () => {
    setLoading(true);
    if (props.resource.includes("ibp-commission-slab-list")) {
      await ApiService.deleteProjectBonusCommission(selected).then((res) => {
        if (res.code === 200) {
          getTableData(1);
          setDeleteModal(false);
          setSelected([]);
          setLoading(false);
          store.dispatch(
            showMessage({ message: res.message, variant: "success" }),
          );
        } else if (res.code === 422) {
          setLoading(false);
          setDeleteModal(false);
          store.dispatch(
            showMessage({ message: res.message, variant: "error" }),
          );
        }
      });
    } else if (props.resource.includes("get-banners")) {
      await ApiService.deleteOfferRowData("delete-banner", selected).then(
        (res) => {
          if (res.code === 200) {
            getTableData(1);
            setSelected([]);
            setDeleteModal(false);
            setLoading(false);
            store.dispatch(
              showMessage({ message: res.message, variant: "success" }),
            );
          } else if (res.code === 422) {
            setLoading(false);
            setDeleteModal(false);
            store.dispatch(
              showMessage({ message: res.message, variant: "error" }),
            );
          }
        },
      );
    } else {
      await ApiService.deleteRowData(props.resource, selected).then((res) => {
        if (res.code === 200) {
          getTableData(1);
          setDeleteModal(false);
          setLoading(false);
          store.dispatch(
            showMessage({ message: res.data.message, variant: "success" }),
          );
        } else if (res.code === 422) {
          setLoading(false);
          setDeleteModal(false);
          store.dispatch(
            showMessage({ message: res.message, variant: "error" }),
          );
        }
      });
    }
  };

  const handleNotificationModalSuccess = async () => {
    setNotificationSending(true);
    let _form = new FormData();
    _form.append("title", form?.title ?? "");
    _form.append("message", form?.message ?? "");
    selected?.map((item, index) => {
      _form.append(`ids[${index}]`, item);
    });
    if (notificationImg) {
      _form.append("image_url", notificationImg ?? "");
    }
    await ApiService.sendNotifications(_form)
      .then((response) => {
        handleNotificationModalClose();
        store.dispatch(
          showMessage({ message: response?.data?.message, variant: "success" }),
        );
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => setNotificationSending(false));
  };

  function hasActionPermission(permission, permissions) {
    if (typeof permissions !== "undefined") {
      return permissionUtils.hasPermission(permission, permissions);
    }
  }

  function onProps(rowData, type) {
    if (type === "edit") {
      props.editAction.props.onGetProps(rowData);
    } else if (type === "edit-project") {
      props.editProjectAction.props.onGetProps(rowData);
    } else if (type === "edit-festive-offer") {
      props.editFestiveOfferAction.props.onGetProps(rowData);
    } else if (type === "edit-yearly-achievement") {
      props.editYearlyAchievementAction.props.onGetProps(rowData);
    } else if (type === "edit-single-shot") {
      props.editSingleShotPaymentAction.props.onGetProps(rowData);
    } else if (type === "edit-discount-voucher") {
      props.editDiscountVoucherAction.props.onGetProps(rowData);
    } else if (type === "edit-ibp-contest") {
      props.editIBPContestAction.props.onGetProps(rowData);
    } else if (type === "edit-paid-commission") {
      props.editPaidCommissionAction.props.children.props.onGetProps(rowData);
    } else if (type === "play-recording") {
      props.RecordingAction.props.children.props.onGetProps(rowData);
    } else if (type === "view-row-data") {
      props.viewRowData.props.children.props.onGetProps(rowData);
    } else if (type === "business-row-data") {
      props.businessRowData.props.children.props.onGetProps(rowData);
    } else if (type == "chat") {
      props?.isChat?.props?.children?.props?.onGetProps(rowData);
    } else if (type === "delete-row-data") {
      props.deleteRowDataAction.props.onGetProps(rowData);
    } else if (type === "edit-role") {
      props.editRoleAction.props.onGetProps(rowData);
    } else if (type === "approveAction") {
      props.approveAction.props.onGetProps(rowData);
    } else if (type === "unApproveAction") {
      props.unApproveAction.props.onGetProps(rowData);
    } else if (type === "delete-product") {
      props.deleteProduct.props.onGetProps(rowData);
    } else if (type == "view-bank-details") {
      props.viewBankDetails.props.onGetProps(rowData);
    } else if (type == "sale-return") {
      props.saleReturn.props.onGetProps(rowData);
    } else if (type === "view-product-details") {
      props.viewProductDetails.props.onGetProps(rowData);
    } else if (type === "create-purchase") {
      props.createPurchase.props.onGetProps(rowData);
    } else if (type == "reject-ad") {
      props.rejectAdv.props.onGetProps(rowData);
    } else if (type == "view-ad-analytics") {
      props?.viewAdAnalytics?.props?.onGetProps(rowData);
    } else if (type == "view-invoice") {
      props.viewInvoice.props.onGetProps(rowData);
    } else if (type === "delete-table-row-data") {
      props.deleteTableRowDataAction.props.onGetProps(rowData);
    } else if (type == "send-ad-pay-request") {
      props.sendAdPaymetRequest.props.onGetProps(rowData);
    } else if (type == "settle-liability") {
      props?.settleLiability?.props?.onGetProps(rowData);
    } else if (type === "edit-business") {
      props.editBusinessAction.props.onGetProps(rowData);
    } else if (type === "download-business") {
      props.downloadBusinessAction.props.onGetProps(rowData);
    } else if (type == "more-options") {
      props?.moreOptions?.props?.onGetProps(rowData);
    } else if (type === "edit-plot-cancel") {
      props.editPlotCancelAction.props.onGetProps(rowData);
    } else if (type === "edit-app-content") {
      props.editAppContentAction.props.onGetProps(rowData);
    } else if (type === "edit-expense") {
      props.editExpenseAction.props.onGetProps(rowData);
    } else if (type === "edit-allowed-ip") {
      props.allowedIPEditAction.props.onGetProps(rowData);
    } else if (type === "edit-expense-type") {
      props.editExpenseTypeListAction.props.onGetProps(rowData);
    } else if (type === "edit-admin-feedback") {
      props.editAdminFeedbackAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-allowance") {
      props.editAllowanceAction.props.onGetProps(rowData);
    } else if (type === "view") {
      props.viewAction.props.onGetProps(rowData);
    } else if (type === "view-project") {
      props.projectViewAction.props.onGetProps(rowData);
    } else if (type === "view-activities") {
      props.viewActivityAction.props.onGetProps(rowData);
    } else if (type === "commission-project") {
      props.projectCommissionAction.props.onGetProps(rowData);
    } else if (type === "modal") {
      props.modalAction.props.onGetProps(rowData);
    } else if (type === "model-project-level") {
      props.projectLevelModalAction.props.onGetProps(rowData);
    } else if (type === "model-project-bonus-level") {
      props.projectBonusLevelModalAction.props.onGetProps(rowData);
    } else if (type === "model-project-type") {
      props.projectTypeModalAction.props.onGetProps(rowData);
    } else if (type === "model-app-content-type") {
      props.modalAppContentTypeAction.props.onGetProps(rowData);
    } else if (type === "model-city") {
      props.modalCityAction.props.onGetProps(rowData);
    } else if (type === "model-demand-notice") {
      props.modalDemandNoticeAction.props.onGetProps(rowData);
    } else if (type === "model-state") {
      props.modalStateAction.props.onGetProps(rowData);
    } else if (type === "ibp-gift-status") {
      props.IBPGiftStatusAction.props.onGetProps(rowData);
    } else if (type === "model-banner") {
      props.modalBannerAction.props.onGetProps(rowData);
    } else if (type === "model-config") {
      props.modalConfigAction.props.onGetProps(rowData);
    } else if (type === "model-virtual-column") {
      props.virtualColumnModalAction.props.onGetProps(rowData);
    } else if (type === "commission") {
      props.commissionAction.props.onGetProps(rowData);
    } else if (type === "accept_price") {
      props.acceptPriceAction.props.onGetProps(rowData);
    } else if (type === "reject_price") {
      props.rejectPriceAction.props.onGetProps(rowData);
    } else if (type === "accept_price_allowance") {
      props.allowanceAcceptPriceAction.props.onGetProps(rowData);
    } else if (type === "reject_price_allowance") {
      props.allowanceRejectPriceAction.props.onGetProps(rowData);
    } else if (type === "plot-register-enach") {
      props.registerEnachAction.props.onGetProps(rowData);
    } else if (type === "sale-register-enach") {
      props.registerSaleEnachAction.props.onGetProps(rowData);
    } else if (type === "download-registry-src") {
      props.downloadableAction.props.onGetProps(rowData);
    } else if (type === "book-plot") {
      props.customerBookPlotAction.props.onGetProps(rowData);
    } else if (type === "prospect-book-plot") {
      props.prospectCustomerBookPlotAction.props.onGetProps(rowData);
    } else if (type === "agent-tree") {
      props.agentTreeAction.props.onGetProps(rowData);
    } else if (type === "edit-customer") {
      props.editCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-company") {
      props.editCompanyAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-payment-gateway") {
      props.paymentGatewayAction.props.children.props.onGetProps(rowData);
    } else if (type === "clear-customer") {
      props.clearCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "call-customer") {
      props.callCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "call-prospect-customer") {
      props.callProspectCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "view-customer") {
      props.viewCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-lead-customer") {
      props.editLeadCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "view-lead-customer") {
      props.viewLeadCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-prospect-customer") {
      props.editProspectCustomerAction.props.children.props.onGetProps(rowData);
    } else if (type === "view-plot-commission") {
      props.plotCommissionViewAction.props.onGetProps(rowData);
    } else if (type === "settle-income-assets") {
      props.settleIncomeAssets.props.onGetProps(rowData);
    } else if (type === "edit-ibp") {
      props.editIBPAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-prospect-ibp") {
      props.editProspectIBPAction.props.children.props.onGetProps(rowData);
    } else if (type === "view-ibp") {
      props.viewIBPAction.props.children.props.onGetProps(rowData);
    } else if (type === "call-ibp") {
      props.callIBPAction.props.children.props.onGetProps(rowData);
    } else if (type === "call-prospect-ibp") {
      props.callProspectIBPAction.props.children.props.onGetProps(rowData);
    } else if (type === "project_plot_update") {
      props.projectPlotModalAction.props.onGetProps(rowData);
    } else if (type === "project_plot_delete") {
      props.projectPlotDeleteAction.props.onGetProps(rowData);
    } else if (type === "project_plot_view") {
      props.projectPlotViewAction.props.onGetProps(rowData);
    } else if (type === "registry-modal") {
      props.registryModalAction.props.children.props.onGetProps(rowData);
    } else if (type === "registry-enach") {
      props.plotEnachDetailsAction.props.children.props.onGetProps(rowData);
    } else if (type === "sale-registry-enach") {
      props.saleEnachDetailsAction.props.children.props.onGetProps(rowData);
    } else if (type === "agreement-doc") {
      props.agreementAction.props.onGetProps(rowData);
    } else if (type === "download-agreement-doc") {
      props.downloadAgreementAction.props.onGetProps(rowData);
    } else if (type === "upload-modal") {
      props.uploadAction.props.onGetProps(rowData);
    } else if (type === "registry-src-download") {
      props.plotRegistrySrcAction.props.children.props.onGetProps(rowData);
    } else if (type === "agreement-src-download") {
      props.plotAgreementSrcAction.props.children.props.onGetProps(rowData);
    } else if (type === "plot-agreement-src-download") {
      props.plotAgreemenetDownload.props.children.props.onGetProps(rowData);
    } else if (type === "registry-enach-download") {
      props.registryENACHViewAction.props.children.props.onGetProps(rowData);
    } else if (type === "plot-swapping") {
      props.plotSwappingAction.props.children.props.onGetProps(rowData);
    } else if (type === "old-document-upload") {
      props.uploadOldDocumentAction.props.children.props.onGetProps(rowData);
    } else if (type === "possession-letter") {
      props.possessionLetterAction.props.children.props.onGetProps(rowData);
    } else if (type === "download-possession-letter") {
      props.downloadPossessionLetter.props.children.props.onGetProps(rowData);
    } else if (type === "plot-delete") {
      props.deletePlotAction.props.onGetProps(rowData);
    } else if (type === "gift-status") {
      props.giftDeliveryStatus.props.children.props.onGetProps(rowData);
    } else if (type === "plot-reactivate") {
      props.reactivatePlotAction.props.onGetProps(rowData);
    } else if (type === "download-invoice-src") {
      props.downloadInvoiceAction.props.children.props.onGetProps(rowData);
    } else if (type == "download-invoice") {
      props?.downloadInvoice?.props?.onGetProps(rowData);
    } else if (type == "e-way-bill") {
      props?.generateEWayBill.props.onGetProps(rowData);
    } else if (type == "e-invoice") {
      props?.generateEInvoice.props.onGetProps(rowData);
    } else if (type == "pay-button") {
      props?.requestedAdPayButton?.props?.onGetProps(rowData);
    } else if (type === "purchase-return") {
      props?.purchaseReturnAction?.props?.children?.props?.onGetProps(rowData);
    } else if (type === "success-pay-term") {
      props.successTermAction.props.children.props.onGetProps(rowData, type);
    } else if (type === "successed-pay-term") {
      props.successedTermAction.props.children.props.onGetProps(rowData, type);
    } else if (type === "cancel-pay-term") {
      props.cancelTermAction.props.children.props.onGetProps(rowData, type);
    } else if (type === "bounce-pay-term") {
      props.bounceTermAction.props.children.props.onGetProps(rowData, type);
    } else if (type === "edit-pay-term") {
      props.editTermAction.props.children.props.onGetProps(rowData, type);
    } else if (type === "customer-receipt-download") {
      props.customerReceiptDownloadAction.props.onGetProps(rowData);
    }
  }

  const openPdfConfirmModal = (cols, data) => {
    setPdfCols(cols);
    setPdfData(data);

    setPdfModal(true);
  };

  const pushNotification = () => {
    setNotificationModal(true);
    closeSelectedProductsMenu();
  };

  const generatePdf = (cols, data) => {
    // setProgressBar(true);
    let column_header = [];
    let column_values = [];
    cols.forEach((element) => {
      if (element.showInTable === true) {
        if (props.resource === "report/sale-document") {
          if (element.label !== "Action") {
            column_header.push(element.label);
          }
          if (element.label !== "Action") {
            column_values.push(element.id);
          }
        } else {
          if (element.label !== "Action") {
            if (element.id !== "Registrysrc") {
              column_header.push(element.label);
            }
          } else if (props.resource === "report/sale") {
            column_header.push(element.label);
          }

          if (element.label !== "Action") {
            if (element.id !== "Registrysrc") {
              column_values.push(element.id);
            }
          } else {
            if (element.id !== "Registrysrc") {
              column_values.push(element.id);
            }
          }
        }
      }
    });

    let rows = [];
    var temp = [];
    let pdfName;

    if (props.resource.match("lead")) {
      pdfName = "allleads";
    } else {
      pdfName = props.resource;
    }

    data.forEach((element, key) => {
      var temp = [];
      column_values.forEach((item, key1) => {
        if (item === "user.name") {
          temp.push(element["user"] ? element["user"]["name"] : "");
        } else if (item === "customer.email") {
          temp.push(element["customer"] ? element["customer"]["email"] : "");
        } else if (item === "user.mobile") {
          temp.push(element["user"]["mobile"]);
        } else if (item === "from_user.name") {
          temp.push(element["from_user"]["name"]);
        } else if (item === "to_user.name") {
          temp.push(element["to_user"]["name"]);
        } else if (item === "project_row_solds.project_name") {
          temp.push(element["project_row_solds"]["project_name"]);
        } else if (item === "project_row_solds.plot_no") {
          temp.push(element["project_row_solds"]["plot_no"]);
        } else if (item === "project_row_solds.plot_sqft") {
          temp.push(element["project_row_solds"]["plot_sqft"]);
        } else if (item === "project_row_solds.per_sqft_price") {
          temp.push(element["project_row_solds"]["per_sqft_price"]);
        } else if (item === "new_project_row_solds.down_payment") {
          temp.push(
            element["new_project_row_solds"]
              ? element["new_project_row_solds"]["down_payment"]
              : "",
          );
        } else if (item === "remove_plot.payable_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["payable_amount"]
              : "",
          );
        } else if (item === "remove_plot.deduction_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["deduction_amount"]
              : "",
          );
        } else if (item === "project_row_solds.down_payment") {
          temp.push(element["project_row_solds"]["down_payment"]);
        } else if (item === "columnupdate") {
          temp.push(
            element["columnupdate"]
              ? element["columnupdate"]["project_name"]
              : "",
          );
        } else if (item === "customer.applicant_first") {
          temp.push(
            element["customer"] ? element["customer"]["applicant_first"] : "",
          );
        } else if (item === "customer.mobile_no") {
          temp.push(
            element["customer"] ? element["customer"]["mobile_no"] : "",
          );
        } else if (item === "project.name") {
          temp.push(element["project"] ? element["project"]["name"] : "");
        } else if (item === "projects.name") {
          temp.push(element["projects"] ? element["projects"]["name"] : "");
        } else if (item === "projectrow.plot_no") {
          temp.push(
            element["projectrow"] ? element["projectrow"]["plot_no"] : "",
          );
        } else if (item === "customer.name") {
          temp.push(element["customer"] ? element["customer"]["name"] : "");
        } else if (item === "expenses_types.name") {
          temp.push(
            element["expenses_types"] ? element["expenses_types"]["name"] : "",
          );
        } else if (item === "expenses_types.amount") {
          temp.push(
            element["expenses_types"]
              ? element["expenses_types"]["amount"]
              : "",
          );
        } else if (item === "customer.mobile") {
          temp.push(element["customer"] ? element["customer"]["mobile"] : "");
        } else if (item === "user.parent_detail.name") {
          if (element["user"]) {
            temp.push(element["user"]["parent_detail"]["name"]);
          } else {
            temp.push("");
          }
        } else if (item === "project_row_sold.plot_sqft") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["plot_sqft"]
              : "",
          );
        } else if (item === "Agreementsrc") {
          temp.push(element["Agreementsrc"] ? "Uploaded" : "");
        } else if (item === "Registrysrc") {
          temp.push(element["Registrysrc"] ? "Uploaded" : "");
        } else if (item === "Olddocumentsrc") {
          temp.push(element["Olddocumentsrc"] ? "Uploaded" : "");
        } else if (item === "project_row_sold.flat_details") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["flat_details"]
              : "",
          );
        } else if (item === "project_row_sold.plot_no") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["plot_no"]
              : "",
          );
        } else if (item === "project_row_sold.per_sqft_price") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["per_sqft_price"]
              : "",
          );
        } else if (item === "project_row_sold.total_amount") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["total_amount"]
              : "",
          );
        } else if (item === "city.name") {
          temp.push(element["city"] ? element["city"]["name"] : "");
        } else if (item === "cities.name") {
          temp.push(element["cities"] ? element["cities"]["name"] : "");
        } else if (item === "state.name") {
          temp.push(element["state"] ? element["state"]["name"] : "");
        } else if (item === "states.name") {
          temp.push(element["states"] ? element["states"]["name"] : "");
        } else if (item === "project_types.name") {
          temp.push(
            element["project_types"] ? element["project_types"]["name"] : "",
          );
        } else if (item === "remove_plot.benefit_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["benefit_amount"]
              : "",
          );
        } else if (item === "remove_plot.paid_amount") {
          temp.push(
            element["remove_plot"] ? element["remove_plot"]["paid_amount"] : "",
          );
        } else if (item === "remove_plot.settled_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["settled_amount"]
              : "",
          );
        } else if (item === "remove_plot.deduction_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["deduction_amount"]
              : "",
          );
        } else if (item === "remove_plot.remove_date") {
          if (
            moment(
              element["remove_plot"]["remove_date"],
              "DD-MM-YYYY",
              true,
            ).isValid()
          ) {
            temp.push(element["remove_plot"]["remove_date"]);
          } else {
            temp.push(
              moment(element["remove_plot"]["remove_date"]).format(
                "DD-MM-yyyy",
              ),
            );
          }
        } else if (item === "admin_user.name") {
          temp.push(element["admin_user"] ? element["admin_user"]["name"] : "");
        } else if (item === "assigned_user.name") {
          temp.push(
            element["assigned_user"] ? element["assigned_user"]["name"] : "",
          );
        } else if (item === "meta.description") {
          temp.push(element["meta"] ? element["meta"]["description"] : "");
        } else if (
          props.resource === "report/sale" &&
          item === "project_row_sold"
        ) {
          if (element.project_row_sold.enach_token) {
            temp.push("ENACH Registered");
          } else {
            temp.push("ENACH Not Registered");
          }
        } else if (item === "user.created_date") {
          if (
            moment(
              element["user"]["created_date"],
              "DD-MM-YYYY",
              true,
            ).isValid()
          ) {
            temp.push(element["user"]["created_date"]);
          } else {
            temp.push(
              moment(element["user"]["created_date"]).format("DD-MM-yyyy"),
            );
          }
        } else {
          if (
            item.includes("date") ||
            item === "created_on" ||
            item === "cheque_date" ||
            item === "transactionDate" ||
            item === "dob" ||
            item === "dom"
          ) {
            if (item.includes(".")) {
              let date = item.split(".");
              if (
                moment(element[date[0]][date[1]], "DD-MM-YYYY", true).isValid()
              ) {
                temp.push(element[date[0]][date[1]]);
              } else {
                temp.push(
                  moment(element[date[0]][date[1]]).format("DD-MM-yyyy"),
                );
              }
            } else {
              if (element[item] === null) {
                temp.push("");
              } else {
                if (moment(element[item], "DD-MM-YYYY", true).isValid()) {
                  temp.push(element[item]);
                } else {
                  temp.push(moment(element[item]).format("DD-MM-yyyy"));
                }
              }
            }
          } else {
            temp.push(element[item]);
          }
        }
      });
      rows.push(temp);
    });

    var doc = new jsPDF("l");

    doc.autoTable(
      column_header,
      rows,
      { startY: 10 },
      { margin: 40 },
      { theme: "grid" },
      { pageBreak: "auto" },
      { rowPageBreak: "avoid" },
      {
        headStyles: {
          fillColor: "#ffffff",
          textColor: "#333333",
        },
      },
    );
    doc.save(pdfName + ".pdf");
    // setProgressBar(false);
    setPdfModal(false);
  };

  const updateCols = (childData, index, value, name, checked) => {
    let oCols = { ...tableObjectCols };

    tableCols.forEach((e) => {
      if (!e.id.includes("_") && !e.id.includes(".")) {
        if (e.id.toLowerCase() === e.label.toLowerCase()) {
          oCols[e.label] = e;
        } else {
          oCols[e.label] = e;
        }
      } else {
        oCols[e.label] = e;
      }
    });

    if (value.showInTableKey === "hide") {
      if (!checked) {
        oCols[value.id] = "";
      } else {
        oCols[value.label] = value;
      }
    } else {
      if (checked) {
        oCols[value.label] = "";
      } else {
        oCols[value.label] = value;
      }
    }

    setTableObjectCols(oCols);

    let customCols = [];

    Object.keys(oCols).forEach((e) => {
      if (oCols[e] !== "" && typeof oCols[e] !== "undefined") {
        customCols.push(oCols[e]);
      }
    });

    setTableCols(customCols);
  };

  const settleLiability = (data) => {
    return (
      <React.Fragment>
        {props?.settleLiability && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "settle-liability")}>
              {props?.settleLiability}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const editRole = (data) => {
    if (props?.isMetaCategory || data?.is_default !== 1) {
      return (
        <React.Fragment>
          {props.editRoleAction && (
            <React.Fragment>
              <slot onClick={() => onProps(data, "edit-role")}>
                {props.editRoleAction}
              </slot>
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const approveAction = (data) => {
    return (
      <React.Fragment>
        {props.approveAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "approveAction")}>
              {props.approveAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const unApproveAction = (data) => {
    return (
      <React.Fragment>
        {props.unApproveAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "unApproveAction")}>
              {props.unApproveAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const settleIncomeAssets = (data) => {
    return (
      <React.Fragment>
        {props.settleIncomeAssets && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "settle-income-assets")}>
              {props.settleIncomeAssets}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const deleteProduct = (data) => {
    return (
      <React.Fragment>
        {props.deleteProduct && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "delete-product")}>
              {props.deleteProduct}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const viewBankDetails = (data) => {
    return (
      <React.Fragment>
        {props.viewBankDetails && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "view-bank-details")}>
              {props.viewBankDetails}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const saleReturn = (data) => {
    return (
      <React.Fragment>
        {props.saleReturn && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "sale-return")}>
              {props.saleReturn}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const viewProductDetails = (data) => {
    return (
      <React.Fragment>
        {props.viewProductDetails && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "view-product-details")}>
              {props.viewProductDetails}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const createPurchase = (data) => {
    return (
      <React.Fragment>
        {props?.createPurchase && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "create-purchase")}>
              {props?.createPurchase}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const rejectAdv = (data) => {
    return (
      <React.Fragment>
        {props.rejectAdv && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "reject-ad")}>
              {props.rejectAdv}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const deleteRowDataAction = (data) => {
    return (
      <React.Fragment>
        {props.deleteRowDataAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "delete-row-data")}>
              {props.deleteRowDataAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const viewAdAnalytics = (data) => {
    return (
      <React.Fragment>
        {props.viewAdAnalytics && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "view-ad-analytics")}>
              {props.viewAdAnalytics}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const viewInvoice = (data) => {
    return (
      <React.Fragment>
        {props.viewInvoice && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "view-invoice")}>
              {props.viewInvoice}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const deleteTableRow = (data) => {
    // if (data?.length > 0) {
    if (props?.isMetaCategory || data?.is_default !== 1) {
      return (
        <React.Fragment>
          {props.deleteTableRowDataAction && (
            <React.Fragment>
              {/* {hasActionPermission('admin_users_update', props.permissions) && ( */}
              <slot onClick={() => onProps(data, "delete-table-row-data")}>
                {props.deleteTableRowDataAction}
              </slot>
              {/* )} */}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const sendAdPaymetRequest = (data) => {
    return (
      <React.Fragment>
        {props.sendAdPaymetRequest && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "send-ad-pay-request")}>
              {props.sendAdPaymetRequest}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const editBusinessAction = (data) => {
    return (
      <React.Fragment>
        {props.editBusinessAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "edit-business")}>
              {props.editBusinessAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };
  const downloadBusinessAction = (data) => {
    return (
      <React.Fragment>
        {props.downloadBusinessAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "download-business")}>
              {props.downloadBusinessAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };
  const viewRowData = (data) => {
    return (
      <React.Fragment>
        {props.viewRowData && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "view-row-data")}>
              {props.viewRowData}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };
  const businessRowData = (data) => {
    return (
      <React.Fragment>
        {props.businessRowData && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "business-row-data")}>
              {props.businessRowData}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const moreOptions = (data) => {
    return (
      <React.Fragment>
        {props.moreOptions && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "more-options")}>
              {props.moreOptions}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const chatInitiate = (data) => {
    return (
      <React.Fragment>
        {props.isChat && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "chat")}>{props.isChat}</slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const downloadInvoice = (data) => {
    return (
      <React.Fragment>
        {props.downloadInvoice && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "download-invoice")}>
              {props.downloadInvoice}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const generateEWayBill = (data) => {
    return (
      <React.Fragment>
        {props.generateEWayBill && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "e-way-bill")}>
              {props.generateEWayBill}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const generateEInvoice = (data) => {
    return (
      <React.Fragment>
        {props.generateEInvoice && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "e-invoice")}>
              {props.generateEInvoice}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const requestedAdPayButton = (data) => {
    return (
      <React.Fragment>
        {props.requestedAdPayButton && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "pay-button")}>
              {props.requestedAdPayButton}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const purchaseReturnAction = (data) => {
    return (
      <React.Fragment>
        {props.purchaseReturnAction && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "purchase-return")}>
              {props.purchaseReturnAction}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  };

  const deleteRowData = async () => {
    setLoading(true);
    if (props?.deleteMethod == "get") {
      http
        .get(props?.deleteResource + rowDatas?.id)
        .then((res) => {
          if (res?.code == 200) {
            getTableData(1);
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "success" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "error" }),
            );
          }
        })
        .finally(() => {
          setLoading(false);
          setDeleteRowModal(false);
        });
    } else if (props.deleteMethod === "DELETE") {
      http
        .delete(props?.resource.split("?")[0] + "/" + rowDatas?.id)
        .then((res) => {
          if (res?.code == 200) {
            getTableData(1);
            setDeleteRowModal(false);
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "success" }),
            );
          } else {
            console.log(res);
            store.dispatch(
              showMessage({ message: res?.data?.message, variant: "error" }),
            );
          }
        })
        .finally(() => {
          setLoading(false);
          setDeleteRowModal(false);
        });
    }
  };

  const handleFileChange = (e) => {
    if (e?.target?.files[0]) {
      const file = e?.target?.files[0];
      setNotificationImg(file);
    }
  };

  let allData = [];
  return (
    <div className="flex flex-col w-full">
      <Dialog
        open={openNotificationModal}
        onClose={handleNotificationModalClose}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              {t("SENDNOTIFICATION")}
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <Formsy className="flex flex-col justify-center mx-5">
            <div className="grid gap-10 min-h-250 lg:grid-cols-1">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="text"
                name="title"
                label={t("TITLE")}
                value={form.title}
                variant="outlined"
                onChange={handleChange}
              />
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="textarea"
                name="message"
                label={t("MESSAGE")}
                value={form.message}
                variant="outlined"
                onChange={handleChange}
                isMulti
                multiline
                rows={4}
              />
              {notificationImg == null ? (
                <Box
                  sx={{
                    backgroundColor: (theme) =>
                      theme.palette.mode === "light"
                        ? lighten(theme.palette.background.default, 0.4)
                        : lighten(theme.palette.background.default, 0.02),
                  }}
                  component="label"
                  htmlFor="button-file"
                  className="mt-5 productImageUpload flex items-center justify-center relative 
                 min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
                 shadow hover:shadow-lg"
                >
                  <input
                    accept={"image/*"}
                    className="hidden"
                    id="button-file"
                    type="file"
                    onChange={handleFileChange}
                  />
                  <div className="text-center">
                    <FuseSvgIcon size={32} color="action">
                      heroicons-outline:upload
                    </FuseSvgIcon>
                    <Typography className="text-sm mt-2">
                      {" "}
                      {t("UPLOADIMAGE")}{" "}
                    </Typography>
                  </div>
                </Box>
              ) : (
                <div>
                  <img
                    src={URL.createObjectURL(notificationImg)}
                    alt="notification Image"
                    className="w-auto h-[150px]"
                  />

                  <Button
                    size="small"
                    className="mt-5"
                    onClick={() => setNotificationImg(null)}
                  >
                    {t("REMOVE")}
                  </Button>
                </div>
              )}
            </div>
          </Formsy>
        </DialogContent>
        <DialogActions>
          <Button
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handleNotificationModalClose}
          >
            {t("CLOSE")}
          </Button>
          <Button
            onClick={handleNotificationModalSuccess}
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            disabled={
              (!form?.title && !form?.message) || notificationSending
                ? true
                : false
            }
          >
            {notificationSending ? t("PLEASEWAIT") : t("SEND")}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openDeleteModal}
        onClose={handleModalClose}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              {t("ASSIGNQRTOBUSINESS")}
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <DropdownPagination
            label={"Promoter"}
            onChange={(event, item) => {
              setPromoterId(item);
            }}
            value={promoterId}
            resource="promoter-list"
            /* errors={Boolean(errors?.agent?.id)}
          helperText={errors?.agent?.id?.message} */
          />
        </DialogContent>
        <DialogActions>
          <Button
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handleModalClose}
          >
            {t("CLOSE")}
          </Button>
          <Button
            onClick={() => {
              if (promoterId?.id !== "") {
                downloadQR();
              }
            }}
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            disabled={loading}
          >
            {t("ASSIGN")}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={deleteModal}
        onClose={() => {
          setDeleteRowModal(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              {t("DELETECONFIRMATION")}
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <Typography variant="subtitle1" color="inherit">
            {t("DELETECONFIRMATIONMSG")}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            onClick={() => setDeleteRowModal(false)}
          >
            {t("CLOSE")}
          </Button>
          <Button
            onClick={() => {
              deleteRowData();
            }}
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            disabled={loading}
          >
            {t("DELETE")}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openPdfModal}
        onClose={handlePdfModalClose}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              Data Export
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <DialogContentText id="alert-dialog-slide-description">
            Choose range and pages to export Data.
          </DialogContentText>
          {pdfPage.length <= 0 ? (
            <React.Fragment>
              <div className="grid grid-cols-1 gap-10 mx-10 justify-items-center ">
                <CircularProgress className="m-16" />
              </div>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <Formsy className="flex flex-col justify-center mx-5 ">
                <div className="grid gap-10 lg:grid-cols-2">
                  {hideExport && (
                    <React.Fragment>
                      <div className="grid grid-cols-1 gap-10 mx-10 justify-items-center ">
                        <CircularProgress className="m-16" />
                      </div>
                    </React.Fragment>
                  )}
                  {!hideExport && (
                    <React.Fragment>
                      <SelectFormsy
                        onChange={onPdfRowsPerPageChange}
                        className="my-16"
                        name="related"
                        label="Rows Per Page"
                        variant="outlined"
                        value={pdfQuery.rowsPerPage}
                      >
                        <MenuItem value="25">25</MenuItem>
                        <MenuItem value="50">50</MenuItem>
                        <MenuItem value="100">100</MenuItem>
                        <MenuItem value="200">200</MenuItem>
                        <MenuItem value="500">500</MenuItem>
                        <MenuItem value="1000">1000</MenuItem>
                      </SelectFormsy>

                      {isShowPageDropdown && (
                        <React.Fragment>
                          <SelectFormsy
                            onChange={onPdfPageChange}
                            className="my-16"
                            name="related"
                            label="Select Page"
                            variant="outlined"
                            value={pdfQuery.page ? pdfQuery.page : ""}
                          >
                            {pdfPage.map((page, key) => {
                              return (
                                <MenuItem key={key} value={page}>
                                  {page}
                                </MenuItem>
                              );
                            })}
                          </SelectFormsy>
                        </React.Fragment>
                      )}
                    </React.Fragment>
                  )}
                </div>
              </Formsy>
            </React.Fragment>
          )}

          <div className="max-w-2xl p-16 sm:p-24"></div>
        </DialogContent>
        <DialogActions>
          <Button
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handlePdfModalClose}
          >
            Close
          </Button>
          <Button
            disabled={hideExport}
            onClick={() => generatePdf(pdfCols, pdfData)}
            className="rounded-md primary-color normal-case whitespace-no-wrap"
            variant="contained"
          >
            Export
          </Button>
        </DialogActions>
      </Dialog>
      <FuseScrollbars className="flex-grow overflow-x-auto">
        <Card>
          <FuseScrollbars className="flex-grow overflow-x-auto">
            <CardContent className="p-5 md:h-full overflow-auto">
              {isShowFilter && (
                <React.Fragment>
                  {props?.isQR ? (
                    <>
                      <div className="flex mt-14">
                        <Formsy>
                          <TextFieldFormsy
                            className="mx-4 mb-8"
                            type="text"
                            name={"from_id"}
                            label={t("FROMID")}
                            onChange={(event) =>
                              setFilterData({
                                ...filterData,
                                from_id: event.target.value,
                              })
                            }
                            value={filterData.from_id}
                            variant="outlined"
                            required
                          />
                          <TextFieldFormsy
                            className="mx-4 mb-8"
                            type="text"
                            name={"to_id"}
                            label={t("TOID")}
                            onChange={(event) =>
                              setFilterData({
                                ...filterData,
                                to_id: event.target.value,
                              })
                            }
                            value={filterData.to_id}
                            variant="outlined"
                            required
                          />
                        </Formsy>
                        <div className="flex gap-14 ml-14 mt-10">
                          <Button
                            className="rounded-md primary-color h-32 mx-4  normal-case whitespace-no-wrap"
                            variant="contained"
                            onClick={() => handleApplyFilter("apply")}
                            value="legacy"
                          >
                            {t("APPLY")}
                          </Button>
                          <Button
                            className="h-32 mx-4 rounded-md  text-white normal-case whitespace-no-wrap bg-gray-900 hover:bg-gray-900 hover:text-white"
                            variant="contained"
                            onClick={() => {
                              handleApplyFilter("clear");
                              setFilterData({ from_id: "", to_id: "" });
                            }}
                            value="legacy"
                          >
                            {t("CLEAR")}
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <TableFilter
                      showInAccountReport={props?.monthly}
                      resource={props.resource}
                      clearFilter={clearFilter}
                      applyFilter={applyFilter}
                      showCurrentDate={props.autoShowDate === true && true}
                      cols={tableCols}
                      documentShow={
                        props.isDocumentReport ? props.isDocumentReport : null
                      }
                    />
                  )}
                </React.Fragment>
              )}
              {data?.data?.length > 0 && (
                <React.Fragment>
                  {propsFilter && (
                    <React.Fragment>
                      {!props.hideFilters && !isShowFilter && (
                        <React.Fragment>
                          <Button
                            className="primary-color rounded-md float-left h-32 mx-4 mt-16 mb-16 text-white normal-case whitespace-no-wrap"
                            variant="outlined"
                            onClick={() => showFilter(true)}
                            value="legacy"
                          >
                            {t("SHOWFILTERS")}
                          </Button>
                        </React.Fragment>
                      )}
                      {isShowFilter && (
                        <React.Fragment>
                          <Button
                            className="primary-color rounded-md float-left h-32 mx-4 mt-16 mb-16 text-white normal-case whitespace-no-wrap"
                            variant="outlined"
                            onClick={() => showFilter(false)}
                            value="legacy"
                          >
                            {t("HIDEFILTERS")}
                          </Button>
                        </React.Fragment>
                      )}
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}
              {props?.extraFilter && props?.extraFilter}
              {isChargesOverview && (
                <React.Fragment>
                  {!isShowCharges && (
                    <React.Fragment>
                      <Button
                        className="primary-color rounded-md float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="outlined"
                        onClick={() => showCharges(true)}
                        value="legacy"
                      >
                        Show Charges Overview
                      </Button>
                    </React.Fragment>
                  )}
                  {isShowCharges && (
                    <React.Fragment>
                      <Button
                        className="primary-color rounded-md float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="outlined"
                        onClick={() => showCharges(false)}
                        value="legacy"
                      >
                        Hide Charges Overview
                      </Button>
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}
              {data?.data?.length > 0 && (
                <React.Fragment>
                  <TableDropDown updateCols={updateCols} cols={filterCols} />
                </React.Fragment>
              )}

              {showPdfAction && (
                <React.Fragment>
                  {data?.data?.length > 0 && (
                    <React.Fragment>
                      <Button
                        className="primary-color rounded-md float-right h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="contained"
                        disabled={showProgressBar}
                        onClick={() =>
                          openPdfConfirmModal(tableCols, data.data)
                        }
                        value="legacy"
                      >
                        {!showProgressBar && (
                          <React.Fragment>
                            <span>Generate PDF</span>
                          </React.Fragment>
                        )}
                        {showProgressBar && (
                          <React.Fragment>
                            <span>
                              <CircularProgress size={24} />
                            </span>
                          </React.Fragment>
                        )}
                      </Button>
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}

              {selected.length > 0 && showNotificationAction && (
                <React.Fragment>
                  {data?.data?.length > 0 && (
                    <React.Fragment>
                      <Button
                        className="primary-color rounded-md float-right h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="contained"
                        disabled={showProgressBar}
                        onClick={pushNotification}
                        value="legacy"
                      >
                        Push Notification
                      </Button>
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}

              {data?.data?.length === 0 && (
                <React.Fragment>
                  <FuseNoDataFound title={"data"}></FuseNoDataFound>
                </React.Fragment>
              )}
              {loading && (
                <React.Fragment>
                  <FuseLoading />
                </React.Fragment>
              )}

              {data?.data?.length > 0 && (
                <TableContainer>
                  <Table
                    ref={myTabelRef}
                    id="table1"
                    stickyHeader
                    className="min-w-xl"
                    aria-labelledby="tableTitle"
                  >
                    <TableHead>
                      <TableRow className="h-64">
                        {isCheckbox && (
                          <React.Fragment>
                            <TableCell
                              padding="none"
                              className="w-40 text-center md:w-64 z-99"
                            >
                              {selected.length === 0 && (
                                <Checkbox
                                  indeterminate={
                                    selected.length > 0 &&
                                    selected.length < data.length
                                  }
                                  checked={
                                    selected.length === data?.data?.length
                                  }
                                  onChange={(e) => onSelectAllClick(e)}
                                />
                              )}
                              {selected.length > 0 && (
                                <React.Fragment>
                                  {deletableRow && (
                                    <React.Fragment>
                                      <div
                                      // className={clsx(
                                      // 	'flex items-center justify-center absolute w-64 top-0 ltr:left-0 rtl:right-0 mx-56 h-64 z-10 border-b-1',
                                      // )}
                                      >
                                        <IconButton
                                          aria-owns={
                                            selectedProductsMenu
                                              ? "selectedProductsMenu"
                                              : null
                                          }
                                          aria-haspopup="true"
                                          onClick={openSelectedProductsMenu}
                                        >
                                          <Icon>more_horiz</Icon>
                                        </IconButton>
                                        <Menu
                                          id="selectedProductsMenu"
                                          anchorEl={selectedProductsMenu}
                                          open={Boolean(selectedProductsMenu)}
                                          onClose={closeSelectedProductsMenu}
                                        >
                                          <MenuList>
                                            {props?.isQRDownload && (
                                              <MenuItem
                                                onClick={() => {
                                                  closeSelectedProductsMenu();
                                                }}
                                              >
                                                {/* <ListItemIcon className="min-w-40">
                                              <Icon>delete</Icon>
                                            </ListItemIcon> */}
                                                {/* <ListItemText
                                              onClick={downloadQR}
                                              primary="Download QR"
                                            /> */}
                                                <PDFDownloadLink
                                                  document={
                                                    <NewQRTemplate
                                                      selectedQr={selectedQr}
                                                    />
                                                  }
                                                  fileName="qr_template.pdf"
                                                  style={{
                                                    textDecoration: "none",
                                                  }}
                                                >
                                                  {({
                                                    blob,
                                                    url,
                                                    loading,
                                                    error,
                                                  }) =>
                                                    loading
                                                      ? t("PLEASEWAIT")
                                                      : t("DOWNLOADNOW")
                                                  }
                                                </PDFDownloadLink>
                                              </MenuItem>
                                            )}
                                            {props?.isAddPromoter && (
                                              <MenuItem
                                                onClick={() => {
                                                  closeSelectedProductsMenu();
                                                }}
                                              >
                                                {/* <ListItemIcon className="min-w-40">
                                              <Icon>delete</Icon>
                                            </ListItemIcon> */}
                                                <ListItemText
                                                  onClick={onDeleteRow}
                                                  primary={t(
                                                    "ASSIGNQRTOPROMOTER",
                                                  )}
                                                />
                                              </MenuItem>
                                            )}
                                            {props?.sendNotification && (
                                              <MenuItem>
                                                <ListItemText
                                                  onClick={pushNotification}
                                                  primary={t(
                                                    "SENDNOTIFICATION",
                                                  )}
                                                />
                                              </MenuItem>
                                            )}
                                            <MenuItem
                                              onClick={() => {
                                                setSelected([]);
                                                setSelectedQr([]);
                                                closeSelectedProductsMenu();
                                              }}
                                            >
                                              {/* <ListItemIcon className="min-w-40">
                                              <Icon>delete</Icon>
                                            </ListItemIcon> */}
                                              <ListItemText
                                                // onClick={onDeleteRow}
                                                primary={t("CANCEL")}
                                              />
                                            </MenuItem>
                                          </MenuList>
                                        </Menu>
                                      </div>
                                    </React.Fragment>
                                  )}
                                </React.Fragment>
                              )}
                            </TableCell>
                          </React.Fragment>
                        )}

                        <TableCell className="p-4 md:p-4 text-center">
                          Sr. No.
                        </TableCell>
                        {tableCols.map((row, key) => {
                          return (
                            <React.Fragment key={key}>
                              {row.showInTable && (
                                <React.Fragment>
                                  <TableCell
                                    className="p-4 md:p-4"
                                    key={key}
                                    align={row.align}
                                    padding={
                                      row.disablePadding ? "none" : "default"
                                    }
                                    sortDirection={
                                      order.id === row.id
                                        ? order.direction
                                        : false
                                    }
                                  >
                                    {/* {row.sort && ( */}
                                    <Tooltip
                                      key={key}
                                      title="Sort"
                                      placement={
                                        row.align === "right"
                                          ? "bottom-end"
                                          : "bottom-start"
                                      }
                                      enterDelay={300}
                                    >
                                      <TableSortLabel
                                        key={row.id}
                                        active={order.id === row.id}
                                        direction={
                                          order.direction
                                            ? order.direction
                                            : "asc"
                                        }
                                        onClick={() =>
                                          createSortHandler(row.id)
                                        }
                                      >
                                        {row.label}
                                      </TableSortLabel>
                                    </Tooltip>
                                    {/* )} */}
                                  </TableCell>
                                </React.Fragment>
                              )}
                            </React.Fragment>
                          );
                        }, this)}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {!loading && (
                        <React.Fragment>
                          {data?.data?.length > 0 && (
                            <React.Fragment>
                              {data?.data?.map((n, key) => {
                                const isSelected =
                                  selected.indexOf(n.id) !== -1;
                                const num = key + 1;
                                const sr_no = rowsPerPage * page + num;

                                return (
                                  <React.Fragment key={key}>
                                    <TableRow
                                      className={`h-64 ${
                                        key % 2 === 0
                                          ? "bg-gray-50"
                                          : "bg-gray-200"
                                      }`}
                                      hover
                                      role="checkbox"
                                      aria-checked={isSelected}
                                      tabIndex={-1}
                                      key={key}
                                      selected={isSelected}
                                    >
                                      {isCheckbox &&
                                        (n.is_default ? (
                                          n.is_default === 0 ? (
                                            <React.Fragment>
                                              <TableCell
                                                className="w-40 text-center md:w-64"
                                                padding="none"
                                              >
                                                <Checkbox
                                                  checked={isSelected}
                                                  onClick={(event) =>
                                                    event.stopPropagation()
                                                  }
                                                  onChange={(event) =>
                                                    handleCheck(event, n.id)
                                                  }
                                                />
                                              </TableCell>
                                            </React.Fragment>
                                          ) : (
                                            <React.Fragment>
                                              <TableCell
                                                className="w-40 text-center md:w-64"
                                                padding="none"
                                              ></TableCell>
                                            </React.Fragment>
                                          )
                                        ) : (
                                          <React.Fragment>
                                            <TableCell
                                              className="w-40 text-center md:w-64"
                                              padding="none"
                                            >
                                              <Checkbox
                                                checked={isSelected}
                                                onClick={(event) =>
                                                  event.stopPropagation()
                                                }
                                                onChange={(event) =>
                                                  handleCheck(event, n.id)
                                                }
                                              />
                                            </TableCell>
                                          </React.Fragment>
                                        ))}

                                      <TableCell
                                        className="w-40 text-center md:w-64"
                                        padding="none"
                                      >
                                        {sr_no}
                                      </TableCell>

                                      {tableCols.map((col, key) => {
                                        let productsLength = 0;
                                        let name;
                                        let value = "";
                                        if (
                                          col.showInTable === false &&
                                          col.showInTableKey === "hide"
                                        ) {
                                        } else {
                                          name = col.id;
                                          if (name?.indexOf(".") < 0) {
                                            value = n[name];
                                          } else {
                                            let fields = name?.split(".");

                                            if (fields?.length === 2) {
                                              value = n[fields[0]]
                                                ? n[fields[0]][fields[1]]
                                                : "";
                                            } else if (fields?.length === 3) {
                                              if (n[fields[0]]) {
                                                value = n[fields[0]][fields[1]]
                                                  ? n[fields[0]][fields[1]][
                                                      fields[2]
                                                    ]
                                                  : "";
                                              }
                                            }
                                          }
                                        }

                                        if (name) {
                                          if (name.indexOf(".") < 0) {
                                            value = n[name];
                                          } else {
                                            let fields = name.split(".");
                                            if (fields.length === 2) {
                                              value = n[fields[0]]
                                                ? n[fields[0]][fields[1]]
                                                : "";
                                            } else if (fields.length === 3) {
                                              if (n[fields[0]]) {
                                                value = n[fields[0]][fields[1]]
                                                  ? n[fields[0]][fields[1]][
                                                      fields[2]
                                                    ]
                                                  : "";
                                              }
                                            }
                                          }
                                        }
                                        {
                                          /* if (!name.includes('update')) { */
                                        }

                                        if (
                                          name === "callsessions.recording_date"
                                        ) {
                                          let data = name.split(".");
                                          value = n[data[0]][data[1]];
                                        }

                                        if (name === "reward_type") {
                                          if (n[name] === "gift_hamper") {
                                            value = "Gift Hamper";
                                          } else {
                                            value = "Cash";
                                          }
                                        }

                                        if (name === "reward_redeem_type") {
                                          if (n[name] === "flat") {
                                            if (
                                              n["reward_type"] === "gift_hamper"
                                            ) {
                                              value = "";
                                            } else {
                                              value = "Flat Amount";
                                            }
                                          } else {
                                            value = "Percentage";
                                          }
                                        }

                                        if (name === "field.available_for") {
                                          let data = name.split(".");

                                          if (n[data[0]][data[1]] === "both") {
                                            value = "Both";
                                          } else {
                                            if (
                                              n[data[0]][data[1]] ===
                                              "new_customers"
                                            ) {
                                              value = "New Customers";
                                            } else {
                                              value = "Old Customers";
                                            }
                                          }
                                        }
                                        // if (name === 'title') {
                                        // 	if (n[name] === 'single_shot_payment') {
                                        // 		value = 'Single Shot Payment';
                                        // 	}
                                        // }
                                        if (col.isArray) {
                                          var names = n[name].map(function (
                                            item,
                                          ) {
                                            return item["title"];
                                          });
                                          if (names.length > 1) {
                                            value = names.join(", ");
                                          } else {
                                            value = names[0];
                                          }
                                        }
                                        if (col.isLongText) {
                                          let _location = "";
                                          _location =
                                            n?.allowance?.from_city_name +
                                            "-" +
                                            n?.allowance?.to_city_name;
                                          value = _location;
                                        }

                                        if (col.isDefaultName) {
                                          let _name = "";

                                          if (
                                            typeof n[name]?.project_name ===
                                            "undefined"
                                          ) {
                                            _name = n[name]?.name;
                                          } else {
                                            _name = n[name]?.project_name;
                                          }
                                          value = _name;
                                        }

                                        if (col.isTotal) {
                                          let name = col.id;
                                          let value = "";
                                          if (name) {
                                            if (name.indexOf(".") < 0) {
                                              allData.push({
                                                key: name,
                                                value: n[name],
                                              });
                                            } else {
                                              let fields = name.split(".");

                                              if (fields.length === 2) {
                                                allData.push({
                                                  key: name,
                                                  value:
                                                    n[fields[0]] &&
                                                    n[fields[0]][fields[1]],
                                                });
                                              } else if (fields.length === 3) {
                                                allData.push({
                                                  key: name,
                                                  value:
                                                    n[fields[0]] &&
                                                    n[fields[0]][fields[1]][
                                                      fields[2]
                                                    ],
                                                });
                                              }
                                            }
                                          }
                                        }

                                        if (
                                          props.resource.includes(
                                            "offer-list",
                                          ) &&
                                          (name === "term_condition" ||
                                            name === "description")
                                        ) {
                                          value = ReactHtmlParser(n[name]);
                                        }
                                        if (col.id === "is_online_block") {
                                          if (n[col.id] === 1) {
                                            value = "Online Blocked";
                                          } else {
                                            value = "";
                                          }
                                        } else if (
                                          col.id === "is_block_for_emi"
                                        ) {
                                          if (n[col.id] === 1) {
                                            value = "EMI Blocked";
                                          } else {
                                            value = "";
                                          }
                                        } else if (
                                          col.id === "is_block_for_offers"
                                        ) {
                                          if (n[col.id] === 1) {
                                            value = "Offers Blocked";
                                          } else {
                                            value = "";
                                          }
                                        }

                                        if (
                                          typeof col.type !== "undefined" &&
                                          col.type === "offer"
                                        ) {
                                          let name = col.id;
                                          if (name.indexOf(".") < 0) {
                                            allData.push({
                                              key: name,
                                              value: n[name],
                                            });
                                          } else {
                                            let fields = name.split(".");

                                            if (fields.length === 2) {
                                              let data = fields[0].split(" ");
                                              value =
                                                n[data[0]][data[1]][fields[1]];
                                            } else if (fields.length === 3) {
                                              let data = fields[0].split(" ");
                                              value =
                                                n[data[0]][data[1]][fields[1]][
                                                  fields[2]
                                                ];
                                            } else if (fields.length === 4) {
                                              let data = fields[0].split(" ");
                                              value =
                                                n[data[0]][data[1]][fields[1]][
                                                  fields[2]
                                                ][fields[3]];
                                            }
                                          }
                                        }
                                        if (col.id === "is_test_mode") {
                                          if (n[col.id] === 1) {
                                            value = "true";
                                          } else {
                                            value = "false";
                                          }
                                        }
                                        if (col?.vendorStore) {
                                          if (name.indexOf("[0]") < 0) {
                                            value = n?.[name];
                                          } else {
                                            let fields = name?.split("[0]");

                                            if (fields?.length === 2) {
                                              value = n?.[fields?.[0]]
                                                ? n?.[fields?.[0]]?.[0]?.[
                                                    fields?.[1]
                                                  ]
                                                : "";
                                              if (
                                                value?.includes(".mp4") ||
                                                value?.includes(".webm")
                                              ) {
                                                value = n?.["thumbnail_src"];
                                              }

                                              if (col?.product_field) {
                                                const productsLength =
                                                  n?.[fields?.[0]]?.length;
                                                value =
                                                  n?.[fields?.[0]]?.[0]?.product
                                                    ?.name;
                                              }
                                            } else if (fields?.length === 3) {
                                              if (n?.[fields?.[0]]) {
                                                value = n?.[fields?.[0]]?.[
                                                  fields?.[1]
                                                ]
                                                  ? n?.[fields?.[0]]?.[
                                                      fields?.[1]
                                                    ]?.[fields?.[2]]
                                                  : "";
                                              }
                                            }
                                          }
                                        }

                                        if (col?.ad_type) {
                                          if (n?.[col?.id] == "Banners") {
                                            value = "Double Banners";
                                          }
                                        }

                                        if (
                                          name === "action_type" &&
                                          col.isChange
                                        ) {
                                          value = links?.find(
                                            (el) => el?.id === n?.[col?.id],
                                          )?.name;
                                        }
                                        if (name === "amount") {
                                          value = parseFloat(value)?.toFixed(2);
                                        }
                                        if (
                                          name === "created_on" ||
                                          name === "created_at" ||
                                          name === "transaction_date" ||
                                          name === "transactionDate" ||
                                          name === "cheque_date" ||
                                          name === "dob" ||
                                          name === "dom" ||
                                          name === "date"
                                        ) {
                                          if (
                                            name.indexOf(".") < 0 &&
                                            typeof n[name] !== "undefined"
                                          ) {
                                            if (
                                              n[name] !== null &&
                                              n[name].includes(" ")
                                            ) {
                                              value = n[name];
                                            } else {
                                              if (n[name]) {
                                                if (
                                                  moment(
                                                    n[name],
                                                    "DD-MM-YYYY",
                                                    true,
                                                  ).isValid()
                                                ) {
                                                  value = n[name];
                                                } else if (col?.showTime) {
                                                  value = moment(
                                                    n[name],
                                                  ).format(
                                                    "DD-MM-yyyy HH:mm A",
                                                  );
                                                } else {
                                                  value = moment(
                                                    n[name],
                                                  ).format("DD-MM-YYYY");
                                                }
                                              }
                                            }
                                          } else {
                                            let fields = name.split(".");
                                            if (fields.length === 2) {
                                              if (
                                                moment(
                                                  n[fields[0]][fields[1]],
                                                  "DD-MM-YYYY",
                                                  true,
                                                ).isValid()
                                              ) {
                                                value = n[fields[0]]
                                                  ? n[fields[0]][fields[1]]
                                                  : "";
                                              } else {
                                                value = moment(
                                                  n[fields[0]][fields[1]],
                                                ).format("DD-MM-YYYY");
                                              }
                                            }
                                          }
                                        }

                                        if (
                                          props?.isWalletHistory &&
                                          col?.id == "amount"
                                        ) {
                                          value = Number(n[col?.id]) / 100;
                                        }

                                        if (
                                          (!props?.isWalletHistory &&
                                            (col?.id?.includes("budget") ||
                                              col?.id?.includes("amount") ||
                                              col?.id?.includes("cost"))) ||
                                          col?.id == "remaining_budget" ||
                                          col?.id == "sale_due"
                                        ) {
                                          value =
                                            n[col?.id] == null
                                              ? 0
                                              : parseFloat(n[col?.id])?.toFixed(
                                                  2,
                                                );
                                        }

                                        if (col?.formatTitle) {
                                          value = formattedTitle(n[col?.id]);
                                        }

                                        if (
                                          props?.requestAdDesignList &&
                                          col?.id ==
                                            "request_ad_design_paid_amount"
                                        ) {
                                          const paidAmount =
                                            (parseFloat(n?.["final_cost"]) ||
                                              0) -
                                            (parseFloat(
                                              n?.["remaining_amount"],
                                            ) || 0);
                                          value = paidAmount
                                            ? parseFloat(paidAmount)?.toFixed(2)
                                            : 0;
                                        }

                                        if (col?.feedback_list) {
                                          value =
                                            n?.user?.role_name == "vendor"
                                              ? n?.user?.selected_store
                                                  ?.business_name
                                              : n?.user?.name;
                                        }

                                        if (
                                          col?.showBusinessName &&
                                          n?.user?.role_name == "vendor"
                                        ) {
                                          value = n?.user?.business_name;
                                        }

                                        if (
                                          col?.showBusinessName &&
                                          (n?.user?.role_name == "customer" ||
                                            n?.user?.role_name == "agent")
                                        ) {
                                          const parts = [
                                            n?.user?.name,
                                            n?.user?.middle_name,
                                            n?.user?.last_name,
                                          ];
                                          const filteredParts = parts?.filter(
                                            (part) =>
                                              part != undefined &&
                                              part != null &&
                                              part != "",
                                          );
                                          const full = filteredParts
                                            ?.join(" ")
                                            .trim();
                                          value = full;
                                        }

                                        const isService = n?.saleitem?.every(
                                          (item) =>
                                            item?.item_type == "Service",
                                        );

                                        if (
                                          props?.isAdminDeviceList &&
                                          col?.id === "approved"
                                        ) {
                                          value =
                                            n?.[col?.id] === 1
                                              ? "Approved"
                                              : "Unapproved";
                                        }

                                        if (col?.keyIntoLabel) {
                                          value =
                                            commonUtils.convertKeyIntoLabel(
                                              n?.[col?.id],
                                            );
                                        }

                                        if (col?.getFullAddress) {
                                          value =
                                            commonUtils.getFullAddress(value);
                                        }

                                        return (
                                          <React.Fragment key={key}>
                                            {col.showInTable && (
                                              <React.Fragment>
                                                {!col.isAction && (
                                                  <React.Fragment>
                                                    {!col.isExtra && (
                                                      <React.Fragment>
                                                        {!col.isStatus && (
                                                          <React.Fragment>
                                                            {!col.isImageSrc && (
                                                              <React.Fragment>
                                                                {!col.isRedirect && (
                                                                  <React.Fragment>
                                                                    {!col.call_recording && (
                                                                      <React.Fragment>
                                                                        {!col.is_active && (
                                                                          <TableCell
                                                                            key={
                                                                              key
                                                                            }
                                                                            className="p-4 md:p-4"
                                                                            component="th"
                                                                            scope="row"
                                                                          >
                                                                            <div
                                                                              style={{
                                                                                color:
                                                                                  col?.color
                                                                                    ? col?.color
                                                                                    : "",
                                                                              }}
                                                                            >
                                                                              {
                                                                                value
                                                                              }
                                                                            </div>
                                                                            {col?.product_field &&
                                                                              productsLength >
                                                                                1 && (
                                                                                <div className="font-medium">
                                                                                  <span>
                                                                                    {" "}
                                                                                    +
                                                                                    {productsLength -
                                                                                      1}{" "}
                                                                                    more
                                                                                  </span>
                                                                                </div>
                                                                              )}
                                                                          </TableCell>
                                                                        )}
                                                                      </React.Fragment>
                                                                    )}
                                                                  </React.Fragment>
                                                                )}
                                                              </React.Fragment>
                                                            )}

                                                            {col.isRedirect && (
                                                              <React.Fragment>
                                                                <TableCell
                                                                  key={key}
                                                                  className="p-4 cursor-pointer md:p-4"
                                                                  component="th"
                                                                  scope="row"
                                                                  onClick={() =>
                                                                    onAccountRedirect(
                                                                      n,
                                                                      col,
                                                                    )
                                                                  }
                                                                >
                                                                  {value
                                                                    ? value
                                                                    : ""}
                                                                </TableCell>
                                                              </React.Fragment>
                                                            )}

                                                            {col.isImageSrc && (
                                                              <React.Fragment>
                                                                <TableCell
                                                                  key={key}
                                                                  className="p-4 cursor-pointer md:p-4"
                                                                  component="th"
                                                                  scope="row"
                                                                >
                                                                  {value ? (
                                                                    <img
                                                                      src={
                                                                        value
                                                                      }
                                                                      alt=""
                                                                      className="h-[100px] w-[100px] object-contain"
                                                                    />
                                                                  ) : col?.userImage ? (
                                                                    <img
                                                                      src={
                                                                        "assets/icons/user-avatar.png"
                                                                      }
                                                                      alt=""
                                                                      className="h-[50px] w-[50px] object-contain"
                                                                    />
                                                                  ) : (
                                                                    <img
                                                                      src={
                                                                        "assets/images/NoImage.png"
                                                                      }
                                                                      alt=""
                                                                      className="h-[100px] w-[100px] object-contain"
                                                                    />
                                                                  )}
                                                                </TableCell>
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {(col.isStatus ||
                                                      col.is_active) && (
                                                      <React.Fragment>
                                                        <TableCell
                                                          key={key}
                                                          className="p-4 md:p-4"
                                                          component="th"
                                                          scope="row"
                                                        >
                                                          {(value === 1 ||
                                                            value === 0) && (
                                                            <React.Fragment>
                                                              {value === 1
                                                                ? "Active"
                                                                : "InActive"}
                                                            </React.Fragment>
                                                          )}

                                                          {(value === "Y" ||
                                                            value === "N") && (
                                                            <React.Fragment>
                                                              {value === "Y"
                                                                ? "Active"
                                                                : "InActive"}
                                                            </React.Fragment>
                                                          )}
                                                        </TableCell>
                                                      </React.Fragment>
                                                    )}
                                                    {col.isExtra && (
                                                      <React.Fragment>
                                                        <TableCell
                                                          key={key}
                                                          className="p-4 md:p-4"
                                                          component="th"
                                                          scope="row"
                                                        >
                                                          {(value === 1 ||
                                                            value === 0) && (
                                                            <React.Fragment>
                                                              {value === 1
                                                                ? "Yes"
                                                                : "No"}
                                                            </React.Fragment>
                                                          )}
                                                        </TableCell>
                                                      </React.Fragment>
                                                    )}
                                                  </React.Fragment>
                                                )}

                                                {col.isAction && (
                                                  <React.Fragment>
                                                    <TableCell
                                                      key={key}
                                                      className="p-4 md:p-4"
                                                      component="th"
                                                      scope="row"
                                                    >
                                                      <div className="flex items-center justify-start gap-10 w-max">
                                                        {props.editAction && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(n, "edit")
                                                            }
                                                          >
                                                            {props.editAction}
                                                          </slot>
                                                        )}
                                                        {n?.amount > 0 &&
                                                          settleLiability(n)}
                                                        {props.viewAction && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(n, "view")
                                                            }
                                                          >
                                                            {props.viewAction}
                                                          </slot>
                                                        )}
                                                        {props.modalAction && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "modal",
                                                              )
                                                            }
                                                          >
                                                            {props.modalAction}
                                                          </slot>
                                                        )}
                                                        {props.projectLevelModalAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_project_level_commission_update",
                                                              props.permissions,
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "model-project-level",
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.projectLevelModalAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}

                                                        {props?.isAdminDeviceList &&
                                                        n?.approved === 1
                                                          ? null
                                                          : !props?.isPringingRequest &&
                                                            editRole(n)}

                                                        {n?.credit_amount > 0 &&
                                                          settleIncomeAssets(n)}

                                                        {(n?.status ===
                                                          "Pending" ||
                                                          n?.is_public == 0 ||
                                                          n?.verification_status ===
                                                            "Unapproved") &&
                                                          approveAction(n)}

                                                        {(n?.status ===
                                                          "Pending" ||
                                                          n?.is_public == 1) &&
                                                          unApproveAction(n)}

                                                        {(!n?.total_sold ||
                                                          (n?.total_sold &&
                                                            n?.type ==
                                                              "Service")) &&
                                                          deleteProduct(n)}

                                                        {!isService &&
                                                          saleReturn(n)}

                                                        {viewProductDetails(n)}

                                                        {props?.isCompletedSell &&
                                                          n?.is_purchase == 0 &&
                                                          n?.sale_type ==
                                                            "sale" &&
                                                          n?.store_id !=
                                                            user?.data
                                                              ?.selected_store
                                                              ?.id &&
                                                          createPurchase(n)}

                                                        {props?.isCompletedSell &&
                                                          n?.is_purchase == 0 &&
                                                          n?.sale_type ==
                                                            "quick_sale" &&
                                                          createPurchase(n)}

                                                        {props?.isPringingRequest &&
                                                          n?.status !=
                                                            "Cancel" &&
                                                          editRole(n)}

                                                        {rejectAdv(n)}

                                                        {viewAdAnalytics(n)}

                                                        {viewInvoice(n)}

                                                        {deleteTableRow(n)}

                                                        {sendAdPaymetRequest(n)}

                                                        {chatInitiate(n)}

                                                        {props?.downloadStoreQR && (
                                                          <Button
                                                            variant="contained"
                                                            color="secondary"
                                                            size="small"
                                                          >
                                                            <PDFDownloadLink
                                                              document={
                                                                <DownloadStoreQR
                                                                  data={n}
                                                                />
                                                              }
                                                              fileName="qr_template.pdf"
                                                              style={{
                                                                textDecoration:
                                                                  "none",
                                                                color: "white",
                                                              }}
                                                            >
                                                              {({
                                                                blob,
                                                                url,
                                                                loading,
                                                                error,
                                                              }) =>
                                                                loading
                                                                  ? t(
                                                                      "PLEASEWAIT",
                                                                    )
                                                                  : t(
                                                                      "DOWNLOADQR",
                                                                    )
                                                              }
                                                            </PDFDownloadLink>
                                                          </Button>
                                                        )}

                                                        {downloadInvoice(n)}

                                                        {generateEWayBill(n)}

                                                        {generateEInvoice(n)}

                                                        {props?.creditList &&
                                                          props?.requestedAdPayButton && (
                                                            <Button
                                                              variant="contained"
                                                              color="secondary"
                                                              className="ml-2"
                                                              size="small"
                                                              onClick={() =>
                                                                props?.onGetProps(
                                                                  n,
                                                                )
                                                              }
                                                            >
                                                              Record Manually
                                                            </Button>
                                                          )}

                                                        {purchaseReturnAction(
                                                          n,
                                                        )}

                                                        {moreOptions(n)}

                                                        {viewRowData(n)}

                                                        {viewBankDetails(n)}

                                                        {props?.isAdminDeviceList &&
                                                        n?.approved === 0
                                                          ? null
                                                          : deleteRowDataAction(
                                                              n,
                                                            )}

                                                        {businessRowData(n)}
                                                        {editBusinessAction(n)}
                                                        {downloadBusinessAction(
                                                          n,
                                                        )}

                                                        {n?.is_default != 1 &&
                                                          props?.isDeletable && (
                                                            <span className="ml-3">
                                                              <Button
                                                                size="small"
                                                                className="bg-red-500 rounded-md text-white"
                                                                onClick={() => {
                                                                  setRowData(n);
                                                                  setDeleteRowModal(
                                                                    true,
                                                                  );
                                                                }}
                                                              >
                                                                {t("DELETE")}
                                                              </Button>
                                                            </span>
                                                          )}
                                                      </div>

                                                      {props?.partnerPublishAd &&
                                                        n?.remaining_budget <
                                                          1 &&
                                                        n?.postpaid_remaining_budget <
                                                          1 && (
                                                          <Typography className="mt-5 text-center text-sm text-red-600">
                                                            {t("ADSPAUSEDMSG")}
                                                          </Typography>
                                                        )}
                                                    </TableCell>
                                                  </React.Fragment>
                                                )}
                                              </React.Fragment>
                                            )}
                                          </React.Fragment>
                                        );
                                      })}
                                    </TableRow>
                                  </React.Fragment>
                                );
                              })}

                              {props.isTotalRow && (
                                <React.Fragment>
                                  <TableRow className="w-full h-64 " hover>
                                    {isCheckbox && (
                                      <TableCell className="w-40 font-bold text-center md:w-64"></TableCell>
                                    )}
                                    {tableCols.map((col, key) => {
                                      let rowTotal = 0;
                                      return (
                                        <React.Fragment key={key}>
                                          {col.showInTable && (
                                            <React.Fragment>
                                              <TableCell className="w-40 font-bold md:w-64 ">
                                                {allData.map((value) => {
                                                  if (col.isTotal) {
                                                    if (
                                                      col.id === value.key &&
                                                      value.value !== null
                                                    ) {
                                                      rowTotal += parseInt(
                                                        value.value,
                                                      );
                                                    }
                                                  }
                                                })}

                                                <span className="font-light">
                                                  {col.isTotal && "Total:"}{" "}
                                                </span>
                                                {col.isTotal && "₹" + rowTotal}
                                              </TableCell>
                                            </React.Fragment>
                                          )}
                                        </React.Fragment>
                                      );
                                    })}
                                  </TableRow>
                                </React.Fragment>
                              )}
                            </React.Fragment>
                          )}
                        </React.Fragment>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </FuseScrollbars>
        </Card>
      </FuseScrollbars>
      {data?.data?.length > 0 && (
        <React.Fragment>
          <TablePagination
            className="flex-shrink-0 border-t-1 "
            component="div"
            count={data.total ? data.total : 25}
            rowsPerPage={data.per_page === 25 ? 25 : rowsPerPage}
            page={data.current_page - 1}
            backIconButtonProps={{
              "aria-label": t("PREVIOUSPAGE"),
            }}
            nextIconButtonProps={{
              "aria-label": t("NEXTPAGE"),
            }}
            rowsPerPageOptions={
              props?.rowsPerPage ? props?.rowsPerPage : [5, 10, 15, 25, 50, 100]
            }
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </React.Fragment>
      )}
    </div>
  );
}

export default withRouter(ListTable);
