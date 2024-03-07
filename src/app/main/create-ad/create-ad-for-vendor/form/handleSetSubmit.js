import dayjs from "dayjs";

function handleSetSubmit(data, event, banners, selectedGender) {
    const tempActions = [
        data?.action_one,
        data?.action_two,
        data?.action_three,
    ]
    const postpaid_amount = data?.view_ad?.amount ? Number(data?.view_ad?.amount) : 0
    const share_amount = data?.share_ad?.amount ? Number(data?.share_ad?.amount) : 0
    let total_budget = data?.total_budget ? Number(data?.total_budget) : 0

    tempActions.forEach(item => {
        total_budget += item?.amount ? Number(item?.amount) : 0
    })

    const sub_total = total_budget + postpaid_amount + share_amount

    const _form = new FormData()
    _form.append("created_for", "vendor")
    if (data?.user_view_limit) {
        _form.append('total_viewers', data?.user_view_limit)
    } else {
        _form.append('total_viewers', data?.viewers)
    }
    _form.append("total_budget", sub_total);

    selectedGender?.map((item, index) => {
        if (item?.id && !item?.primary_key) {
            _form.append(`gender[${index}]`, item?.id);
        }
    });

    const other_platforms = [];

    let view_ad_admin_fee = 0
    let view_ad_customer_fee = 0
    if (data?.ad_type?.id == "Video") {
        const view_ad_commission = data?.commission
        view_ad_admin_fee = (view_ad_commission * data?.view_ad?.admin_percent) / 100
        view_ad_customer_fee = (view_ad_commission * data?.view_ad?.customer_percent) / 100
    } else {
        view_ad_admin_fee = data?.view_ad?.admin_fee
        view_ad_customer_fee = data?.view_ad?.customer_fee
    }
    const view_prepaid_commission = {
        admin_fee: view_ad_admin_fee,
        agent_fee: 0,
        customer_commission: view_ad_customer_fee,
        commission_per_view: data?.commission
    }
    const view_prepaid_platform = {
        action: 'view',
        platform_name: data?.ad_type?.id,
        link: '',
        quantity: data?.user_view_limit ? data?.user_view_limit : data?.viewers,
        amount: data?.total_budget,
        ads_type: 'Prepaid',
        commission: data?.commission,
        commission_percentage: JSON.stringify(view_prepaid_commission),
        primary_key: data?.view_ad_prepaid_primary_key,
    }
    other_platforms.push(view_prepaid_platform)

    const view_postpaid_commission = {
        admin_fee: view_ad_admin_fee,
        agent_fee: 0,
        customer_commission: view_ad_customer_fee,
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

    let share_ad_admin_fee = 0
    let share_ad_customer_fee = 0
    if (data?.ad_type?.id == "Video") {
        const share_ad_commission = data?.share_ad?.rate
        share_ad_admin_fee = (share_ad_commission * data?.share_ad?.admin_percent) / 100
        share_ad_customer_fee = (share_ad_commission * data?.share_ad?.customer_percent) / 100
    } else {
        share_ad_admin_fee = data?.share_ad?.admin_fee
        share_ad_customer_fee = data?.share_ad?.customer_fee
    }
    const share_commission = {
        admin_fee: share_ad_admin_fee,
        agent_fee: 0,
        customer_commission: share_ad_customer_fee,
        commission_per_view: data?.share_ad?.rate
    }
    const share_platform = {
        action: 'share',
        platform_name: data?.ad_type?.id,
        link: '',
        quantity: data?.share_ad?.qty,
        amount: data?.share_ad?.amount,
        ads_type: 'Prepaid',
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
        ads_type: 'Prepaid',
        commission: 0,
        commission_percentage: null,
        primary_key: data?.support_type?.primary_key
    }
    other_platforms.push(support_type_platform)

    const action_one_commission = {
        admin_fee: data?.action_one?.admin_fee,
        agent_fee: 0,
        customer_commission: data?.action_one?.customer_commission,
        commission_per_view: data?.action_one?.rate
    }
    const action_one_platform = {
        action: data?.action_one?.type,
        platform_name: data?.action_one?.type,
        link: data?.action_one?.link,
        quantity: data?.action_one?.qty,
        amount: data?.action_one?.amount,
        ads_type: 'Prepaid',
        commission: data?.action_one?.rate,
        commission_percentage: JSON.stringify(action_one_commission),
        primary_key: data?.action_one?.primary_key
    }
    other_platforms.push(action_one_platform)

    const action_two_commission = {
        admin_fee: data?.action_two?.admin_fee,
        agent_fee: 0,
        customer_commission: data?.action_two?.customer_commission,
        commission_per_view: data?.action_two?.rate
    }
    const action_two_platform = {
        action: data?.action_two?.type,
        platform_name: data?.action_two?.type,
        link: data?.action_two?.link,
        quantity: data?.action_two?.qty,
        amount: data?.action_two?.amount,
        ads_type: 'Prepaid',
        commission: data?.action_two?.rate,
        commission_percentage: JSON.stringify(action_two_commission),
        primary_key: data?.action_two?.primary_key
    }
    other_platforms.push(action_two_platform)

    const action_three_commission = {
        admin_fee: data?.action_three?.admin_fee,
        agent_fee: 0,
        customer_commission: data?.action_three?.customer_commission,
        commission_per_view: data?.action_three?.rate
    }
    const action_three_platform = {
        action: data?.action_three?.type,
        platform_name: data?.action_three?.type,
        link: data?.action_three?.link,
        quantity: data?.action_three?.qty,
        amount: data?.action_three?.rate,
        ads_type: 'Prepaid',
        commission: data?.action_three?.rate,
        commission_percentage: JSON.stringify(action_three_commission),
        primary_key: data?.action_three?.primary_key
    }
    other_platforms.push(action_three_platform)

    if (data?.isVote) {
        const vote_platform = {
            action: "vote",
            platform_name: "vote",
            link: "",
            quantity: 0,
            amount: 0,
            ads_type: "Postpaid",
            commission_percentage: 0,
            primary_key: data?.isVote_primary_key,
            polling_title: data?.question,
            polling_options: data?.answers
        }
        other_platforms.push(vote_platform)
    }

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
    _form.append("gst_amount", (parseFloat(data?.gst_amount)).toFixed(2) || 0)
    _form.append("remaining_budget", data?.total_budget)
    if (data?.video_duration) {
        _form.append("video_duration", data?.video_duration)
    }

    // if (data?.isUpload) {
    banners?.map((item, index) => {
        if (item?.primary_key) {
            _form.append(`ad_file[${index}][id]`, item?.primary_key)
        } else {
            _form.append(`ad_file[${index}][image]`, item?.url)
        }
    })
    // data?.ads_img_details?.map((item, index)=>{
    //     _form.append(`ads_style[${index}]`, JSON.stringify(item));
    // })
    _form.append(`ads_style`, JSON.stringify(data?.ads_img_details));
    if (data?.ad_type?.id == 'Video' && data?.isUpload) {
        _form.append('thumbnail', data.ad_video_thumbnail);
    }
    // }

    if (data?.ad_type?.id == 'Banners') {
        _form.append("ads_size", data?.ads_size)
    }

    if (data?.showEarnCommission) {
        // _form.append("ads_view_per_day", data?.total_days);
        _form.append('total_viewers', data?.user_view_limit)
        _form.append("start_date", dayjs(data?.start_date).format("YYYY-MM-DD"))
        _form.append("end_date", dayjs(data?.end_date).format("YYYY-MM-DD"));
        _form.append("total_days", data?.ads_view_per_day);
        _form.append("view_limit", data?.ads_multi_view_time?.length);
    }

    if (data?.showEarnCommission) {
        data?.ads_multi_view_time?.forEach((item, index) => {
            if (item?.primary_key) {
                _form.append(`ads_multi_view_time[${index}][id]`, item?.primary_key)
            }
            _form.append(`ads_multi_view_time[${index}][time]`, dayjs(item?.time).format("HH:mm:ss"))
        })
    }

    _form.append("start_age", data?.min_age);
    _form.append("end_age", data?.max_age);

    if (data?.vendor_id?.id) {
        _form.append("vendor_id", data?.vendor_id?.id);
    }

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
    data?.business_category?.map((item, index) => {
        if (item && !item?.primary_key) {
            _form.append(`business_category[${index}]`, item?.id);
        }
    });
    data?.business_work_category?.map((item, index) => {
        if (item && !item?.primary_key) {
            _form.append(`business_work_category[${index}]`, item?.id);
        }
    });
    data?.business_nature?.map((item, index) => {
        if (item && !item?.primary_key) {
            _form.append(`business_nature[${index}]`, item?.id);
        }
    });
    data?.type_of_ownership?.map((item, index) => {
        if (item && !item?.primary_key) {
            _form.append(`type_of_ownership[${index}]`, item?.id);
        }
    });
    data?.type_of_registered_ownership?.map((item, index) => {
        if (item && !item?.primary_key) {
            _form.append(`type_of_registered_ownership[${index}]`, item?.id);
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
        if (item?.amount > 0 || item?.action == "call" || item?.action == "chat" || item?.action == 'vote') {
            _form.append(`advertising_platforms[${index}][link]`, item?.link);
            _form.append(`advertising_platforms[${index}][action]`, item?.action);
            _form.append(`advertising_platforms[${index}][amount]`, item?.amount);
            _form.append(`advertising_platforms[${index}][ads_type]`, item?.ads_type);
            _form.append(`advertising_platforms[${index}][quantity]`, item?.quantity);
            _form.append(`advertising_platforms[${index}][commission]`, item?.commission || 0)
            _form.append(`advertising_platforms[${index}][platform_name]`, item?.platform_name);
            _form.append(`advertising_platforms[${index}][commission_percentage]`, item?.commission_percentage);
            if (item?.action == 'vote') {
                const json_polling_options = JSON.stringify(item?.polling_options)
                if (item?.polling_options) {
                    _form.append(
                        `advertising_platforms[${index}][polling_options]`,
                        json_polling_options
                    );
                }
                if (item?.polling_title) {
                    _form.append(
                        `advertising_platforms[${index}][polling_title]`,
                        item?.polling_title
                    );
                }
            }
            if (item?.primary_key) {
                _form.append(
                    `advertising_platforms[${index}][advertising_platforms_id]`,
                    item?.primary_key
                );
            }
        }
    })

    return _form
}

export default handleSetSubmit