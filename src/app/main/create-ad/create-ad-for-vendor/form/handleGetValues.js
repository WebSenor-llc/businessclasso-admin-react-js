import dayjs from "dayjs";

function handleGetValues(data, setValue, setBanners, setSelectedGender, setIsPartnerFilters) {
    setValue("store_id", {
        id: data?.store?.id,
        label: data?.store?.business_name,
    });
    setValue("ad_type", {
        id: data?.ad_type,
        label: data?.ad_type,
    });
    setValue("vendor_id", {
        id: data?.vendor?.id,
        label: data?.vendor?.name,
    });
    setValue("campaign_name", data?.campaign_name);
    setValue("campaign_description", data?.campaign_description || "");
    setValue("captions", data?.captions || "");
    setValue("ads_size", data?.ads_size)
    setValue("video_duration", data?.video_duration || 0)

    const tempBanners = [];
    data?.images?.map((item) => {
        tempBanners.push({ url: item?.image_src, primary_key: item?.id });
    });
    setBanners(tempBanners)
    setValue("banners", tempBanners)

    setValue("total_budget", Number(data?.total_budget));
    const tempLocations = [];
    data?.location?.map((item) => {
        let concatenatedString = "";
        for (const key in item) {
            if (key != "id" && key != "advertisement_id" && key != "updated_at" && key != "created_at" && item[key] != null && key != "filter_by" && key != "full_address") {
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
    data?.genders?.map((item) => {
        tempGender.push({
            id: item?.gender,
            primary_key: item?.id,
            isSelected: true,
        });
    });
    setSelectedGender(tempGender);

    const tempOccupation = [];
    data?.occupations?.map((item) => {
        tempOccupation.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("occupation", tempOccupation);

    const tempIncome = [];
    data?.income_groups?.map((item) => {
        tempIncome.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("income_group", tempIncome);

    const tempReligion = [];
    data?.religions?.map((item) => {
        tempReligion.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("religion", tempReligion);

    const tempInterest = [];
    data?.interests?.map((item) => {
        tempInterest.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("interest", tempInterest);
    setValue("postpaid_budget", Number(data?.postpaid_budget));

    const tempBusinessCategory = [];
    data?.business_category?.map((item) => {
        tempBusinessCategory.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("business_category", tempBusinessCategory);

    const tempBusinessWorkCategory = [];
    data?.business_work_category?.map((item) => {
        tempBusinessWorkCategory.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("business_work_category", tempBusinessWorkCategory);

    const tempBusinessNature = [];
    data?.business_nature?.map((item) => {
        tempBusinessNature.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("business_nature", tempBusinessNature);

    const tempTypeOfOwnership = [];
    data?.type_of_ownership?.map((item) => {
        tempTypeOfOwnership.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("type_of_ownership", tempTypeOfOwnership);

    const tempTypeOfRegisteredOwnership = [];
    data?.type_of_registered_ownership?.map((item) => {
        tempTypeOfRegisteredOwnership.push({
            id: item?.meta_category?.id?.toString(),
            label: item?.meta_category?.name,
            primary_key: item?.id,
        });
    });
    setValue("type_of_registered_ownership", tempTypeOfRegisteredOwnership);

    if (data?.type_of_registered_ownership?.length || data?.type_of_ownership?.length || data?.business_nature?.length || data?.business_category?.length || data?.business_work_category?.length) {
        setIsPartnerFilters(true)
    }

    const prepaid_commission_per = data?.ads_commission?.find(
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
        setValue("admin_fee", Number(parsedPrepaidComm?.admin_fee));
        setValue("prepaid_comm_primary_key", prepaid_commission_per?.id);
    }

    if (data?.view_limit) {
        setValue("showEarnCommission", true);
        setValue("view_limit", data?.view_limit);
        const temp = []
        data?.multi_view_time?.forEach(item => {
            temp.push({ primary_key: item?.id, time: dayjs(item?.ads_time, "HH:mm:ss"), })
        })
        setValue("ads_multi_view_time", temp)
    }

    if (data?.start_date) {
        setValue("start_date", dayjs(data?.start_date));
    }

    if (data?.end_date) {
        setValue("total_days", data?.ads_view_per_day);
        setValue("max_day_type", "date");
        setValue("end_date", dayjs(data?.end_date));
    }

    if (data?.total_days) {
        setValue("total_days", Number(data?.total_days));
    }

    const vote_data = data?.ads_commission?.find(
        (item) => item?.action_type == "vote"
    );
    if (vote_data?.action_type) {
        setValue("isVote", true);
        setValue("isVote_primary_key", vote_data?.id);
        setValue("question", vote_data?.polling_title)
        const parsed_options = JSON.parse(vote_data?.polling_options)
        setValue("answers", parsed_options)
    }

    const view_ad = data?.ads_commission?.find(
        (item) => item?.action_type == "view" && item?.ads_type == "Postpaid"
    );
    setValue("view_ad.qty", Number(view_ad?.quantity) || 0);
    setValue("view_ad.amount", Number(view_ad?.amount) || 0);
    setValue("view_ad.primary_key", view_ad?.id || "");

    const view_ad_prepaid = data?.ads_commission?.find(item => {
        return item?.action_type == 'view' && item?.ads_type == 'Prepaid'
    })
    setValue("view_ad_prepaid_primary_key", view_ad_prepaid?.id)

    if (view_ad?.commission_percentage) {
        const parsed_view_com = JSON.parse(view_ad?.commission_percentage);
        setValue("view_ad.rate", parsed_view_com?.commission_per_view);
        setValue("view_ad.admin_fee", Number(parsed_view_com?.admin_fee));
        setValue(
            "view_ad.customer_commission",
            parsed_view_com?.customer_commission
        );
    }

    const share_ad = data?.ads_commission?.find(
        (item) => item?.action_type == "share"
    );
    setValue("share_ad.qty", Number(share_ad?.quantity) || 0);
    setValue("share_ad.amount", Number(share_ad?.amount) || 0);
    setValue("share_ad.primary_key", share_ad?.id || "");
    if (share_ad?.commission_percentage) {
        const parsed_share_com = JSON.parse(share_ad?.commission_percentage);
        setValue("share_ad.rate", parsed_share_com?.commission_per_view);
        setValue("share_ad.admin_fee", Number(parsed_share_com?.admin_fee));
        setValue(
            "share_ad.customer_commission",
            parsed_share_com?.customer_commission
        );
    }

    const action_one = data?.ads_commission?.find(
        (item) =>
            item?.type == "install_app" ||
            item?.type == "subscribe" ||
            item?.type == "visit_website" ||
            item?.type == "buy_now"
    );
    setValue("action_one.type", action_one?.type);
    setValue("action_one.qty", Number(action_one?.quantity) || 0);
    setValue("action_one.amount", Number(action_one?.amount) || 0);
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
        setValue("action_one.admin_fee", Number(parsed_action_one_com?.admin_fee));
        setValue(
            "action_one.customer_commission",
            parsed_action_one_com?.customer_commission
        );
    }

    const action_two = data?.ads_commission?.find(
        (item) =>
            item?.type == "follow_twitter" || item?.type == "follow_linkedin"
    );
    setValue("action_two.type", action_two?.type);
    setValue("action_two.qty", Number(action_two?.quantity) || 0);
    setValue("action_two.amount", Number(action_two?.amount) || 0);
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
        setValue("action_two.admin_fee", Number(parsed_action_two_com?.admin_fee));
        setValue(
            "action_two.customer_commission",
            parsed_action_two_com?.customer_commission
        );
    }

    const action_three = data?.ads_commission?.find(
        (item) => item?.type == "follow_fb" || item?.type == "follow_insta"
    );
    setValue("action_three.type", action_three?.type);
    setValue("action_three.qty", Number(action_three?.quantity) || 0);
    setValue("action_three.amount", Number(action_three?.amount) || 0);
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
            Number(parsed_action_three_com?.admin_fee)
        );
        setValue(
            "action_three.customer_commission",
            parsed_action_three_com?.customer_commission
        );
    }

    const support_type = data?.ads_commission?.find(
        (item) => item?.type == "call" || item?.type == "chat"
    );
    setValue("support_type", {
        type: support_type?.type,
        primary_key: support_type?.id,
    });
}

export default handleGetValues