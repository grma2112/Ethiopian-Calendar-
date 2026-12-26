import {todayEthiopian,ethiopianToGregorian,gregorianToEthiopian,ethiopianToJdn,gregorianToJdn,daysInEthiopianMonth,isLeapEthiopianYear,formatGregorian,weekdayFromJdn} from "./ethiopian-date.js";
import {toGeez} from "./geez-numerals.js";
import {getTraditionalTime} from "./traditional-time.js";
import {getEvents,saveEvents,getSettings,saveSettings} from "./storage.js";
import {translations} from "./language.js";
import {createRenderGuard} from "./render-guard.js";
import {loadHolidays} from "./holidays.js";

let settings=getSettings(), page="dashboard", selected=todayEthiopian(), viewYear=selected.year, viewMonth=selected.month;
const content=document.querySelector("#appContent");
const pageRenderGuard=createRenderGuard();
const $=(s)=>document.querySelector(s);
const t=(key)=>translations[settings.language]?.[key]??translations.en[key]??key;
const monthName=(m)=>t("monthNames")[m-1];
const number=(n)=>settings.geez?toGeez(n):String(n);
const esc=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300);}
function dateLabel(d){return `${number(d.day)} ${monthName(d.month)} ${number(d.year)}`;}
function eventEthiopianDate(value){const parts=String(value??"").split("-").map(Number);return parts.length===3&&parts.every(Number.isInteger)?dateLabel({year:parts[0],month:parts[1],day:parts[2]}):"";}
function gDate(d){return formatGregorian(ethiopianToGregorian(d.year,d.month,d.day));}
function updateChrome(){
 document.documentElement.dataset.theme=settings.theme;
 $("#quickLanguage").value=settings.language;$("#themeToggle").textContent=settings.theme==="dark"?"☀":"☾";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});
 const titles={dashboard:t("dashboard"),calendar:t("calendar"),converter:t("converter"),holidays:t("holidays"),events:t("events"),time:t("time"),settings:t("settings")};
 $("#pageTitle").textContent=titles[page];
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
}
const availablePages=new Set(["dashboard","calendar","converter","holidays","events","time","settings"]);
function setPage(p){if(!availablePages.has(p))return;page=p;updateChrome();render();}
function card(title,body,cls=""){return `<section class="card ${cls}"><div class="card-head"><h2>${title}</h2></div>${body}</section>`;}
function renderLoadingPage(message){content.innerHTML=`<section class="card loading-state" role="status" aria-live="polite"><span class="loading-mark" aria-hidden="true">◌</span><strong>${message}</strong></section>`;}
function renderDashboard(){
 const now=getTraditionalTime(), events=getEvents().sort((a,b)=>a.gregorian.localeCompare(b.gregorian));
 const next=events.find(e=>e.gregorian>=gDate(todayEthiopian()));
 content.innerHTML=`<div class="grid grid-3">
  <section class="card hero"><p class="muted small">${t("today")}</p><div class="big-number">${dateLabel(todayEthiopian())}</div><p class="muted">${t("gregorianDate")}: ${gDate(todayEthiopian())}</p><span class="pill gold-pill">13 months · Ethiopian calendar</span></section>
  <section class="card"><p class="muted small">${t("traditionalClock")}</p><div class="big-number">${now.traditional}</div><p class="muted">${now.period==="Day"?t("daytime"):t("nighttime")} · ${t("standardTime")}: ${now.standard}</p></section>
  <section class="card"><p class="muted small">${t("upcomingEvents")}</p><div class="big-number">${next?esc(next.title):"—"}</div><p class="muted">${next?next.gregorian:t("noEvents")}</p><button class="btn secondary" data-go="events">${t("events")}</button></section>
 </div><div class="grid grid-2" style="margin-top:17px">
 ${card(t("observanceReference"),`<p>${t("holidayDashboardNote")}</p><button class="btn secondary" data-go="holidays">${t("holidays")}</button>`)}
 ${card(t("quickActions"),`<div class="btn-row"><button class="btn" data-go="calendar">${t("viewCalendar")}</button><button class="btn secondary" data-go="converter">${t("convertDate")}</button><button class="btn secondary" data-go="events">${t("addEvent")}</button></div>`)}
 </div>`;
}
function renderCalendar(){
 const {first,count}=(()=>{const f=weekdayFromJdn(ethiopianToJdn(viewYear,viewMonth,1));return {first:f,count:daysInEthiopianMonth(viewYear,viewMonth)}})();
 let cells="";
 for(let i=0;i<first;i++)cells+=`<div class="day-cell month-empty" aria-hidden="true"></div>`;
 for(let d=1;d<=count;d++){
  const g=ethiopianToGregorian(viewYear,viewMonth,d), iso=formatGregorian(g);
  const isSel=selected.year===viewYear&&selected.month===viewMonth&&selected.day===d;
  const today=todayEthiopian(), isToday=today.year===viewYear&&today.month===viewMonth&&today.day===d;
  const label=`${d} ${monthName(viewMonth)} ${viewYear}; Gregorian ${iso}${isToday?`; ${t("today")}`:""}`;
  cells+=`<button type="button" class="day-cell ${isSel?"selected":""} ${isToday?"today":""}" data-day="${d}" aria-label="${esc(label)}" aria-pressed="${isSel}"><span class="day-main">${number(d)}</span>${settings.showGregorian?`<span class="day-greg">${String(g.month).padStart(2,"0")}/${String(g.day).padStart(2,"0")}</span>`:""}${isToday?`<span class="day-status">${t("today")}</span>`:""}</button>`;
 }
 const weekdays=t("weekdays").map(w=>`<div class="weekday" role="columnheader">${w}</div>`).join("");
 const details=ethiopianToGregorian(selected.year,selected.month,selected.day);
 const weekday=t("weekdays")[weekdayFromJdn(ethiopianToJdn(selected.year,selected.month,selected.day))];
 content.innerHTML=`<section class="card calendar-card"><div class="calendar-toolbar"><div class="calendar-heading"><div class="month-label">${monthName(viewMonth)} ${number(viewYear)}</div><div class="muted small">${count} ${t("day")}s · ${isLeapEthiopianYear(viewYear)?"Leap year":"Regular year"}</div></div><div class="calendar-controls"><button class="btn secondary" id="prevMonth" aria-label="Previous month">← ${t("previous")}</button><button class="btn secondary" id="nextMonth" aria-label="Next month">${t("next")} →</button><button class="btn" id="todayBtn">${t("today")}</button></div></div><div class="calendar-grid" role="grid" aria-label="${monthName(viewMonth)} ${viewYear}">${weekdays}${cells}</div><p class="calendar-hint muted small">Select a date to see its Gregorian equivalent and weekday.</p></section>
 <div class="date-details-wrap">${card(t("dateDetails"),`<div class="selected-date-layout"><div><span class="pill">${weekday}</span><div class="big-number">${dateLabel(selected)}</div></div><div class="gregorian-detail"><span class="muted small">${t("gregorianDate")}</span><strong>${formatGregorian(details)}</strong><span class="muted small">${weekday}</span></div></div>`)}</div>`;
 $("#prevMonth").onclick=()=>shiftMonth(-1);$("#nextMonth").onclick=()=>shiftMonth(1);
 $("#todayBtn").onclick=()=>{selected=todayEthiopian();viewYear=selected.year;viewMonth=selected.month;renderCalendar();};
 document.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>{selected={year:viewYear,month:viewMonth,day:Number(b.dataset.day)};renderCalendar();});
}
function shiftMonth(delta){viewMonth+=delta;if(viewMonth<1){viewMonth=13;viewYear--;}if(viewMonth>13){viewMonth=1;viewYear++;}renderCalendar();}
function renderConverter(){
 content.innerHTML=`<div class="grid grid-2"><section class="card"><h2>${t("ethiopian")} → ${t("gregorian")}</h2><p class="muted small">Enter an Ethiopian date. Conversion updates when the date is valid.</p><div class="form-grid" style="margin-top:15px"><div class="field"><label>${t("year")}</label><input id="ey" type="number" min="1" value="${selected.year}"></div><div class="field"><label>${t("month")}</label><input id="em" type="number" min="1" max="13" value="${selected.month}"></div><div class="field"><label>${t("day")}</label><input id="ed" type="number" min="1" max="30" value="${selected.day}"></div></div><div id="ethResult" class="result-box" style="margin-top:15px"></div></section>
 <section class="card"><h2>${t("gregorian")} → ${t("ethiopian")}</h2><p class="muted small">Enter a Gregorian date in YYYY-MM-DD format.</p><div class="field" style="margin-top:15px"><label>${t("gregorianDate")}</label><input id="gd" type="date" value="${gDate(selected)}"></div><div id="gregResult" class="result-box" style="margin-top:15px"></div></section></div>`;
 const updateEth=()=>{const y=Number($("#ey").value),m=Number($("#em").value),d=Number($("#ed").value),box=$("#ethResult");try{const g=ethiopianToGregorian(y,m,d);box.innerHTML=`<span class="pill">${t("result")}</span><div class="big-number">${formatGregorian(g)}</div><p class="muted small">${dateLabel({year:y,month:m,day:d})}</p>`;}catch{box.innerHTML=`<p class="muted">${t("invalidDate")}</p>`;}};
 const updateGreg=()=>{const v=$("#gd").value,box=$("#gregResult");if(!v){box.textContent=t("invalidDate");return;}const [y,m,d]=v.split("-").map(Number);try{const e=gregorianToEthiopian(y,m,d);box.innerHTML=`<span class="pill">${t("result")}</span><div class="big-number">${dateLabel(e)}</div><p class="muted small">${v}</p>`;}catch{box.textContent=t("invalidDate");}};
 ["ey","em","ed"].forEach(id=>$("#"+id).addEventListener("input",updateEth));$("#gd").addEventListener("input",updateGreg);updateEth();updateGreg();
}
async function renderHolidays(renderToken){
 let payload=null, loadError=false;
 try{payload=await loadHolidays();}catch{loadError=true;}
 // Async data from an old page must never replace the active page content.
 if(!pageRenderGuard.isCurrent(renderToken)||page!=="holidays")return;
 const observances=Array.isArray(payload?.observances)?payload.observances:[];
 const rows=observances.slice().sort((a,b)=>a.ethiopianMonth-b.ethiopianMonth||a.ethiopianDay-b.ethiopianDay);
 content.innerHTML=`<section class="page-intro holiday-intro"><div><span class="eyebrow-tag">${t("referenceCalendar")}</span><h2>${t("holidaysIntroTitle")}</h2><p>${t("holidaysIntro")}</p><p class="muted small">${t("holidayScopeNote")}</p></div><div class="intro-icon" aria-hidden="true">✦</div></section>
 <section class="card observance-panel"><div class="card-head"><div><h2>${t("observanceList")}</h2><p class="muted small">${t("readOnlyObservances")}</p></div><span class="pill gold-pill">${rows.length} ${t("listed")}</span></div>
 ${loadError?`<div class="empty-state"><strong>${t("holidayLoadErrorTitle")}</strong><p>${t("holidayLoadError")}</p></div>`:`<div class="field search-field"><label for="holidaySearch">${t("searchObservances")}</label><input id="holidaySearch" type="search" placeholder="${t("searchObservancesPlaceholder")}"></div><div class="table-wrap"><table class="observance-table"><thead><tr><th>${t("observance")}</th><th>${t("ethiopianDate")}</th><th>${t("classification")}</th><th>${t("sourceStatus")}</th></tr></thead><tbody id="holidayRows">${rows.map(h=>`<tr data-holiday-search="${esc(`${h.nameEn} ${h.nameAm} ${h.kind}`.toLowerCase())}"><td><strong>${esc(settings.language==="am"?h.nameAm:h.nameEn)}</strong><div class="muted small">${esc(settings.language==="am"?h.nameEn:h.nameAm)}</div></td><td>${number(h.ethiopianDay)} ${monthName(h.ethiopianMonth)}</td><td><span class="pill">${esc(h.kind)}</span></td><td><span class="pill ${h.status==="verified"?"verified-pill":"review-pill"}">${h.status==="verified"?t("sourceVerified"):t("needsSourceReview")}</span>${h.sourceName?`<div class="muted small">${esc(h.sourceName)}</div>`:""}${h.verification?`<div class="muted small">${esc(h.verification)}</div>`:""}</td></tr>`).join("")}</tbody></table></div><div id="holidayNoResults" class="empty" hidden>${t("noHolidayResults")}</div>`}
 </section>`;
 const search=$("#holidaySearch");
 if(search)search.addEventListener("input",()=>{const query=search.value.trim().toLocaleLowerCase();let shown=0;document.querySelectorAll("[data-holiday-search]").forEach(row=>{const match=row.dataset.holidaySearch.includes(query);row.hidden=!match;if(match)shown++;});$("#holidayNoResults").hidden=shown!==0;});
}
function renderEvents(editId=null, filter="all"){
 const allEvents=getEvents().filter(e=>e&&typeof e.id==="string"&&typeof e.title==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e.gregorian));
 const todayIso=formatGregorian(ethiopianToGregorian(todayEthiopian().year,todayEthiopian().month,todayEthiopian().day));
 const editing=editId?allEvents.find(e=>e.id===editId):null;
 const visible=allEvents.filter(e=>filter==="upcoming"?e.gregorian>=todayIso:filter==="past"?e.gregorian<todayIso:true).sort((a,b)=>a.gregorian.localeCompare(b.gregorian));
 const initialEth=editing?.ethiopian?.split("-").map(Number)??[selected.year,selected.month,selected.day];
 const initialG=editing?.gregorian??gDate(selected);
 const upcomingCount=allEvents.filter(e=>e.gregorian>=todayIso).length;
 const pastCount=allEvents.length-upcomingCount;
 content.innerHTML=`<section class="page-intro events-intro"><div><span class="eyebrow-tag">${t("personalWorkspace")}</span><h2>${t("eventsIntroTitle")}</h2><p>${t("eventsIntro")}</p><p class="muted small">${t("eventPrivacyNote")}</p></div><div class="intro-icon" aria-hidden="true">▣</div></section>
 <div class="event-stats"><section class="card event-stat"><span>${t("allEvents")}</span><strong>${allEvents.length}</strong></section><section class="card event-stat"><span>${t("upcoming")}</span><strong>${upcomingCount}</strong></section><section class="card event-stat"><span>${t("past")}</span><strong>${pastCount}</strong></section></div>
 <div class="grid grid-2 event-workspace"><section class="card event-form-card"><div class="section-heading"><span class="eyebrow-tag">${t("personalReminder")}</span><h2>${editing?t("editEvent"):t("addEvent")}</h2><p class="muted small">${t("eventFormHelp")}</p></div><form id="eventForm" style="margin-top:15px"><div class="field"><label for="eventTitle">${t("eventTitle")}</label><input id="eventTitle" required maxlength="90" value="${esc(editing?.title??"")}" placeholder="${t("eventTitlePlaceholder")}"></div><div class="field" style="margin-top:12px"><label for="eventType">${t("calendarType")}</label><select id="eventType"><option value="ethiopian">${t("ethiopian")}</option><option value="gregorian">${t("gregorian")}</option></select></div><div id="ethEventFields" class="form-grid" style="margin-top:12px"><div class="field"><label for="evy">${t("year")}</label><input id="evy" type="number" min="1" value="${initialEth[0]}"></div><div class="field"><label for="evm">${t("month")}</label><input id="evm" type="number" min="1" max="13" value="${initialEth[1]}"></div><div class="field"><label for="evd">${t("day")}</label><input id="evd" type="number" min="1" max="30" value="${initialEth[2]}"></div></div><div id="gregEventFields" class="field" style="display:none;margin-top:12px"><label for="evg">${t("gregorianDate")}</label><input id="evg" type="date" value="${initialG}"></div><div class="btn-row" style="margin-top:15px"><button class="btn" type="submit">${editing?t("updateEvent"):t("save")}</button>${editing?`<button class="btn secondary" type="button" id="cancelEdit">${t("cancel")}</button>`:""}</div></form></section>
 <section class="card event-list-card"><div class="card-head"><div><span class="eyebrow-tag">${t("yourReminders")}</span><h2>${t("personalEvents")}</h2></div><select id="eventFilter" aria-label="${t("filterEvents")}"><option value="all">${t("allEvents")}</option><option value="upcoming">${t("upcoming")}</option><option value="past">${t("past")}</option></select></div>${visible.length?`<div class="list" style="margin-top:12px">${visible.map(e=>`<div class="list-item event-list-item"><div><strong>${esc(e.title)}</strong><div class="event-dates"><span>${t("ethiopian")}: ${esc(eventEthiopianDate(e.ethiopian)||"—")}</span><span>${t("gregorian")}: ${esc(e.gregorian)}</span></div><span class="pill personal-pill">${t("personalReminder")}</span></div><div class="btn-row"><button class="btn secondary" data-edit="${esc(e.id)}">${t("edit")}</button><button class="btn danger" data-delete="${esc(e.id)}">${t("delete")}</button></div></div>`).join("")}</div>`:`<div class="empty-state"><div class="empty-icon" aria-hidden="true">＋</div><strong>${t("noEventsTitle")}</strong><p>${filter==="all"?t("noEventsHelp"):t("noEventsInFilter")}</p></div>`}</section></div>`;
 if(editing) $("#eventType").value=editing.inputType??"gregorian";
 const toggleDateFields=()=>{const eth=$("#eventType").value==="ethiopian";$("#ethEventFields").style.display=eth?"grid":"none";$("#gregEventFields").style.display=eth?"none":"grid";};
 $("#eventType").onchange=toggleDateFields;toggleDateFields();
 $("#eventFilter").value=filter;$("#eventFilter").onchange=()=>renderEvents(editId,$("#eventFilter").value);
 $("#cancelEdit")?.addEventListener("click",()=>renderEvents(null,filter));
 $("#eventForm").onsubmit=e=>{e.preventDefault();const title=$("#eventTitle").value.trim();if(!title){toast(t("emptyTitle"));return;}let g,eDate;try{if($("#eventType").value==="ethiopian"){eDate={year:Number($("#evy").value),month:Number($("#evm").value),day:Number($("#evd").value)};g=ethiopianToGregorian(eDate.year,eDate.month,eDate.day);}else{const v=$("#evg").value;if(!v)throw Error("Missing date");const [y,m,d]=v.split("-").map(Number);g={year:y,month:m,day:d};eDate=gregorianToEthiopian(y,m,d);if(formatGregorian(g)!==v)throw Error("Invalid date");}}catch{toast(t("invalidDate"));return;}
  const list=getEvents();const record={id:editing?editing.id:(crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`),title,gregorian:formatGregorian(g),ethiopian:`${eDate.year}-${eDate.month}-${eDate.day}`,inputType:$("#eventType").value};const next=editing?list.map(x=>x.id===editing.id?record:x):[...list,record];try{saveEvents(next);toast(editing?t("eventUpdated"):t("eventSaved"));renderEvents(null,filter);}catch{toast(t("storageError"));}};
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>renderEvents(b.dataset.edit,filter));
 document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{saveEvents(getEvents().filter(e=>e.id!==b.dataset.delete));toast(t("eventDeleted"));renderEvents(null,filter);});
}
function renderTime(){const x=getTraditionalTime();content.innerHTML=`<div class="grid grid-2"><section class="card"><p class="muted small">${t("standardTime")}</p><div class="big-number" id="standardClock">${x.standard}</div><span class="pill">Africa/Addis_Ababa</span></section><section class="card hero"><p class="muted small">${t("traditionalTime")}</p><div class="big-number gold" id="traditionalClock">${x.traditional}</div><p class="muted">${x.period==="Day"?t("daytime"):t("nighttime")}</p></section></div><p class="muted small" style="margin:15px 3px">Traditional Ethiopian time is commonly counted from 6:00 AM standard time. This display applies a six-hour clock shift and labels day/night.</p>`;}
function renderSettings(){content.innerHTML=`<section class="card"><h2>${t("settings")}</h2><div class="form-grid" style="margin-top:18px"><div class="field"><label>${t("language")||"Language"}</label><select id="settingLanguage"><option value="en">English</option><option value="am">አማርኛ</option></select></div><div class="field"><label>${t("theme")}</label><select id="settingTheme"><option value="light">${t("light")}</option><option value="dark">${t("dark")}</option></select></div><div class="field"><label>${t("numerals")}</label><select id="settingGeez"><option value="false">${t("arabic")}</option><option value="true">${t("geez")}</option></select></div><div class="field"><label>${t("showGregorian")}</label><select id="settingGregorian"><option value="true">On</option><option value="false">Off</option></select></div></div><button class="btn" id="saveSettings" style="margin-top:18px">${t("save")}</button></section><section class="card" style="margin-top:17px"><h2>Data management</h2><p class="muted small">Events and preferences are saved in this browser only. They are not synchronized to another device. Export your events before clearing browser data.</p><button class="btn secondary" id="exportEvents">Export events (JSON)</button></section>`;
 $("#settingLanguage").value=settings.language;$("#settingTheme").value=settings.theme;$("#settingGeez").value=String(settings.geez);$("#settingGregorian").value=String(settings.showGregorian);
 $("#saveSettings").onclick=()=>{settings={language:$("#settingLanguage").value,theme:$("#settingTheme").value,geez:$("#settingGeez").value==="true",showGregorian:$("#settingGregorian").value==="true"};saveSettings(settings);updateChrome();render();toast(t("settingsSaved"));};
 $("#exportEvents").onclick=()=>{const blob=new Blob([JSON.stringify(getEvents(),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="ethiopian-calendar-events.json";a.click();URL.revokeObjectURL(url);};
}
function render(){const renderToken=pageRenderGuard.begin();updateChrome();if(page==="dashboard")renderDashboard();else if(page==="calendar")renderCalendar();else if(page==="converter")renderConverter();else if(page==="holidays"){renderLoadingPage(t("loadingObservances"));renderHolidays(renderToken);}else if(page==="events")renderEvents();else if(page==="time")renderTime();else if(page==="settings")renderSettings();}
$("#navigation").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){setPage(b.dataset.page);$("#sidebar").classList.remove("open");}});
content.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)setPage(b.dataset.go);});
$("#menuToggle").onclick=()=>$("#sidebar").classList.toggle("open");
$("#quickLanguage").onchange=()=>{settings.language=$("#quickLanguage").value;saveSettings(settings);render();};
$("#themeToggle").onclick=()=>{settings.theme=settings.theme==="dark"?"light":"dark";saveSettings(settings);render();};
render();
setInterval(()=>{if(page==="time"){const x=getTraditionalTime();$("#standardClock").textContent=x.standard;$("#traditionalClock").textContent=x.traditional;}},1000);
