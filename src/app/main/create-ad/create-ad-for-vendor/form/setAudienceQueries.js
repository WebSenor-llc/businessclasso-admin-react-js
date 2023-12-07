
function setAudienceQueries(watch, selectedGender) {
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

    const selectedTypeOfRegistration = watch("type_of_registration");
    let typeOfRegistrationQuery = "";
    selectedTypeOfRegistration?.map((item, index) => {
        typeOfRegistrationQuery += `type_of_registration[${index}]=${item?.id}&`;
    });

    const selectedBusinessWorkCategory = watch("business_work_category");
    let businessWorkCategoryQuery = "";
    selectedBusinessWorkCategory?.map((item, index) => {
        businessWorkCategoryQuery += `business_work_category[${index}]=${item?.id}&`;
    });

    const selectedBusinessNature = watch("business_nature");
    let businessNatureQuery = "";
    selectedBusinessNature?.map((item, index) => {
        businessNatureQuery += `business_nature[${index}]=${item?.id}&`;
    });

    const selectedTypeOfRegistered = watch("type_of_registered_ownership");
    let typeOfRegisteredQuery = "";
    selectedTypeOfRegistered?.map((item, index) => {
        typeOfRegisteredQuery += `type_of_registered_ownership[${index}]=${item?.id}&`;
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
        interestQry +
        typeOfRegistrationQuery +
        businessWorkCategoryQuery +
        businessNatureQuery +
        typeOfRegisteredQuery +
        ageQuery;

    return query
}

export default setAudienceQueries