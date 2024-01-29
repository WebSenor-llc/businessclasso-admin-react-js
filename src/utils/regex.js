
export const username_reg = /^\S+$/

export const pancard_reg = /[A-Z]{5}[0-9]{4}[A-Z]{1}/

export const gst_reg = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z][Z][0-9A-Z]$/;

export const android_link_reg = /^https:\/\/play\.google\.com\/store\/apps\//i

export const youtube_link_reg = /^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/

export const ios_link_reg = /^https:\/\/apps\.apple\.com\//i

export const twitter_link_reg = /http(?:s)?:\/\/(?:www\.)?twitter\.com\/([a-zA-Z0-9_]+)/

export const linkedin_link_reg = /^https?:\/\/(www\.)?linkedin\.com\/.*$/

export const instagram_link_reg = /^https?:\/\/(www\.)?instagram\.com\/.*$/

export const facebook_link_reg = /^https?:\/\/(www\.)?facebook\.com\/.*$/

export const valid_link = /^(http:\/\/www\.|https:\/\/www\.|www\.)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}(:[0-9]{1,5})?(\/.*)?$/;