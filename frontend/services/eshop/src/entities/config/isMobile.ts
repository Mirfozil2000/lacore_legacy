import { headers } from "next/headers";

const mobileRE =
  /(android|bb\d+|meego).+mobile|armv7l|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series[46]0|samsungbrowser.*mobile|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i;
const notMobileRE = /CrOS/;

const tabletRE = /ipad|playbook|silk/i;

export function isMobile() {
  const headersList = headers();
  const ua = (headersList.get("user-agent") || "").toLowerCase();
  return mobileRE.test(ua) && !notMobileRE.test(ua) && !tabletRE.test(ua);
}
