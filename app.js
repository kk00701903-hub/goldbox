// 골드박스로 이동할 주소. 나중에 링크를 바꿀 때는 이 값만 수정하면 됩니다.
const GOLDBOX_URL =
  "https://www.coupang.com/vm/mlp/web/mlp-landing-page?isMLP=Y&landingId=1778&title=%EA%B3%A8%EB%93%9C%EB%B0%95%EC%8A%A4&trafficType=marketing&subSourceType=gm_crm_externallanding_s1139000_p10799999_a310_cGOLDBOX&src=1139000&spec=10799999&addtag=310&ctag=GOLDBOX&lptag=AF6850203&itime=20261210225037&pageType=GOLDBOX&pageValue=GOLDBOX&wPcid=17969099766074720985781&wRef=l.instagram.com&wTime=20261210225037&redirect=landing&traceid=V0-181-969b06e95b87326d&mcid=ef785f988a4143d093b28b5f453e9470&utm_source=ig&utm_medium=social&utm_content=link_in_bio";

const openLink = document.querySelector("#open-link");
openLink.setAttribute("href", GOLDBOX_URL);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((error) => {
    console.error(error);
  });
}

function isStandalone() {
  const standalone = window.matchMedia("(display-mode: standalone)").matches;
  const fullscreen = window.matchMedia("(display-mode: fullscreen)").matches;
  return standalone || fullscreen || window.navigator.standalone === true;
}

// 홈 화면 앱으로 켜졌을 때만 링크를 한 번 열어 본다.
// 브라우저가 막으면 아래 버튼이 그대로 남아 있다.
if (isStandalone()) {
  window.setTimeout(() => {
    window.open(GOLDBOX_URL, "_blank", "noopener,noreferrer");
  }, 400);
}
