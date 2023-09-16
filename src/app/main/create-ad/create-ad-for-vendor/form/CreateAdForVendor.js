import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useForm } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import { yupResolver } from "@hookform/resolvers/yup";
import { CreateAdForVendorSchema } from "../schema";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import PaymentDialog from "../steps/PaymentDialog";
import BasicInformation from "../steps/BasicInformation";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import AddOns from "../steps/AddOns";
import Preview from "../steps/Preview";
import RepeatAds from "../steps/RepeatAds";
import { defaultValues } from "./defaultValues";
import dayjs from "dayjs";

const steps = [
  "Basic Information",
  "Advertisement Filters",
  "Repeat Ads (Optional)",
  "Select Add Ons (Optional)",
  "Preview",
];

const meta_options = ['occupation', 'income_group', 'religion', 'gender', 'interests']

function CreateAdForVendor() {
  const navigate = useNavigate();
  const { vendor_ad_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [adStatus, setAdStatus] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [vendorOptions, setVendorOptions] = useState([]);
  const [banners, setBanners] = useState([]);
  const [selectedGender, setSelectedGender] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [adData, setAdData] = useState(null);
  const [metaData, setMetaData] = useState({
    interests: [],
    religion: [],
    gender: [],
    occupation: [],
    income_group: [],
  })
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: defaultValues,
    resolver: yupResolver(CreateAdForVendorSchema),
  });

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setValue("active_step", activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setValue("active_step", activeStep - 1);
  };

  const getAdvertisementType = (type) => {
    apiService.getAdvertisementType().then(res => {
      if (res?.code == 200) {
        const adTypeData = res?.data?.find(item => item?.name == type && item?.minimum_amount)
        setValue('minimum_amount', parseInt(adTypeData?.minimum_amount))
      }
    })
      .catch(error => console.log(error))
  }

  const getVendorData = () => {
    setLoading(true);
    apiService
      .getVendorList()
      .then((res) => {
        if (res?.data?.code == 200) {
          const temp = [];
          res?.data?.data?.map((item) => {
            temp.push({
              id: item?.id,
              label: item?.name,
              wallet_balance: res?.data?.wallet_balance,
            });
          });
          setVendorOptions(temp);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getAdvertisementDetails = () => {
    setLoading(true);
    apiService
      .getAdvertisementById(vendor_ad_id)
      .then((res) => {
        if (!res?.data) {
          setNoDataFound(true);
        }
        setAdData(res?.data);
        setAdStatus(res?.data?.status);
        setValue("store_id", {
          id: res?.data?.store?.id,
          label: res?.data?.store?.business_name,
        });
        setValue("ad_type", {
          id: res?.data?.ad_type,
          label: res?.data?.ad_type,
        });
        getAdvertisementType(res?.data?.ad_type)
        setValue("vendor_id", {
          id: res?.data?.vendor?.id,
          label: res?.data?.vendor?.name,
        });
        setValue("campaign_name", res?.data?.campaign_name);
        setValue("campaign_description", res?.data?.campaign_description || "");
        setValue("captions", res?.data?.captions || "");
        const tempBanners = [];
        res?.data?.images?.map((item) => {
          tempBanners.push({
            banner_id: item?.id,
            url: item?.image_src,
            primary_key: item?.id,
          });
        });
        setBanners(tempBanners);
        setValue("banners", tempBanners);
        setValue("total_budget", res?.data?.total_budget);
        const tempLocations = [];
        res?.data?.location?.map((item) => {
          let concatenatedString = "";
          for (const key in item) {
            if (
              key !== "id" &&
              key !== "advertisement_id" &&
              key !== "updated_at" &&
              key !== "created_at" &&
              item[key] !== null
            ) {
              concatenatedString += item[key] + " ";
            }
          }
          tempLocations.push({
            id: item?.id,
            label: concatenatedString,
            values: item,
          });
        });
        setValue("selected_locations", tempLocations);

        const tempGender = [];
        res?.data?.genders?.map((item) => {
          tempGender.push({
            id: item?.gender,
            primary_key: item?.id,
            isSelected: true,
          });
        });
        setSelectedGender(tempGender);

        const tempOccupation = [];
        res?.data?.occupations?.map((item) => {
          tempOccupation.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("occupation", tempOccupation);

        const tempIncome = [];
        res?.data?.income_groups?.map((item) => {
          tempIncome.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("income_group", tempIncome);

        const tempReligion = [];
        res?.data?.religions?.map((item) => {
          tempReligion.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("religion", tempReligion);

        const tempInterest = [];
        res?.data?.interests?.map((item) => {
          tempInterest.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("interest", tempInterest);
        setValue("postpaid_budget", res?.data?.postpaid_budget);

        const prepaid_commission_per = res?.data?.ads_commission?.find(
          (item) => item?.ads_type == "Prepaid"
        );
        if (prepaid_commission_per?.commission_percentage) {
          const parsedPrepaidComm = JSON.parse(
            prepaid_commission_per?.commission_percentage
          );
          setValue("commission", parsedPrepaidComm?.commission_per_view);
          setValue(
            "customer_commission",
            parsedPrepaidComm?.customer_commission
          );
          setValue("agent_fee", parsedPrepaidComm?.agent_fee);
          setValue("admin_fee", parsedPrepaidComm?.admin_fee);
          setValue("prepaid_comm_primary_key", prepaid_commission_per?.id);
        }

        if (res?.data?.view_limit) {
          setValue("showEarnCommission", true);
          setValue("view_limit", res?.data?.view_limit);
        }

        if (res?.data?.start_date) {
          setValue("start_date", dayjs(res?.data?.start_date));
        }

        if (res?.data?.end_date) {
          setValue("total_days", res?.data?.ads_view_per_day);
          setValue("max_day_type", "date");
          setValue("end_date", dayjs(res?.data?.end_date));
        }

        if (res?.data?.total_days) {
          setValue("total_days", res?.data?.total_days);
        }

        const vote_data = res?.data?.ads_commission?.find(
          (item) => item?.action_type == "vote"
        );
        if (vote_data?.action_type) {
          setValue("isVote", true);
          setValue("isVote_primary_key", vote_data?.id);
        }

        const view_ad = res?.data?.ads_commission?.find(
          (item) => item?.action_type == "view" && item?.ads_type == "Postpaid"
        );
        setValue("view_ad.qty", view_ad?.quantity || 0);
        setValue("view_ad.amount", view_ad?.amount || 0);
        setValue("view_ad.primary_key", view_ad?.id || "");

        const view_ad_prepaid = res?.data?.ads_commission?.find(item => {
          return item?.action_type == 'view' && item?.ads_type == 'Prepaid'
        })
        setValue("view_ad_prepaid_primary_key", view_ad_prepaid?.id)

        if (view_ad?.commission_percentage) {
          const parsed_view_com = JSON.parse(view_ad?.commission_percentage);
          setValue("view_ad.rate", parsed_view_com?.commission_per_view);
          setValue("view_ad.admin_fee", parsed_view_com?.admin_fee);
          setValue("view_ad.agent_fee", parsed_view_com?.agent_fee);
          setValue(
            "view_ad.customer_commission",
            parsed_view_com?.customer_commission
          );
        }

        const share_ad = res?.data?.ads_commission?.find(
          (item) => item?.action_type == "share"
        );
        setValue("share_ad.qty", share_ad?.quantity || 0);
        setValue("share_ad.amount", share_ad?.amount || 0);
        setValue("share_ad.primary_key", share_ad?.id || "");
        if (share_ad?.commission_percentage) {
          const parsed_share_com = JSON.parse(share_ad?.commission_percentage);
          setValue("share_ad.rate", parsed_share_com?.commission_per_view);
          setValue("share_ad.admin_fee", parsed_share_com?.admin_fee);
          setValue("share_ad.agent_fee", parsed_share_com?.agent_fee);
          setValue(
            "share_ad.customer_commission",
            parsed_share_com?.customer_commission
          );
        }

        const action_one = res?.data?.ads_commission?.find(
          (item) =>
            item?.type == "install_app" ||
            item?.type == "subscribe" ||
            item?.type == "visit_website" ||
            item?.type == "buy_now"
        );
        setValue("action_one.type", action_one?.type);
        setValue("action_one.qty", action_one?.quantity || 0);
        setValue("action_one.amount", action_one?.amount || 0);
        setValue("action_one.link", action_one?.link || "");
        setValue("action_one.primary_key", action_one?.id || "");
        if (action_one?.commission_percentage) {
          const parsed_action_one_com = JSON.parse(
            action_one?.commission_percentage
          );
          setValue(
            "action_one.rate",
            parsed_action_one_com?.commission_per_view
          );
          setValue("action_one.admin_fee", parsed_action_one_com?.admin_fee);
          setValue("action_one.agent_fee", parsed_action_one_com?.agent_fee);
          setValue(
            "action_one.customer_commission",
            parsed_action_one_com?.customer_commission
          );
        }

        const action_two = res?.data?.ads_commission?.find(
          (item) =>
            item?.type == "follow_twitter" || item?.type == "follow_linkedin"
        );
        setValue("action_two.type", action_two?.type);
        setValue("action_two.qty", action_two?.quantity || 0);
        setValue("action_two.amount", action_two?.amount || 0);
        setValue("action_two.link", action_two?.link || "");
        setValue("action_two.primary_key", action_two?.id || "");
        if (action_two?.commission_percentage) {
          const parsed_action_two_com = JSON.parse(
            action_two?.commission_percentage
          );
          setValue(
            "action_two.rate",
            parsed_action_two_com?.commission_per_view
          );
          setValue("action_two.admin_fee", parsed_action_two_com?.admin_fee);
          setValue("action_two.agent_fee", parsed_action_two_com?.agent_fee);
          setValue(
            "action_two.customer_commission",
            parsed_action_two_com?.customer_commission
          );
        }

        const action_three = res?.data?.ads_commission?.find(
          (item) => item?.type == "follow_fb" || item?.type == "follow_insta"
        );
        setValue("action_three.type", action_three?.type);
        setValue("action_three.qty", action_three?.quantity || 0);
        setValue("action_three.amount", action_three?.amount || 0);
        setValue("action_three.link", action_three?.link || "");
        setValue("action_three.primary_key", action_three?.id || "");
        if (action_three?.commission_percentage) {
          const parsed_action_three_com = JSON.parse(
            action_three?.commission_percentage
          );
          setValue(
            "action_three.rate",
            parsed_action_three_com?.commission_per_view
          );
          setValue(
            "action_three.admin_fee",
            parsed_action_three_com?.admin_fee
          );
          setValue(
            "action_three.agent_fee",
            parsed_action_three_com?.agent_fee
          );
          setValue(
            "action_three.customer_commission",
            parsed_action_three_com?.customer_commission
          );
        }

        const support_type = res?.data?.ads_commission?.find(
          (item) => item?.type == "call" || item?.type == "chat"
        );
        setValue("support_type", {
          type: support_type?.type,
          primary_key: support_type?.id,
        });
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getMetaCategoryData = async () => {
    setLoading(true)
    try {
      for (const option of meta_options) {
        const res = await apiService.getMetaCategory(option);
        if (res?.data?.status === 200) {
          const temp = []
          res?.data?.data[0]?.childrens?.map(item => {
            temp.push({ id: item?.id, parent_id: item?.parent_id, label: item?.name, childrens: item?.childrens })
          })
          setMetaData(prevData => ({
            ...prevData,
            [option]: temp
          }));
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    getVendorData();
    if (vendor_ad_id) {
      getAdvertisementDetails();
    }
    getMetaCategoryData()
  }, []);

  const getAudience = () => {
    const locations = watch("selected_locations");
    const areas = [];
    const cities = [];
    const states = [];
    const countries = [];

    for (let i = 0; i < locations?.length; i++) {
      if (locations[i]?.values?.area) {
        areas.push(`area[${i}]=${locations[i]?.values.area}&`);
      }
      if (locations[i]?.values?.city) {
        cities.push(`city[${i}]=${locations[i]?.values?.city}&`);
      }
      if (locations[i]?.values?.state) {
        states.push(`state[${i}]=${locations[i]?.values.state}&`);
      }
      if (locations[i]?.values?.country) {
        countries.push(`country[${i}]=${locations[i]?.values.country}&`);
      }
    }

    const combineLocationQry = [...areas, ...cities, ...states, ...countries];

    let genderQry = "";
    for (let i = 0; i < selectedGender?.length; i++) {
      if (selectedGender[i]?.id) {
        genderQry += `gender[${i}]=${selectedGender[i]?.id}&`;
      }
    }

    const selectedOccupations = watch("occupation");
    let occupationQry = "";
    selectedOccupations?.map((item, index) => {
      occupationQry += `occupation[${index}]=${item?.id}&`;
    });

    const selectedIncome = watch("income_group");
    let incomeQry = "";
    selectedIncome?.map((item, index) => {
      incomeQry += `income_group[${index}]=${item?.id}&`;
    });

    const selectedReligion = watch("religion");
    let religionQry = "";
    selectedReligion?.map((item, index) => {
      religionQry += `religion[${index}]=${item?.id}&`;
    });

    const selectedInterest = watch("interest");
    let interestQry = "";
    selectedInterest?.map((item, index) => {
      interestQry += `interests[${index}]=${item?.id}&`;
    });

    let ageQuery = ''
    if (watch("min_age") > 0 && watch("max_age") < 100) {
      ageQuery = `start_age=${watch('min_age')}&end_age=${watch("max_age")}&`
    }

    const query =
      combineLocationQry?.join("") +
      genderQry +
      occupationQry +
      incomeQry +
      religionQry +
      interestQry + ageQuery;

    apiService
      .audienceFilter(query)
      .then((res) => {
        if (res?.data?.status === 200) {
          if (res?.data?.data === 0) {
            store.dispatch(
              showMessage({
                message: "Audience not found with these filters.",
                variant: "warning",
              })
            );
          }
          setValue("viewers", res?.data?.data);
          const total_budget =
            parseFloat(watch("commission")) * res?.data?.data;
          setValue("total_budget", total_budget);
          setValue("user_budget", total_budget)
          setValue("user_view_limit", res?.data?.data)
          if (activeStep == 1 && total_budget < watch('minimum_amount')) {
            setError('total_budget', { message: `Budget should be greater than ${watch("minimum_amount")}` })
          }
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (
      watch("selected_locations") ||
      selectedGender ||
      watch("occupation") ||
      watch("income_group") ||
      watch("religion") ||
      watch("interest")
    ) {
      getAudience();
    }
  }, [
    watch("min_age"),
    watch("max_age"),
    watch("selected_locations"),
    selectedGender,
    watch("occupation"),
    watch("income_group"),
    watch("religion"),
    watch("interest"),
  ]);

  const onSubmit = (data, event) => {
    if (activeStep != 4) {
      handleNext();
    } else {
      setLoading(true);

      const other_platforms = [];
      const view_prepaid_commission = {
        admin_fee: data?.admin_fee,
        agent_fee: data?.agent_fee,
        customer_commission: data?.customer_commission,
        commission_per_view: data?.commission
      }
      const view_prepaid_platform = {
        action: 'view',
        platform_name: data?.ad_type?.id,
        link: '',
        quantity: data?.viewers,
        amount: data?.total_budget,
        ads_type: 'Prepaid',
        commission: data?.commission,
        commission_percentage: JSON.stringify(view_prepaid_commission),
        primary_key: data?.view_ad_prepaid_primary_key,
      }
      other_platforms.push(view_prepaid_platform)

      const view_postpaid_commission = {
        admin_fee: data?.view_ad?.admin_fee,
        agent_fee: data?.view_ad?.agent_fee,
        customer_commission: data?.view_ad?.customer_commission,
        commission_per_view: data?.view_ad?.rate
      }
      const view_postpaid_platform = {
        action: 'view',
        platform_name: data?.ad_type?.id,
        link: '',
        quantity: data?.view_ad?.qty,
        amount: data?.view_ad?.amount,
        ads_type: 'Postpaid',
        commission: data?.commission,
        commission_percentage: JSON.stringify(view_postpaid_commission),
        primary_key: data?.view_ad?.primary_key
      }
      other_platforms.push(view_postpaid_platform)

      const share_commission = {
        admin_fee: data?.share_ad?.admin_fee,
        agent_fee: data?.share_ad?.agent_fee,
        customer_commission: data?.share_ad?.customer_commission,
        commission_per_view: data?.share_ad?.rate
      }
      const share_platform = {
        action: 'share',
        platform_name: data?.ad_type?.id,
        link: '',
        quantity: data?.share_ad?.qty,
        amount: data?.share_ad?.amount,
        ads_type: 'Postpaid',
        commission: data?.share_ad?.rate,
        commission_percentage: JSON.stringify(share_commission),
        primary_key: data?.share_ad?.primary_key
      }
      other_platforms.push(share_platform)

      const support_type_platform = {
        action: data?.support_type?.type,
        platform_name: data?.support_type?.type,
        link: '',
        quantity: 0,
        amount: 0,
        ads_type: 'Postpaid',
        commission: 0,
        commission_percentage: null,
        primary_key: data?.support_type?.primary_key
      }
      other_platforms.push(support_type_platform)

      const action_one_commission = {
        admin_fee: data?.action_one?.admin_fee,
        agent_fee: data?.action_one?.agent_fee,
        customer_commission: data?.action_one?.customer_commission,
        commission_per_view: data?.action_one?.rate
      }
      const action_one_platform = {
        action: data?.action_one?.type,
        platform_name: data?.action_one?.type,
        link: data?.action_one?.link,
        quantity: data?.action_one?.qty,
        amount: data?.action_one?.amount,
        ads_type: 'Postpaid',
        commission: data?.action_one?.rate,
        commission_percentage: JSON.stringify(action_one_commission),
        primary_key: data?.action_one?.primary_key
      }
      other_platforms.push(action_one_platform)

      const action_two_commission = {
        admin_fee: data?.action_two?.admin_fee,
        agent_fee: data?.action_two?.agent_fee,
        customer_commission: data?.action_two?.customer_commission,
        commission_per_view: data?.action_two?.rate
      }
      const action_two_platform = {
        action: data?.action_two?.type,
        platform_name: data?.action_two?.type,
        link: data?.action_two?.link,
        quantity: data?.action_two?.qty,
        amount: data?.action_two?.amount,
        ads_type: 'Postpaid',
        commission: data?.action_two?.rate,
        commission_percentage: JSON.stringify(action_two_commission),
        primary_key: data?.action_two?.primary_key
      }
      other_platforms.push(action_two_platform)

      const action_three_commission = {
        admin_fee: data?.action_three?.admin_fee,
        agent_fee: data?.action_three?.agent_fee,
        customer_commission: data?.action_three?.customer_commission,
        commission_per_view: data?.action_three?.rate
      }
      const action_three_platform = {
        action: data?.action_three?.type,
        platform_name: data?.action_three?.type,
        link: data?.action_three?.link,
        quantity: data?.action_three?.qty,
        amount: data?.action_three?.rate,
        ads_type: 'Postpaid',
        commission: data?.action_three?.rate,
        commission_percentage: JSON.stringify(action_three_commission),
        primary_key: data?.action_three?.primary_key
      }
      other_platforms.push(action_three_platform)

      const _form = new FormData();
      if (event.nativeEvent.submitter.name == "draft") {
        _form.append("status", "Draft");
      } else {
        _form.append('status', "Unpublish")
      }
      _form.append("store_id", data?.store_id?.id);
      _form.append("campaign_name", data?.campaign_name);
      _form.append("campaign_description", data?.campaign_description);
      _form.append("captions", data?.captions);
      _form.append("ad_type", data?.ad_type?.id);
      _form.append("postpaid_budget", data?.postpaid_budget);
      _form.append("start_date", data?.start_date);
      if (data?.user_view_limit && data?.user_view_limit != 0) {
        _form.append("total_budget", data?.user_budget);
        _form.append('total_viewers', data?.user_view_limit)
      } else {
        _form.append("total_budget", data?.total_budget);
        _form.append('total_viewers', data?.viewers)
      }

      if (data?.max_day_type == "date") {
        _form.append("end_date", data?.end_date);
        _form.append("ads_view_per_day", data?.total_days);
      }
      if (data?.total_days) {
        _form.append("total_days", data?.total_days);
      }
      if (data?.view_limit) {
        _form.append("view_limit", data?.view_limit);
      }

      if (data?.min_age && data?.max_age) {
        _form.append("start_age", data?.min_age);
        _form.append("end_age", data?.max_age);
      }

      if (data?.vendor_id?.id) {
        _form.append("vendor_id", data?.vendor_id?.id);
      }

      selectedGender?.map((item, index) => {
        if (item?.id && !item?.primary_key) {
          _form.append(`gender[${index}]`, item?.id);
        }
      });
      data?.occupations?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`occupation[${index}]`, item?.id);
        }
      });
      data?.religion?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`religion[${index}]`, item?.id);
        }
      });
      data?.income_group?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`income_group[${index}]`, item?.id);
        }
      });
      data?.interest?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`interests[${index}]`, item?.id);
        }
      });

      data?.banners?.map((item, index) => {
        if (!item?.banner_id) {
          _form.append(`ad_file[${index}]`, item);
        }
      });

      for (let i = 0; i < data?.selected_locations?.length; i++) {
        if (!data?.selected_locations[i]?.values?.advertisement_id) {
          _form.append(`advertising_locations[${i}][address_id]`, data?.selected_locations[i]?.id)
          if (data?.selected_locations[i]?.values?.area) {
            _form.append(
              `advertising_locations[${i}][area]`,
              data?.selected_locations[i]?.values?.area
            );
          }
          if (data?.selected_locations[i]?.values?.pincode) {
            _form.append(
              `advertising_locations[${i}][pincode]`,
              data?.selected_locations[i]?.values?.pincode
            );
          }
          if (data?.selected_locations[i]?.values?.street_name) {
            _form.append(
              `advertising_locations[${i}][street_name]`,
              data?.selected_locations[i]?.values?.street_name
            );
          }
          if (data?.selected_locations[i]?.values?.shop_no) {
            _form.append(
              `advertising_locations[${i}][shop_no]`,
              data?.selected_locations[i]?.values?.shop_no
            );
          }
          if (data?.selected_locations[i]?.values?.tehsil) {
            _form.append(
              `advertising_locations[${i}][tehsil]`,
              data?.selected_locations[i]?.values?.tehsil
            );
          }
          if (data?.selected_locations[i]?.values?.city) {
            _form.append(
              `advertising_locations[${i}][city]`,
              data?.selected_locations[i]?.values?.city
            );
          }
          if (data?.selected_locations[i]?.values?.state) {
            _form.append(
              `advertising_locations[${i}][state]`,
              data?.selected_locations[i]?.values?.state
            );
          }
          if (data?.selected_locations[i]?.values?.country) {
            _form.append(
              `advertising_locations[${i}][country]`,
              data?.selected_locations[i]?.values?.country
            );
          }
        }
      }

      other_platforms?.map((item, index) => {
        if (item?.amount > 0) {
          _form.append(`advertising_platforms[${index}][link]`, item?.link);
          _form.append(`advertising_platforms[${index}][action]`, item?.action);
          _form.append(`advertising_platforms[${index}][amount]`, item?.amount);
          _form.append(`advertising_platforms[${index}][ads_type]`, item?.ads_type);
          _form.append(`advertising_platforms[${index}][quantity]`, item?.quantity);
          _form.append(`advertising_platforms[${index}][commission]`, item?.commission)
          _form.append(`advertising_platforms[${index}][platform_name]`, item?.platform_name);
          _form.append(`advertising_platforms[${index}][commission_percentage]`, item?.commission_percentage);
          if (item?.primary_key) {
            _form.append(
              `advertising_platforms[${index}][advertising_platforms_id]`,
              item?.primary_key
            );
          }
        }
      })

      if (!vendor_ad_id) {
        apiService
          .createAdvertisement(_form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" })
              );
              setAdData(res?.data)
              setAdStatus(res?.data?.status);
              if (event.nativeEvent.submitter.name == "draft") {
                navigate("/apps/draft-ads/list");
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      } else {
        _form.append("_method", "PUT");
        apiService
          .updateAdvertisement(vendor_ad_id, _form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" })
              );
              setAdData(res?.data)
              setAdStatus(res?.data?.status);
              if (event.nativeEvent.submitter.name == "draft") {
                navigate("/apps/draft-ads/list");
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      }
    }
  };

  return noDataFound ? (
    <FuseNoDataFound title="Data" />
  ) : (
    <React.Fragment>
      <PaymentDialog
        data={adData}
        show={showPaymentModal}
        setShow={setShowPaymentModal}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <FusePageCarded
          header={
            <CommonFormHeader hideSaveButton={true} title={"Advertisement"} />
          }
          content={
            loading ? (
              <FuseLoading />
            ) : (
              <div className="p-16 sm:p-24 min-h-[80vh]">
                <div className="p-24 h-full overflow-y-auto">
                  <Stepper
                    activeStep={activeStep}
                    style={{ marginBottom: "20px" }}
                  >
                    {steps.map((item, index) => {
                      return (
                        <Step
                          sx={{
                            "& .MuiStepLabel-root, & .MuiStepContent-root": {
                              cursor: "pointer!important",
                            },
                            "& .MuiStepContent-root": {
                              color: "text.secondary",
                              fontSize: 13,
                            },
                          }}
                          key={index}
                        >
                          <StepLabel
                            sx={{
                              "& .MuiSvgIcon-root": {
                                color: "background.default",
                                "& .MuiStepIcon-text": {
                                  fill: (_theme) =>
                                    _theme.palette.text.secondary,
                                },
                                "&.Mui-completed": {
                                  color: "secondary.main",
                                  "& .MuiStepIcon-text ": {
                                    fill: (_theme) =>
                                      _theme.palette.secondary.contrastText,
                                  },
                                },
                                "&.Mui-active": {
                                  color: "secondary.main",
                                  "& .MuiStepIcon-text ": {
                                    fill: (_theme) =>
                                      _theme.palette.secondary.contrastText,
                                  },
                                },
                              },
                            }}
                          >
                            {item}
                          </StepLabel>
                        </Step>
                      );
                    })}
                  </Stepper>

                  <div className="max-w-3xl mt-5">
                    {activeStep == 0 && (
                      <BasicInformation
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        vendorOptions={vendorOptions}
                        banners={banners}
                        setBanners={setBanners}
                        watch={watch}
                        getAudience={getAudience}
                      />
                    )}

                    {activeStep == 1 && (
                      <AdvertisementFilters
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                        setSelectedGender={setSelectedGender}
                        selectedGender={selectedGender}
                        vendor_ad_id={vendor_ad_id}
                        metaData={metaData}
                      />
                    )}

                    {activeStep == 2 && (
                      <RepeatAds
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                      />
                    )}

                    {activeStep == 3 && (
                      <AddOns
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                      />
                    )}

                    {activeStep == 4 && <Preview watch={watch} />}
                  </div>

                  <div className="mt-5 flex gap-10 justify-end">
                    {activeStep !== 0 ? (
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={handleBack}
                      >
                        Back
                      </Button>
                    ) : null}
                    {activeStep !== 4 ? (
                      <Button
                        variant="contained"
                        color="secondary"
                        type="submit"
                      >
                        Next
                      </Button>
                    ) : null}

                    {adStatus == "Unpublish" ? (
                      activeStep == 4 ? (
                        <Button
                          variant="contained"
                          color="secondary"
                          onClick={() => setShowPaymentModal(true)}
                        >
                          Make Payment
                        </Button>
                      ) : null
                    ) : (
                      <>
                        {activeStep == 4 ? (
                          <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="draft"
                          >
                            Save as Draft
                          </Button>
                        ) : null}

                        {activeStep == 4 ? (
                          <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="upload"
                          >
                            Upload Ad
                          </Button>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          }
        />
      </form>
    </React.Fragment>
  );
}

export default CreateAdForVendor;
