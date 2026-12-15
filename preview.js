/* 편집 페이지(edit.html)에서 고친 내용을 미리 보여 주는 스크립트.
   주소에 ?preview 가 있을 때만, 이 기기에 임시저장된 내용으로 바꿔 보여 줍니다.
   (방문객에게는 영향이 없어요) */
const DRAFT_KEY = "plantDraft_v1";
const PV = new URLSearchParams(location.search).has("preview") ? "&preview=1" : "";
if (PV) {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (d && d.plants) {
      Object.assign(SITE, d.site);
      PLANTS.length = 0;
      PLANTS.push(...d.plants);
    }
  } catch (e) {}
}
