import { SelectFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import FuseLoading from "@fuse/core/FuseLoading";
// import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';
import FuseScrollbars from "@fuse/core/FuseScrollbars";
import { useForm } from "@fuse/hooks";
import store from "app/store";
import { showMessage } from "app/store/fuse/messageSlice";
import clsx from "clsx";
import Formsy from "formsy-react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import ReactHtmlParser from "react-html-parser";
import { useHistory } from "react-router";
import withRouter from "@fuse/core/withRouter";
import TableDropDown from "../tabledropdown/TableDropDown";
import TableFilter from "./TableFilter";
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
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  MenuList,
  TableSortLabel,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import ApiService from "src/app/services/apiService";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import AppConfig from "src/utils/appConfig";
import commonUtils from "src/utils/commonUtils";
import permissionUtils from "src/utils/permissionUtils";
import { globalSearchService } from "src/utils/subscribe";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { TablePagination } from "@mui/material";
function ListTable(props) {
  // const dispatch = useDispatch();

  // const useStyles = makeStyles(theme => ({
  // 	actionsButtonWrapper: {
  // 		background: theme.palette.background.paper
  // 	}
  // }));
  const history = useHistory();
  const [loadingMain, setLoadingMain] = useState(true);
  const [loading, setLoading] = useState(true);
  const [pdfCols, setPdfCols] = useState([]);
  const [pdfData, setPdfData] = useState([]);
  const [tableObjectCols, setTableObjectCols] = useState(null);
  const [openDeleteModal, setDeleteModal] = React.useState(false);
  const [openNotificationModal, setNotificationModal] = React.useState(false);
  const [openPdfModal, setPdfModal] = React.useState(false);
  const [selected, setSelected] = useState([]);
  const [isShowPageDropdown, setPageDropdown] = useState(false);
  const [isShowFilter, showFilter] = useState(false);
  const [hideExport, setHideExport] = useState(false);
  const [pdfPage, setPdfPage] = useState([]);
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
  let myTabelRef = useRef();
  const { form, handleChange, setForm } = useForm({});
  const [data, setData] = useState([]);
  const [query, setQuery] = useState({
    rowsPerPage: 25,
    sortBy: "",
    descending: false,
    page: 1,
    totalItems: 0,
    query: "",
    transaction_type: "",
    payment_mode: "",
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

  const [order, setOrder] = useState({
    direction: "asc",
    id: null,
  });

  const createSortHandler = (property) => (event) => {
    // props.onRequestSort(event, property);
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
          (params.user ? params?.user?.id : params.user_id)
      );
    } else if (
      col.label.search("Agent") === 0 ||
      col.label.search("IBP") === 0
    ) {
      history.push(
        "/apps/ibps/ibps-view/" +
          (params.user ? params?.user?.id : params.user_id)
      );
    } else if (col.label.search("Sponser") === 0) {
      history.push("/apps/customers/customer-view/" + params?.id);
    }
  }

  const applyFilter = (childData) => {
    getTableData(
      1,
      query.rowsPerPage ? query.rowsPerPage : 25,
      query.sortBy ? query.sortBy : "",
      query.descending ? query.descending : "",
      childData
    );
  };

  const clearFilter = (childData) => {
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
    filter = null
  ) => {
    setLoading(true);
    let _query = query;
    _query.page = page;
    _query.rowsPerPage = rowsPerPage ? rowsPerPage : 25;
    _query.sortBy = sortBy ? sortBy : "";
    _query.descending = descending ? descending : false;
    _query.query = null;
    _query.from = filter ? filter.from : "";
    _query.to = filter ? filter.to : "";
    _query.payment_mode = filter ? filter.mode.name : "";
    _query.transaction_type = filter ? filter.paymenttype.name : "";
    setQuery(_query);
    if (props.resource.includes("offer-list")) {
      await ApiService.getOfferProjects(props.resource).then((res) => {
        if (res) {
          setData(res);
          setLoading(false);
          setLoadingMain(false);
        }
      });
    } else {
      await ApiService.getProjects(
        props.resource,
        query,
        props.resourceId ? props.resourceId : ""
      ).then((res) => {
        if (res) {
          setData(res);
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
    filter = null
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
    _query.rowsPerPage = rowsPerPage ? rowsPerPage : 25;
    _query.sortBy = _sortBy ? _sortBy : "";
    _query.descending = descending ? descending : false;
    if (filter?.query?.length > 0) {
      _query.query = filter?.query;
    } else if (
      typeof props.kycStatusPending !== "undefined" &&
      props.kycStatusPending === true
    ) {
      _query.query = [
        {
          field: "kyc_status",
          operators: "like",
          overwrite: false,
          query: "Pending",
          type: "text",
        },
      ];
    }
    _query.from = filter ? filter.from : "";
    _query.to = filter ? filter.to : "";
    _query.type = filter ? filter.type : "";
    _query.transaction_type = filter ? filter.paymenttype?.name : "";
    _query.payment_mode = filter ? filter.mode?.name : "";
    // console.log(filter?.query.length, filter?.paymenttype, _query);

    setQuery(_query);
    setPdfQuery(_query);

    if (props.resource === "admin-user" || props.resource === "admin-user?type=agent") {
      await ApiService.getProjects(
        props.resource,
        props.resourceId ? props.resourceId : ""
      ).then((res) => {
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
              parseInt(res.total) / parseInt(res.per_page)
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
      .catch(error => console.log(error))
      .finally(() => {
          setLoading(false);
          setLoadingMain(false);
      })
    } else {
      await ApiService.getProjects(
        props.resource,
        query,
        props.resourceId ? props.resourceId : ""
      ).then((res) => {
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
              parseInt(res.total) / parseInt(res.per_page)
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
      .catch(error => console.log(error))
      .finally(() => {
          setLoading(false);
          setLoadingMain(false);
      })
    }

    // }
  };
  useEffect(()=>{
    if(props?.isCategories){
    getTableData(1);}
  },[props.resource])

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
    if(!props?.isCategories){
    getTableData(1);}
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
    if (props.isRefresh&&!props?.isCategories) {
      getTableData(1);
      props.resetRefresh(false);
    }
  }, [props.isRefresh]);
  let newSelected = [];

  function handleCheck(event, id) {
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
          selected.slice(selectedIndex + 1)
        );
      }
    }
    setSelected(newSelected);
  }

  function onSelectAllClick(event) {
    if (event.target.checked) {
      setSelected(data?.data?.map((n) => n.id));
      return;
    }
    setSelected([]);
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

  const handleModalClose = () => {
    setDeleteModal(false);
  };
  const handleNotificationModalClose = () => {
    setForm({
      title: "",
      message: "",
    });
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
      props.resourceId ? props.resourceId : ""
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
      props.resourceId ? props.resourceId : ""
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
            showMessage({ message: res.message, variant: "success" })
          );
        } else if (res.code === 422) {
          setLoading(false);
          setDeleteModal(false);
          store.dispatch(
            showMessage({ message: res.message, variant: "error" })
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
              showMessage({ message: res.message, variant: "success" })
            );
          } else if (res.code === 422) {
            setLoading(false);
            setDeleteModal(false);
            store.dispatch(
              showMessage({ message: res.message, variant: "error" })
            );
          }
        }
      );
    } else {
      await ApiService.deleteRowData(props.resource, selected).then((res) => {
        if (res.code === 200) {
          getTableData(1);
          setDeleteModal(false);
          setLoading(false);
          store.dispatch(
            showMessage({ message: res.data.message, variant: "success" })
          );
        } else if (res.code === 422) {
          setLoading(false);
          setDeleteModal(false);
          store.dispatch(
            showMessage({ message: res.message, variant: "error" })
          );
        }
      });
    }
  };

  const handleNotificationModalSuccess = async () => {
    setLoading(true);
    let _form = new FormData();

    for (const [key, value] of Object.entries(form)) {
      _form.append(key, value);
    }
    _form.append("role", role);
    if (selected) {
      for (let i = 0; i < selected.length; i++) {
        if (AppConfig.apiUrl.search("staging") > 0) {
          _form.append(`topics[${i}]`, "T_User_ID_" + selected[i]);
        } else {
          _form.append(`topics[${i}]`, "L_User_ID_" + selected[i]);
        }
      }
    }
    await ApiService.pushNotifications(_form).then((res) => {
      if (res.code === 200) {
        setNotificationModal(false);
        setLoading(false);
        setForm("");
      } else if (res.code === 422) {
        setLoading(false);
        setNotificationModal(false);
      }
    });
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
    } else if (type == 'chat') {
      props?.isChat?.props?.children?.props?.onGetProps(rowData)
    } else if (type === "delete-row-data") {
      props.deleteRowDataAction.props.children.props.onGetProps(rowData);
    } else if (type === "edit-role") {
      props.editRoleAction.props.onGetProps(rowData);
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

  const purchasedPlotEnachRegAction = (n) => {
    if (n.enach_reg) {
      return (
        <React.Fragment>
          {props.registryENACHViewAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_customer_plot_purchased_registry_enach_read",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "registry-enach-download")}>
                  {props.registryENACHViewAction}
                </slot>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const showAgreement = (n) => {
    if (n.Agreementsrc) {
      return (
        <React.Fragment>
          {props.agreementAction && (
            <slot onClick={() => onProps(n, "agreement-doc")}>
              {props.agreementAction}
            </slot>
          )}
          {props.downloadAgreementAction && (
            <slot onClick={() => onProps(n, "download-agreement-doc")}>
              {props.downloadAgreementAction}
            </slot>
          )}
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          {props.agreementAction && (
            <slot onClick={() => onProps(n, "agreement-doc")}>
              {props.agreementAction}
            </slot>
          )}
          {props.uploadAction && (
            <slot onClick={() => onProps(n, "upload-modal")}>
              {props.uploadAction}
            </slot>
          )}
        </React.Fragment>
      );
    }
  };

  const purchasedPlotAction = (n) => {
    if (n.Registrysrc) {
      return (
        <React.Fragment>
          {props.plotRegistrySrcAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_customer_plot_purchased_registry_read",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "registry-src-download")}>
                  {props.plotRegistrySrcAction}
                </slot>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const successCheque = (n, value, val1) => {
    if (value !== val1) {
      return (
        <React.Fragment>
          {props.successTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_success",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "success-pay-term")}>
                  {props.successTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.cancelTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_cancel",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "cancel-pay-term")}>
                  {props.cancelTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          {props.successedTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_success",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "successed-pay-term")}>
                  {props.successedTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const bounceSuccess = (n, value, val1, val2) => {
    if (value === val1 && value !== val2) {
      return (
        <React.Fragment>
          {props.successTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_success",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "success-pay-term")}>
                  {props.successTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.bounceTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_bounce",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "bounce-pay-term")}>
                  {props.bounceTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.cancelTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_cancel",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "cancel-pay-term")}>
                  {props.cancelTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.editTermAction && (
            <React.Fragment>
              {/* {hasActionPermission('admin_report_payment_terms_bank_detail', props.permissions) && (
								<slot onClick={() => onProps(n, 'edit-pay-term')}>{props.editTermAction}</slot>
							)} */}
              <slot onClick={() => onProps(n, "edit-pay-term")}>
                {props.editTermAction}
              </slot>
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };
  const cancelSuccess = (n, value, val1, val2) => {
    if (value === val1 && value !== val2) {
      return (
        <React.Fragment>
          {props.cancelledTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_cancel",
                props.permissions
              ) && <slot>{props.cancelledTermAction}</slot>}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const pending = (n, value, val1) => {
    if (value === val1) {
      return (
        <React.Fragment>
          {props.successTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_success",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "success-pay-term")}>
                  {props.successTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.bounceTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_bounce",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "bounce-pay-term")}>
                  {props.bounceTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.cancelTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_cancel",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "cancel-pay-term")}>
                  {props.cancelTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
          {props.editTermAction && (
            <React.Fragment>
              {hasActionPermission(
                "admin_report_payment_terms_bank_detail",
                props.permissions
              ) && (
                <slot onClick={() => onProps(n, "edit-pay-term")}>
                  {props.editTermAction}
                </slot>
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
  };

  const openPdfConfirmModal = (cols, data) => {
    setPdfCols(cols);
    setPdfData(data);

    setPdfModal(true);
  };

  const pushNotification = () => {
    setNotificationModal(true);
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
              : ""
          );
        } else if (item === "remove_plot.payable_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["payable_amount"]
              : ""
          );
        } else if (item === "remove_plot.deduction_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["deduction_amount"]
              : ""
          );
        } else if (item === "project_row_solds.down_payment") {
          temp.push(element["project_row_solds"]["down_payment"]);
        } else if (item === "columnupdate") {
          temp.push(
            element["columnupdate"]
              ? element["columnupdate"]["project_name"]
              : ""
          );
        } else if (item === "customer.applicant_first") {
          temp.push(
            element["customer"] ? element["customer"]["applicant_first"] : ""
          );
        } else if (item === "customer.mobile_no") {
          temp.push(
            element["customer"] ? element["customer"]["mobile_no"] : ""
          );
        } else if (item === "project.name") {
          temp.push(element["project"] ? element["project"]["name"] : "");
        } else if (item === "projects.name") {
          temp.push(element["projects"] ? element["projects"]["name"] : "");
        } else if (item === "projectrow.plot_no") {
          temp.push(
            element["projectrow"] ? element["projectrow"]["plot_no"] : ""
          );
        } else if (item === "customer.name") {
          temp.push(element["customer"] ? element["customer"]["name"] : "");
        } else if (item === "expenses_types.name") {
          temp.push(
            element["expenses_types"] ? element["expenses_types"]["name"] : ""
          );
        } else if (item === "expenses_types.amount") {
          temp.push(
            element["expenses_types"] ? element["expenses_types"]["amount"] : ""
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
              : ""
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
              : ""
          );
        } else if (item === "project_row_sold.plot_no") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["plot_no"]
              : ""
          );
        } else if (item === "project_row_sold.per_sqft_price") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["per_sqft_price"]
              : ""
          );
        } else if (item === "project_row_sold.total_amount") {
          temp.push(
            element["project_row_sold"]
              ? element["project_row_sold"]["total_amount"]
              : ""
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
            element["project_types"] ? element["project_types"]["name"] : ""
          );
        } else if (item === "remove_plot.benefit_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["benefit_amount"]
              : ""
          );
        } else if (item === "remove_plot.paid_amount") {
          temp.push(
            element["remove_plot"] ? element["remove_plot"]["paid_amount"] : ""
          );
        } else if (item === "remove_plot.settled_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["settled_amount"]
              : ""
          );
        } else if (item === "remove_plot.deduction_amount") {
          temp.push(
            element["remove_plot"]
              ? element["remove_plot"]["deduction_amount"]
              : ""
          );
        } else if (item === "remove_plot.remove_date") {
          if (
            moment(
              element["remove_plot"]["remove_date"],
              "DD-MM-YYYY",
              true
            ).isValid()
          ) {
            temp.push(element["remove_plot"]["remove_date"]);
          } else {
            temp.push(
              moment(element["remove_plot"]["remove_date"]).format("DD-MM-yyyy")
            );
          }
        } else if (item === "admin_user.name") {
          temp.push(element["admin_user"] ? element["admin_user"]["name"] : "");
        } else if (item === "assigned_user.name") {
          temp.push(
            element["assigned_user"] ? element["assigned_user"]["name"] : ""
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
              true
            ).isValid()
          ) {
            temp.push(element["user"]["created_date"]);
          } else {
            temp.push(
              moment(element["user"]["created_date"]).format("DD-MM-yyyy")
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
                  moment(element[date[0]][date[1]]).format("DD-MM-yyyy")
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
      }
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

  const editRole = (data) => {
    // if (data?.length > 0) {
    if (data?.is_default !== 1) {
      return (
        <React.Fragment>
          {props.editRoleAction && (
            <React.Fragment>
              {/* {hasActionPermission('admin_users_update', props.permissions) && ( */}
              <slot onClick={() => onProps(data, "edit-role")}>
                {props.editRoleAction}
              </slot>
              {/* )} */}
            </React.Fragment>
          )}
        </React.Fragment>
      );
    }
    // }
    // else {
    // 	if (data?.is_default !== 1) {
    // 		return (
    // 			<React.Fragment>
    // 				{props.editRoleAction && (
    // 					<React.Fragment>
    // 						{hasActionPermission('admin_roles_update', props.permissions) && (
    // 							<slot onClick={() => onProps(data, 'edit-role')}>{props.editRoleAction}</slot>
    // 						)}
    // 					</React.Fragment>
    // 				)}
    // 			</React.Fragment>
    // 		);
    // 	}
    // }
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

  const chatInitiate = (data) => {
    return (
      <React.Fragment>
        {props.isChat && (
          <React.Fragment>
            <slot onClick={() => onProps(data, "chat")}>
              {props.isChat}
            </slot>
          </React.Fragment>
        )}
      </React.Fragment>
    );
  }

  const deleteRowDataAction = (data) => {
    return(<React.Fragment>
      {props.deleteRowDataAction && (
        <React.Fragment>
          <slot onClick={() => 
            onProps(data, "delete-row-data")
          }>
            {props.deleteRowDataAction}
          </slot>
        </React.Fragment>
      )}
    </React.Fragment>);
  };

  const viewDoc = (e) => {
    commonUtils.fileDownload(e);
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
              Send Notification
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
                label="Title"
                value={form.title}
                variant="outlined"
                onChange={handleChange}
              />
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                type="textarea"
                name="message"
                label="Message"
                value={form.message}
                variant="outlined"
                onChange={handleChange}
                isMulti
                multiline
                rows={4}
              />
            </div>
          </Formsy>
        </DialogContent>
        <DialogActions>
          <Button
            className="normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handleNotificationModalClose}
            color="primary"
          >
            Close
          </Button>
          <Button
            onClick={handleNotificationModalSuccess}
            className="normal-case whitespace-no-wrap"
            variant="contained"
            color="secondary"
          >
            Send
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
              Delete Confirmation
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <DialogContentText id="alert-dialog-slide-description">
            Are you sure you want to delete?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            className="normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handleModalClose}
            color="primary"
          >
            Close
          </Button>
          <Button
            onClick={handleModalSuccess}
            className="normal-case whitespace-no-wrap"
            variant="contained"
            color="secondary"
            disabled={loading}
          >
            Delete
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
            className="normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handlePdfModalClose}
            color="primary"
          >
            Close
          </Button>
          <Button
            disabled={hideExport}
            onClick={() => generatePdf(pdfCols, pdfData)}
            className="normal-case whitespace-no-wrap"
            variant="contained"
            color="secondary"
          >
            Export
          </Button>
        </DialogActions>
      </Dialog>
      <FuseScrollbars className="flex-grow overflow-x-auto">
        <Card>
          <FuseScrollbars className="flex-grow overflow-x-auto">
            <CardContent className="p-5">
              {isShowFilter && (
                <React.Fragment>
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
                </React.Fragment>
              )}
              {data?.data?.length > 0 && (
                <React.Fragment>
                  {propsFilter && (
                    <React.Fragment>
                      {/* {!isShowFilter && (
                        <React.Fragment>
                          <Button
                            className="float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                            variant="outlined"
                            color="secondary"
                            onClick={() => showFilter(true)}
                            value="legacy"
                          >
                            Show Filters
                          </Button>
                        </React.Fragment>
                      )} */}
                      {isShowFilter && (
                        <React.Fragment>
                          <Button
                            className="float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                            variant="outlined"
                            color="secondary"
                            onClick={() => showFilter(false)}
                            value="legacy"
                          >
                            Hide Filters
                          </Button>
                        </React.Fragment>
                      )}
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}
              {isChargesOverview && (
                <React.Fragment>
                  {!isShowCharges && (
                    <React.Fragment>
                      <Button
                        className="float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="outlined"
                        color="secondary"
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
                        className="float-left h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="outlined"
                        color="secondary"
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
                        className="float-right h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="contained"
                        color="secondary"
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
                        className="float-right h-32 mx-4 mt-16 mb-16 normal-case whitespace-no-wrap"
                        variant="contained"
                        color="primary"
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
                <Table
                  ref={myTabelRef}
                  stickyHeader
                  className="min-w-xl"
                  aria-labelledby="tableTitle"
                >
                  <TableHead>
                    <TableRow className="h-64">
                      {/* {isCheckbox && (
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
                                checked={selected.length === data?.data?.length}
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
                                          <MenuItem
                                            onClick={() => {
                                              closeSelectedProductsMenu();
                                            }}
                                          >
                                            <ListItemIcon className="min-w-40">
                                              <Icon>delete</Icon>
                                            </ListItemIcon>
                                            <ListItemText
                                              onClick={onDeleteRow}
                                              primary="Delete"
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
                      )} */}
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
                                      direction={order.direction}
                                      onClick={createSortHandler(row.id)}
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
                              const isSelected = selected.indexOf(n.id) !== -1;

                              return (
                                <React.Fragment key={key}>
                                  <TableRow
                                    // className="h-64 cursor-pointer"
                                    className="h-64"
                                    hover
                                    role="checkbox"
                                    aria-checked={isSelected}
                                    tabIndex={-1}
                                    key={key}
                                    selected={isSelected}
                                  >
                                    {/* {isCheckbox &&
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
                                      ))} */}
                                    {tableCols.map((col, key) => {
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
                                          {
                                            // console.log(n[name]);
                                          }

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
                                                  true
                                                ).isValid()
                                              ) {
                                                value = n[name];
                                              } else {
                                                value = moment(n[name]).format(
                                                  "DD-MM-yyyy"
                                                );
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
                                                true
                                              ).isValid()
                                            ) {
                                              value = n[fields[0]]
                                                ? n[fields[0]][fields[1]]
                                                : "";
                                            } else {
                                              value = moment(
                                                n[fields[0]][fields[1]]
                                              ).format("DD-MM-yyyy");
                                            }
                                          }
                                        }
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
                                          item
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
                                        props.resource.includes("offer-list") &&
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
                                      if(col?.vendorStore) {
                                        if (name.indexOf("[0]") < 0) {
                                          value = n[name];
                                         } else {
                                           let fields = name.split("[0]");
                                           
                                           if (fields?.length === 2) {
                                             value = n[fields[0]]
                                             ? n[fields[0]][0][fields[1]]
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
                                       }}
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
                                                                          {value ===
                                                                            "0" ||
                                                                          value ===
                                                                            0
                                                                            ? ""
                                                                            : value}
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
                                                                    col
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
                                                                // onClick={() => onAccountRedirect(n, col)}
                                                              >
                                                                {value ? (
                                                                  <Visibility
                                                                    id="view"
                                                                    onClick={() =>
                                                                      viewDoc(
                                                                        value
                                                                      )
                                                                    }
                                                                    className="mx-6 cursor-pointer"
                                                                  />
                                                                ) : (
                                                                  " "
                                                                )}
                                                              </TableCell>
                                                            </React.Fragment>
                                                          )}

                                                          {/* {col.isImageSrc &&
																														(value ? (
																															<Visibility
																																id="view"
																																onClick={() => viewDoc(value)}
																																className="ml-6 cursor-pointer"
																															/>
																														) : (
																															'hii'
																														))} */}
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

                                              {col.id ===
                                                "callsessions.call_recording" && (
                                                <React.Fragment>
                                                  <TableCell
                                                    key={key}
                                                    className="p-4 cursor-pointer md:p-4"
                                                    component="th"
                                                    scope="row"
                                                    // onClick={() => onAccountRedirect(n, col)}
                                                  >
                                                    {value &&
                                                      props.RecordingAction && (
                                                        <slot
                                                          onClick={() =>
                                                            onProps(
                                                              value,
                                                              "play-recording"
                                                            )
                                                          }
                                                        >
                                                          {
                                                            props.RecordingAction
                                                          }
                                                        </slot>
                                                      )}
                                                  </TableCell>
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
                                                    {props.editAction && (
                                                      <slot
                                                        onClick={() =>
                                                          onProps(n, "edit")
                                                        }
                                                      >
                                                        {props.editAction}
                                                      </slot>
                                                    )}
                                                    {props.editProjectAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-project"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editProjectAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editFestiveOfferAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_festive_offer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-festive-offer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editFestiveOfferAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {props.editYearlyAchievementAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_yearly_achievement_offer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-yearly-achievement"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editYearlyAchievementAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editSingleShotPaymentAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_one_time_payment_offer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-single-shot"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editSingleShotPaymentAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editDiscountVoucherAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_discount_voucher_offer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-discount-voucher"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editDiscountVoucherAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editIBPContestAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_contest_offer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-ibp-contest"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editIBPContestAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editPlotCancelAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_plot_cancel_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-plot-cancel"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editPlotCancelAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editPaidCommissionAction &&
                                                      n.status === "Unpaid" && (
                                                        <React.Fragment>
                                                          {hasActionPermission(
                                                            "paid_commission_update",
                                                            props.permissions
                                                          ) && (
                                                            <slot
                                                              onClick={() =>
                                                                onProps(
                                                                  n,
                                                                  "edit-paid-commission"
                                                                )
                                                              }
                                                            >
                                                              {
                                                                props.editPaidCommissionAction
                                                              }
                                                            </slot>
                                                          )}
                                                        </React.Fragment>
                                                      )}
                                                    {props.editAllowanceAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_allowance_list_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-allowance"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editAllowanceAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editAppContentAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_cms_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-app-content"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editAppContentAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editExpenseAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_cms_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-expense"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editExpenseAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editExpenseTypeListAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_expenses_type_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-expense-type"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editExpenseTypeListAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editAdminFeedbackAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_feedback_questionnaire_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-admin-feedback"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editAdminFeedbackAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.allowedIPEditAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_allowed_ip_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-allowed-ip"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.allowedIPEditAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.projectCommissionAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_level_commission_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "commission-project"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.projectCommissionAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.projectViewAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-project"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.projectViewAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.viewActivityAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_activity_log_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-activities"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.viewActivityAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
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
                                                          onProps(n, "modal")
                                                        }
                                                      >
                                                        {props.modalAction}
                                                      </slot>
                                                    )}
                                                    {props.projectLevelModalAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_level_commission_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-project-level"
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

                                                    {props.projectBonusLevelModalAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_bonus_commission_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-project-bonus-level"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.projectBonusLevelModalAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.projectTypeModalAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_type_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-project-type"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.projectTypeModalAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.modalCityAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_city_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-city"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalCityAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.modalDemandNoticeAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_demand_notice_view",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-demand-notice"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalDemandNoticeAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.modalAppContentTypeAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_app_content_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-app-content-type"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalAppContentTypeAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.modalBannerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_banners_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-banner"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalBannerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.modalStateAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_state_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-state"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalStateAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {typeof n.offer !==
                                                      "undefined" &&
                                                      n.offer[0]
                                                        ?.reward_type !==
                                                        "cash" &&
                                                      n.status === "Winner" &&
                                                      props.IBPGiftStatusAction && (
                                                        <React.Fragment>
                                                          {/* {hasActionPermission(
																														'admin_setting_state_update',
																														props.permissions
																													) && ( */}
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "ibp-gift-status"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.IBPGiftStatusAction
                                                            }
                                                          </slot>
                                                          {/* )} */}
                                                        </React.Fragment>
                                                      )}
                                                    {props.modalConfigAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_config_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-config"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.modalConfigAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.virtualColumnModalAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_virtual_column_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "model-virtual-column"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.virtualColumnModalAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editIBPAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_agent_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-ibp"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editIBPAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editProspectIBPAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_project_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-prospect-ibp"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editProspectIBPAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.viewIBPAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_agent_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-ibp"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.viewIBPAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.callIBPAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_ibp_call",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "call-ibp"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.callIBPAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.callProspectIBPAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_prospect_ibp_call",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "call-ibp"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.callProspectIBPAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.agentTreeAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_ibp_tree",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "agent-tree"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.agentTreeAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.viewCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.viewCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {props.editCompanyAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-company"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editCompanyAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {props.paymentGatewayAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-payment-gateway"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.paymentGatewayAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.clearCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_login_attempts_clear",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "clear-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.clearCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.callCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_call",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "call-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.callCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.callProspectCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_prospect_customer_call",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "call-prospect-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.callProspectCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.viewLeadCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "lead_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-lead-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.viewLeadCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editLeadCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "lead_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-lead-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editLeadCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.editProspectCustomerAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_prospect_update",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "edit-prospect-customer"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.editProspectCustomerAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.plotCommissionViewAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_report_plot_commission_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "view-plot-commission"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.plotCommissionViewAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.customerBookPlotAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "customer_plot_book_create",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "book-plot"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.customerBookPlotAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.prospectCustomerBookPlotAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_prospect_book_plot",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "prospect-book-plot"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.prospectCustomerBookPlotAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}

                                                    {editRole(n)}

                                                    {chatInitiate(n)}

                                                    <span className="ml-3">
                                                      {viewRowData(n)}
                                                    </span>

                                                    <span className="ml-3">
                                                      {deleteRowDataAction(n)}
                                                    </span>

                                                    {value?.enach_reg && (
                                                      <React.Fragment>
                                                        {props.registerEnachAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_report_sale_read_resgistry_download",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "plot-register-enach"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.registerEnachAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {n.project_row_sold
                                                      ?.enach_token
                                                      ? props.saleEnachDetailsAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_customer_sale_registry_read",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "sale-registry-enach"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.saleEnachDetailsAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )
                                                      : n.project_row_sold
                                                          ?.enach_reg && (
                                                          <React.Fragment>
                                                            {props.registerSaleEnachAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_report_sale_read_resgistry_download",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "sale-register-enach"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.registerSaleEnachAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                    {props.actionType ===
                                                      "invoiceDownload" && (
                                                      <React.Fragment>
                                                        {value ===
                                                          "Success" && (
                                                          <React.Fragment>
                                                            {props.downloadInvoiceAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_customer_payment_term_download",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "download-invoice-src"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.downloadInvoiceAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {value && (
                                                      <React.Fragment>
                                                        {props.downloadableAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_report_registry_download",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "download-registry-src"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.downloadableAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "ibpCommission" && (
                                                      <React.Fragment>
                                                        {value === "Paid" && (
                                                          <React.Fragment>
                                                            {props.paidCommissionAction && (
                                                              <slot>
                                                                {
                                                                  props.paidCommissionAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "reactivatePlot" && (
                                                      <React.Fragment>
                                                        {props.reactivatePlotAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_customer_plot_reactivate_read",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "plot-reactivate"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.reactivatePlotAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.uploadOldDocumentAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_plot_swap_read",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "old-document-upload"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.uploadOldDocumentAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.customerReceiptDownloadAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_customer_previos_receipt_download",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "customer-receipt-download"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.customerReceiptDownloadAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "customerPurchasedPlot" && (
                                                      <React.Fragment>
                                                        {n.Agreementsrc &&
                                                          props.plotAgreementSrcAction && (
                                                            <React.Fragment>
                                                              {hasActionPermission(
                                                                "admin_customer_plot_purchased_agreement_download",
                                                                props.permissions
                                                              ) && (
                                                                <slot
                                                                  onClick={() =>
                                                                    onProps(
                                                                      n,
                                                                      "agreement-src-download"
                                                                    )
                                                                  }
                                                                >
                                                                  {
                                                                    props.plotAgreementSrcAction
                                                                  }
                                                                </slot>
                                                              )}
                                                            </React.Fragment>
                                                          )}
                                                        {props.plotEnachDetailsAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_customer_plot_purchased_registry_read",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "registry-enach"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.plotEnachDetailsAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}

                                                        {purchasedPlotAction(n)}
                                                        {props.registryModalAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_customer_plot_purchased_registry_read",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "registry-modal"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.registryModalAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}

                                                        {props.plotSwappingAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_customer_plot_swap_read",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "plot-swapping"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.plotSwappingAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}

                                                        {n.possessionsrc === ""
                                                          ? props.possessionLetterAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_customer_plot_swap_read",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "possession-letter"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.possessionLetterAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )
                                                          : props.downloadPossessionLetter && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_customer_plot_swap_read",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "download-possession-letter"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.downloadPossessionLetter
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                        {purchasedPlotEnachRegAction(
                                                          n
                                                        )}

                                                        {n.Olddocumentsrc &&
                                                          props.plotAgreemenetDownload && (
                                                            <React.Fragment>
                                                              {hasActionPermission(
                                                                "admin_customer_plot_purchased_agreement_download",
                                                                props.permissions
                                                              ) && (
                                                                <slot
                                                                  onClick={() =>
                                                                    onProps(
                                                                      n,
                                                                      "plot-agreement-src-download"
                                                                    )
                                                                  }
                                                                >
                                                                  {
                                                                    props.plotAgreemenetDownload
                                                                  }
                                                                </slot>
                                                              )}
                                                            </React.Fragment>
                                                          )}

                                                        {props.deletePlotAction && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "plot-delete"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.deletePlotAction
                                                            }
                                                          </slot>
                                                        )}
                                                        {console.log(n)}
                                                        {n.discount_coupon !==
                                                          null &&
                                                          n.discount_coupon
                                                            .type ===
                                                            "festive_seasons" &&
                                                          n.discount_coupon
                                                            .reward_type ===
                                                            "gift_hamper" &&
                                                          props.giftDeliveryStatus &&
                                                          hasActionPermission(
                                                            "admin_gift_status",
                                                            props.permissions
                                                          ) && (
                                                            <slot
                                                              onClick={() =>
                                                                onProps(
                                                                  n,
                                                                  "gift-status"
                                                                )
                                                              }
                                                            >
                                                              {
                                                                props.giftDeliveryStatus
                                                              }
                                                            </slot>
                                                          )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "customerAgreementDetails" && (
                                                      <React.Fragment>
                                                        {showAgreement(n)}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "monthlyPayTerm" && (
                                                      <React.Fragment>
                                                        {value ===
                                                          "Success" && (
                                                          <React.Fragment>
                                                            {props.successedTermAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_report_payment_terms_success",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "successed-pay-term"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.successedTermAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                        {bounceSuccess(
                                                          n,
                                                          value,
                                                          "Bounce",
                                                          "Success"
                                                        )}
                                                        {cancelSuccess(
                                                          n,
                                                          value,
                                                          "Cancel",
                                                          "Success"
                                                        )}
                                                        {pending(
                                                          n,
                                                          value,
                                                          "Pending"
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "voucher" && (
                                                      <React.Fragment>
                                                        {successCheque(
                                                          n,
                                                          value,
                                                          "Success"
                                                        )}
                                                        {/* {bounceSuccess(n, value, 'Bounce', 'Success')}
																										{cancelSuccess(n, value, 'Cancel', 'Success')}
																										{pending(n, value, 'Pending')} */}
                                                      </React.Fragment>
                                                    )}
                                                    {props.allowanceAcceptPriceAction && (
                                                      <React.Fragment>
                                                        {hasActionPermission(
                                                          "admin_setting_allowance_request_accept",
                                                          props.permissions
                                                        ) && (
                                                          <slot
                                                            onClick={() =>
                                                              onProps(
                                                                n,
                                                                "accept_price_allowance"
                                                              )
                                                            }
                                                          >
                                                            {
                                                              props.allowanceAcceptPriceAction
                                                            }
                                                          </slot>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {(props.actionType ===
                                                      "plotPriceRequest" ||
                                                      props.actionType ===
                                                        "offerUpdateRequest") && (
                                                      <React.Fragment>
                                                        {value !== "Accept" && (
                                                          <React.Fragment>
                                                            {props.acceptPriceAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_plot_price_update_accept",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "accept_price"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.acceptPriceAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                            {props.rejectPriceAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_plot_price_update_reject",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "reject_price"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.rejectPriceAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {props.actionType ===
                                                      "allowanceRequest" && (
                                                      <React.Fragment>
                                                        {value ===
                                                          "Pending" && (
                                                          <React.Fragment>
                                                            {props.allowanceRejectPriceAction && (
                                                              <React.Fragment>
                                                                {hasActionPermission(
                                                                  "admin_setting_allowance_request_reject",
                                                                  props.permissions
                                                                ) && (
                                                                  <slot
                                                                    onClick={() =>
                                                                      onProps(
                                                                        n,
                                                                        "reject_price_allowance"
                                                                      )
                                                                    }
                                                                  >
                                                                    {
                                                                      props.allowanceRejectPriceAction
                                                                    }
                                                                  </slot>
                                                                )}
                                                              </React.Fragment>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {value !== "Sold" && (
                                                      <React.Fragment>
                                                        {props.projectPlotModalAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_project_plot_update",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "project_plot_update"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.projectPlotModalAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {value === "Sold" && (
                                                      <React.Fragment>
                                                        {props.projectPlotViewAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_project_plot_update",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "project_plot_view"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.projectPlotViewAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
                                                    )}
                                                    {value === "Unsold" && (
                                                      <React.Fragment>
                                                        {props.projectPlotDeleteAction && (
                                                          <React.Fragment>
                                                            {hasActionPermission(
                                                              "admin_project_plot_update",
                                                              props.permissions
                                                            ) && (
                                                              <slot
                                                                onClick={() =>
                                                                  onProps(
                                                                    n,
                                                                    "project_plot_delete"
                                                                  )
                                                                }
                                                              >
                                                                {
                                                                  props.projectPlotDeleteAction
                                                                }
                                                              </slot>
                                                            )}
                                                          </React.Fragment>
                                                        )}
                                                      </React.Fragment>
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
                                                      value.value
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
              )}
            </CardContent>
          </FuseScrollbars>
        </Card>
      </FuseScrollbars>
      {data?.data?.length > 0 && (
        <React.Fragment>
          <TablePagination
            className="flex-shrink-0 border-t-1"
            component="div"
            count={data.total ? data.total : 25}
            rowsPerPage={data.per_page === 25 ? 25 : rowsPerPage}
            page={data.current_page - 1}
            backIconButtonProps={{
              "aria-label": "Previous Page",
            }}
            nextIconButtonProps={{
              "aria-label": "Next Page",
            }}
            rowsPerPageOptions={[5, 10, 15, 25, 50, 100]}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </React.Fragment>
      )}
    </div>
  );
}

export default withRouter(ListTable);
