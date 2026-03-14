import dayjs from "dayjs";
import Cookies from "js-cookie";
import { v4 as uuidv4 } from "uuid";

const commonUtils = {
  /**
   *
   * @param {*} url
   * @returns
   */

  get_url_extension(url) {
    return url.split(/[#?]/)[0].split(".").pop().trim();
  },

  /**
   *
   * @param {*} fileUrl
   */

  fileDownload(fileUrl) {
    window.open(fileUrl, "_blank");
  },

  /**
   *
   * @param {*} url
   */

  redirectionPage(url) {
    window.location.href = url;
  },

  /**
   *
   * @param {*} jsonData
   */

  convertDataToFile(jsonData) {
    let dataStr = JSON.stringify(jsonData);
    let dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    let exportFileDefaultName = "data.json";
    let linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  },

  /**
   *
   * @param {*} dataurl
   * @param {*} filename
   * @returns
   */

  dataURLtoFile(dataurl, filename) {
    var arr = dataurl.split(","),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  },

  /**
   *
   * @param {*} userid
   * @param {*} conatctId
   * @returns
   */

  checkGroupId(userid, conatctId) {
    return userid <= conatctId
      ? userid + "_" + conatctId
      : conatctId + "_" + userid;
  },

  /**
   *
   * @param {*} array
   * @param {*} element
   * @returns
   */

  addElementToArray(array, element) {
    let _array = [...array];
    _array.push(element);
    return _array;
  },

  /**
   *
   * @param {*} array
   * @param {*} key
   * @returns
   */

  removeElementFromArray(array, key) {
    let _array = [...array];
    _array.splice(key, 1);
    return _array;
  },

  /**
   *
   * @param {*} str
   * @param {*} letter
   * @returns
   */

  countString(str, letter) {
    const re = new RegExp(letter, "g");
    const count = str.match(re).length;
    return count;
  },

  /**
   *
   * @param {*} str
   * @param {*} text
   * @returns
   */

  searchInString(str, text) {
    return str.search(text);
  },

  /**
   *
   * @param {*} cols
   * @param {*} data
   * @returns
   */

  generateResponsiveTable(cols, data) {
    return `<table id="chargesTable">
							<thead>
								<tr>
									${cols.map((col) => `<th>${col.title}</th>`).join("\n")}
								</tr>
							</thead>
							<tbody>
								${data
                  .map(
                    (row) =>
                      `<tr>${cols
                        .map((col) => `<td>${row[col.id]}</td>`)
                        .join("\n")}</tr>`,
                  )
                  .join("\n")}
							</tbody>
						</table>`;
  },

  /**
   *
   * @returns
   */

  generateStamp() {
    return `<div style="padding-left:19.5px;height:256px;text-align:center">
		<p
			variant="subtitle1"
			color="inherit"
			style="color:gray;font-size:20px;font-weight:600"
		>
			Space for stamp paper
		</p>
	</div>`;
  },

  getOrCreateDeviceCode() {
    let deviceCode = Cookies.get("device_code");
    if (!deviceCode) {
      deviceCode = uuidv4();
      Cookies.set("device_code", deviceCode, { expires: 365 });
    }
    return deviceCode;
  },

  convertKeyIntoLabel: (key) => {
    return key
      ?.toLowerCase()
      ?.split(/[_\-]+/)
      ?.map((word) => word?.charAt(0)?.toUpperCase() + word?.slice(1))
      ?.join(" ");
  },

  generateRandomColor() {
    const letter = "1234567890ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letter[Math.floor(Math.random() * 16)];
    }
    return color;
  },

  convertKeyToTitle(key) {
    if (!key) return "";
    return key
      ?.toLowerCase()
      ?.split("_")
      ?.map((word) => word?.charAt(0)?.toUpperCase() + word?.slice(1))
      ?.join(" ");
  },

  getFullAddress(addressObj) {
    const {
      shop_no,
      street_name,
      street_no,
      area,
      ward_no,
      city,
      pincode,
      tehsil,
      district,
      state,
      country,
    } = addressObj;

    return [
      shop_no,
      street_no ? `${street_no} ${street_name}` : street_name,
      area,
      ward_no,
      city,
      pincode,
      tehsil,
      district,
      state,
      country,
    ]
      .filter(Boolean)
      .join(", ");
  },

  getStartAndEndDateFromFrequency: function (frequency) {
    const startDate = dayjs();
    let endDate;

    switch (frequency) {
      case "daily":
        endDate = startDate;
        break;
      case "weekly":
        endDate = startDate.add(7, "day");
        break;
      case "15_days":
        endDate = startDate.add(15, "day");
        break;
      case "monthly":
        endDate = startDate.add(30, "day");
        break;
      case "quarterly":
        endDate = startDate.add(3, "month");
        break;
      case "half_yearly":
        endDate = startDate.add(6, "month");
        break;
      case "yearly":
        endDate = startDate.add(1, "year");
      default:
        endDate = startDate;
    }

    return {
      startDate,
      endDate,
    };
  },

  convertTitleIntoKey(title) {
    if (!title) return "";
    return title?.toLowerCase()?.split(" ")?.join("_");
  },
};

export default commonUtils;
