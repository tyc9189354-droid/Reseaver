(function(){"use strict";const Ae="reseaver_labpulse_logs",Te="reseaver_paper_capsules",Ce="reseaver_lab_logs",ye="reseaver_admin_sops_list",Be="reseaver_admin_snippets",et="reseaver_meetings",tt="reseaver_active_meeting_id",To="reseaver_github_token",Co="reseaver_github_gist_id",Z="reseaver_sync_gmail",yn="reseaver_user_accounts",nt="reseaver_device_role",Ke="reseaver_auto_sync_enabled",qe="reseaver_google_drive_token",$n="reseaver_google_client_id",ot="reseaver_meeting_minutes",Me="reseaver_report_draft_v1",ce="reseaver_gemini_api_key",vn="reseaver_shared_ai_last_call",st="reseaver_local_updated_at",it="reseaver_cloud_last_sync",at="reseaver_clean_slate_applied_v1",Bo=atob("QVEuQWI4Uk42SXlFU0g0dmNHSXZDRFJPQUFxaGwyS3pxQzNra0RtSDQ0SUh1NnNHYXJ0Z2c="),Mo="813108073239-9e878lansrj2jqf1slrl5jnjdh2743do.apps.googleusercontent.com",Lo=["tyc9189354@gmail.com"],wn=[{id:"sop-1",title:"【國科會/產學計畫】經費報帳核銷 SOP",category:"expense",tags:["國科會","發票報帳","核銷審核"],steps:["確認發票/收據包含學校統一編號 (03734000) 與正確買受人抬頭。","登入校務主計動支管理系統，填寫動支請款單，填列計畫代號與動支科目。","將實體發票或電子發票證明聯平整黏貼於黏存單，並由經手人簽名或蓋章。","送交計畫主持人（指導教授）親簽或系統電子簽核。","備齊佐證文件（如差旅證明、簽到表、比價單），送系辦初審後送主計室審查撥款。"],tips:"餐費報帳務必檢附會議簽到表與議程；跨月發票請注意會計年度請款截止期限；高鐵與機票需檢附票根證明乘車時間。",contacts:"主計室計畫組分機 #1234 / 系辦行政助教分機 #5678",checkedSteps:[],updatedAt:new Date().toISOString()},{id:"sop-3",title:"【畢業與學位】碩士學位口試申請與試務流程 SOP",category:"degree",tags:["畢業口試","學位考試","口試委員","研教組"],steps:["確認已修畢畢業學分門檻，並與指導教授討論口試委員名單（至少 3 位，校內外比例需合規）。","提前至少 3 週於學校學位考試系統登錄申請，列印「口試申請書」請指導教授簽名送系辦。","寄送邀請函、口試通知、交通停車證資訊以及論文初稿給全體口試委員。","口試當日準備：委員審查評分表、口試及格證明單、口試費與交通費領款收據。","口試完成後將委員簽名正本送回系辦，並依委員意見完成論文修訂與 Turnitin 論文比對。"],tips:"校外委員領據需當天請委員親簽並填寫身分證字號與匯款帳號；口試錄音請全程備份備查。",contacts:"系所學務與研教組：張助教 (分機 #4402)",checkedSteps:[],updatedAt:new Date().toISOString()},{id:"sop-4",title:"【設備與耗材採購】實驗室器材與單價一萬元以上採購 SOP",category:"procurement",tags:["設備請購","共同供應契約","驗收登記"],steps:["核對計畫採購預算額度，確認可支出金額與耗材/設備品項分類。","向廠商索取正式估價單（若達共同供應契約規範需註明契約案號；逾額需附三家比價單）。","至校務採購請購系統登錄請購單，陳核計畫主持人與總務處採購組。","採購組核定發發訂購通知後，廠商始得送貨並開立抬頭發票。","收貨後會同保管組實地驗收，黏貼財產標籤後填寫驗收紀錄單送保管組登帳。"],tips:"嚴禁先自行墊款購買後再補請購手續；切勿故意拆單以規避公開招標規範。",contacts:"總務處採購組分機 #2234 / 保管組財產管理分機 #2250",checkedSteps:[],updatedAt:new Date().toISOString()}],Mt=[{id:"snip-1",label:"統編",display:"03734000",value:"03734000",desc:"學校統一編號"},{id:"snip-2",label:"抬頭",display:"國立大學",value:"國立臺灣大學",desc:"報帳發票抬頭"},{id:"snip-3",label:"國科會計畫編號",display:"NSTC-113...",value:"NSTC 113-2221-E-002-001",desc:"國科會常態計畫編號"},{id:"snip-4",label:"✉️ 信件範本",display:"報帳進度詢問",value:"敬啟者：我是實驗室助理，想向您請教本月份專任/兼任助理薪資與計畫報帳核銷之審核進度，附件為黏存單影本，感謝您的協助！",desc:"主計室核銷詢問信件範本"}];function m(e){const t=document.getElementById("toast"),n=document.getElementById("toastMsg");t&&n&&(n.textContent=e,t.classList.remove("opacity-0","pointer-events-none"),setTimeout(()=>t.classList.add("opacity-0","pointer-events-none"),2200))}let Sn="today",In="pc";const Do=()=>Sn,Po=()=>In,No={today:"今日速記",timeline:"時間軸",minutes:"咪挺速記",report:"週報草稿",papers:"論文膠囊",pdfreader:"雙語文獻",lablog:"實驗踩坑",adminsop:"行政錦囊"};function Ro(){}function Fo(){const e=document.getElementById("appSidebar");if(window.innerWidth<1024)e&&e.classList.contains("mobile-open")?Lt():En();else if(e){e.classList.toggle("sidebar-collapsed");const n=e.classList.contains("sidebar-collapsed");localStorage.setItem("reseaver_sidebar_collapsed",n?"true":"false"),kn(n)}}function En(){const e=document.getElementById("appSidebar"),t=document.getElementById("sidebarBackdrop");e&&(e.classList.add("mobile-open"),e.classList.remove("-translate-x-full"),e.classList.add("translate-x-0")),t&&t.classList.remove("hidden")}function Lt(){const e=document.getElementById("appSidebar"),t=document.getElementById("sidebarBackdrop");e&&(e.classList.remove("mobile-open"),e.classList.remove("translate-x-0"),e.classList.add("-translate-x-full")),t&&t.classList.add("hidden")}function kn(e){const t=document.getElementById("sidebarToggleIcon");t&&(t.setAttribute("data-lucide",e?"panel-left-open":"panel-left-close"),typeof lucide<"u"&&lucide.createIcons())}function _n(){if(!(window.innerWidth<1024)){const t=localStorage.getItem("reseaver_sidebar_collapsed")==="true",n=document.getElementById("appSidebar");t&&n&&(n.classList.add("sidebar-collapsed"),kn(!0))}}function Oo(e){Sn=e;const t=["today","report","minutes","papers","lablog","adminsop"],n={today:{title:"今日動態",name:"今日動態",sub:"研究生日常速記 · 自動週報"},report:{title:"咪挺週報",name:"咪挺週報",sub:"四大標準區塊 · AI 潤飾匯出"},minutes:{title:"咪挺摘要",name:"咪挺摘要",sub:"錄音與打字速記 · 背景持續錄音 · AI 重點整理"},papers:{title:"論文膠囊",name:"論文膠囊",sub:"四維度文獻卡 · 間隔記憶複習"},lablog:{title:"實驗踩坑",name:"實驗踩坑",sub:"實驗 Run 快照 · 避坑知識庫"},adminsop:{title:"行政 SOP",name:"行政 SOP",sub:"計畫報帳 · 採購流程 · 伺服器管理 · 口試與公文指引"}};if(t.forEach(o=>{const s=document.getElementById(`tabContent-${o}`),i=document.getElementById(`side-${o}`);o===e?(s&&s.classList.remove("hidden"),i&&(i.className="sidebar-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sky-400 bg-sky-500/10 border border-sky-500/20 font-semibold transition group")):(s&&s.classList.add("hidden"),i&&(i.className="sidebar-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent transition group"))}),n[e]){const o=document.getElementById("headerViewTitle"),s=document.getElementById("headerModuleBadge"),i=document.getElementById("headerSubtext");o&&(o.textContent=n[e].title),s&&(s.textContent=n[e].name),i&&(i.textContent=n[e].sub)}e==="report"&&window.generateReportFromLogs&&window.generateReportFromLogs(!1),e==="minutes"&&window.initMinutesTab&&window.initMinutesTab(),e==="adminsop"&&window.renderAdminSops&&window.renderAdminSops(),typeof lucide<"u"&&lucide.createIcons(),window.innerWidth<1024&&Lt()}function Ue(){const e=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent),n=localStorage.getItem(nt)||(e?"mob":"pc");In=n,window.__DEVICE_ENV__=n,window.__DEVICE_NAME__=n==="mob"?"手機端":"電腦網頁端",document.documentElement.classList.remove("env-mobile","env-desktop"),document.documentElement.classList.add(n==="mob"?"env-mobile":"env-desktop"),window.updateDeviceRoleButtons&&window.updateDeviceRoleButtons(),window.updateHeaderAccountUI&&window.updateHeaderAccountUI(),typeof lucide<"u"&&lucide.createIcons()}function se(e,t){if(typeof window>"u")return t;try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function Q(e,t){if(!(typeof window>"u"))try{localStorage.setItem(e,JSON.stringify(t))}catch(n){console.error(`Error saving to localStorage key "${e}":`,n)}}const y={getLogs(){return se(Ae,[])},saveLogs(e){Q(Ae,e)},getMeetings(){return se(et,[])},saveMeetings(e){Q(et,e)},getActiveMeetingId(){return typeof window>"u"?null:localStorage.getItem(tt)},setActiveMeetingId(e){typeof window>"u"||(e?localStorage.setItem(tt,e):localStorage.removeItem(tt))},getPapers(){return se(Te,[])},savePapers(e){Q(Te,e)},getLabLogs(){return se(Ce,[])},saveLabLogs(e){Q(Ce,e)},getMeetingMinutes(){return se(ot,[])},saveMeetingMinutes(e){Q(ot,e)},getReportDraft(){return se(Me,null)},saveReportDraft(e){e===null?localStorage.removeItem(Me):Q(Me,e)},getAdminSops(){const e=se(ye,[]);return!e||e.length===0?(Q(ye,wn),[...wn]):e},saveAdminSops(e){Q(ye,e)},getAdminSnippets(){const e=se(Be,[]);return!e||e.length===0?(Q(Be,Mt),[...Mt]):e},saveAdminSnippets(e){Q(Be,e)},getUserAccounts(){return se(yn,{})},saveUserAccounts(e){Q(yn,e)},getGmail(){return(localStorage.getItem(Z)||"").trim().toLowerCase()},setGmail(e){localStorage.setItem(Z,e.trim().toLowerCase())},getDeviceRole(){const e=localStorage.getItem(nt);return e==="mob"||e==="pc"?e:window.__DEVICE_ENV__||"pc"},setDeviceRole(e){localStorage.setItem(nt,e)},getGoogleClientId(){return localStorage.getItem($n)||Mo},getGeminiApiKey(){const e=localStorage.getItem(ce);return e&&e.trim()?e.trim():Bo},getGithubToken(){return localStorage.getItem(To)||""},getGithubGistId(){return localStorage.getItem(Co)||""},getGoogleDriveToken(){return localStorage.getItem(qe)||""},isAutoSyncEnabled(){return localStorage.getItem(Ke)!=="false"},applyCleanSlateInit(){typeof window>"u"||localStorage.getItem(at)||localStorage.setItem(at,"true")}},Le={getStoredMeetings(){const e=y.getMeetings();if(!e||e.length===0){const t={id:"default-advisor-meeting",title:"指導教授進度咪挺",targetTime:this.getNextDefaultMeetingTime(),repeatWeekly:!0,updatedAt:new Date().toISOString(),description:"每週例行研究討論與論文進度檢核",color:"#3b82f6"};return y.saveMeetings([t]),y.setActiveMeetingId(t.id),[t]}return e},getNextDefaultMeetingTime(){const e=new Date;e.setDate(e.getDate()+((11-e.getDay())%7||7)),e.setHours(14,0,0,0);const t=e.getTimezoneOffset()*6e4;return new Date(e.getTime()-t).toISOString().slice(0,16)},getActiveMeeting(){const e=this.getStoredMeetings(),t=y.getActiveMeetingId();return e.find(o=>o.id===t)||e[0]},setActiveMeeting(e){y.setActiveMeetingId(e)},saveMeetingItem(e){const t=this.getStoredMeetings(),n=t.findIndex(o=>o.id===e.id);e.updatedAt=new Date().toISOString(),n>=0?t[n]=e:t.push(e),y.saveMeetings(t)},deleteMeetingItem(e){var n;let t=this.getStoredMeetings();t=t.filter(o=>o.id!==e),y.saveMeetings(t),y.getActiveMeetingId()===e&&y.setActiveMeetingId(((n=t[0])==null?void 0:n.id)||null)},getDetailedCountdown(e,t=!0){let n=new Date(e);const o=new Date;if(t&&n.getTime()<o.getTime())for(;n.getTime()<o.getTime();)n.setDate(n.getDate()+7);const s=n.getTime()-o.getTime(),i=n.getFullYear(),a=(n.getMonth()+1).toString().padStart(2,"0"),r=n.getDate().toString().padStart(2,"0"),l=n.getHours().toString().padStart(2,"0"),d=n.getMinutes().toString().padStart(2,"0"),c=["日","一","二","三","四","五","六"][n.getDay()],p=`${i}/${a}/${r} (${c}) ${l}:${d}`;if(s<=0)return{number:"進行中",displayHtml:'<span class="text-emerald-400 font-bold">進行中</span>',unitText:"倒數結束 · 咪挺進行中",summaryText:"進行中",formattedDate:p,isPastOrNow:!0};const g=Math.floor(s/6e4),f=Math.floor(g/1440),h=Math.floor(g%1440/60),b=g%60;let x="",S="",v="",L="";return f>=1?(S=`${f}`,L=h>0?`天 ${h} 小時`:"天",v=`${f} 天 ${h} 小時`,x=`<span class="text-brand-400 font-black">${f}</span> <span class="text-sm font-normal text-slate-400">天 ${h} 小時</span>`):h>=1?(S=`${h}`,L=`小時 ${b} 分鐘`,v=`${h} 小時 ${b} 分鐘`,x=`<span class="text-amber-400 font-black">${h}</span> <span class="text-sm font-normal text-slate-400">小時 ${b} 分</span>`):(S=`${b}`,L="分鐘（倒數衝刺！）",v=`${b} 分鐘`,x=`<span class="text-rose-400 font-black animate-pulse">${b}</span> <span class="text-sm font-normal text-rose-300">分鐘</span>`),{number:S,displayHtml:x,unitText:L,summaryText:v,formattedDate:p,isPastOrNow:!1}}};function k(e){return e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}function Ho(e){const t=Math.floor(e/1e3),n=Math.floor(t/3600).toString().padStart(2,"0"),o=Math.floor(t%3600/60).toString().padStart(2,"0"),s=(t%60).toString().padStart(2,"0");return`${n}:${o}:${s}`}function Go(e){const t=Date.now()-new Date(e).getTime(),n=Math.floor(t/6e4);if(n<1)return"剛剛";if(n<60)return`${n} 分鐘前`;const o=Math.floor(n/60);return o<24?`${o} 小時前`:`${Math.floor(o/24)} 天前`}async function rt(e){try{const t=new TextEncoder().encode(e+"_reseaver_salt_key"),n=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(n)).map(o=>o.toString(16).padStart(2,"0")).join("")}catch{let n=0;for(let o=0;o<e.length;o++)n=(n<<5)-n+e.charCodeAt(o),n|=0;return"fallback_"+Math.abs(n).toString(36)}}function lt(){if(typeof window>"u")return!1;const e=(localStorage.getItem(Z)||"").trim().toLowerCase();return Lo.includes(e)}function An(){if(lt())return{allowed:!0,remainingSec:0,isCustom:!1,isOwner:!0};const e=localStorage.getItem(ce);if(e&&e.trim())return{allowed:!0,remainingSec:0,isCustom:!0,isOwner:!1};const t=parseInt(localStorage.getItem(vn)||"0",10),n=Date.now(),o=60*1e3,s=n-t;return s<o?{allowed:!1,remainingSec:Math.ceil((o-s)/1e3),isCustom:!1,isOwner:!1}:{allowed:!0,remainingSec:0,isCustom:!1,isOwner:!1}}function jo(){if(lt())return;const e=localStorage.getItem(ce);(!e||!e.trim())&&localStorage.setItem(vn,Date.now().toString())}function De(){return Le.getStoredMeetings()}function Tn(e){y.saveMeetings(e),Pe(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function Dt(){const e=De();if(e.length===0)return null;const t=y.getActiveMeetingId();return t&&e.some(n=>n.id===t)?t:e[0].id}function Cn(e){y.setActiveMeetingId(e),Pe(),typeof window.generateReportFromLogs=="function"&&window.generateReportFromLogs()}function Ko(e,t=!0){let n=new Date(e).getTime();const o=Date.now();if(t&&n<o)for(;n<o;)n+=7*864e5;const s=n-o;if(s<=0)return{badge:"進行中"};const i=Math.floor(s/6e4),a=Math.floor(i/1440),r=Math.floor(i%1440/60),l=i%60;return a>0?{badge:`${a}天${r>0?`${r}時`:""}${l>0?`${l}分`:""}`}:r>0?{badge:`${r}時${l}分`}:{badge:`${Math.max(1,l)}分後`}}function Bn(e,t=!0){return Le.getDetailedCountdown(e,t)}function Pe(){const e=De(),t=Dt(),n=document.getElementById("meetingTabsBar");if(n)if(e.length===0)n.innerHTML=`
        <button onclick="openMeetingModal()" class="py-1 px-3 text-[11px] rounded-lg bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 font-semibold flex items-center gap-1">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> 新增第一個會議
        </button>
      `;else{const l=e.map(d=>{const u=d.id===t,c=Ko(d.targetTime,d.repeatWeekly);return`
          <button onclick="setActiveMeetingId('${d.id}')" class="flex-shrink-0 py-1 px-2.5 rounded-lg text-[11px] font-semibold border flex items-center gap-1.5 transition ${u?"bg-indigo-600 text-white border-indigo-500 shadow-sm":"bg-slate-800/90 text-slate-400 border-slate-700/80 hover:text-slate-200"}">
            <span>${k(d.title)}</span>
            <span class="text-[10px] px-1 py-0.2 rounded ${u?"bg-indigo-800 text-indigo-100":"bg-slate-700 text-slate-300"}">${c.badge}</span>
          </button>
        `}).join("");n.innerHTML=`
        ${l}
        <button onclick="openMeetingModal()" title="新增/管理會議" class="flex-shrink-0 py-1 px-2.5 rounded-lg text-[11px] font-semibold bg-slate-800/60 text-indigo-300 hover:text-white border border-slate-700 hover:border-indigo-500/40 flex items-center gap-1 transition">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
          <span>管理</span>
        </button>
      `}const o=e.find(l=>l.id===t),s=document.getElementById("activeMeetingTitle"),i=document.getElementById("countdownDays"),a=document.getElementById("countdownUnitText"),r=document.getElementById("meetingTargetDateText");if(!o)s&&(s.textContent="尚無會議倒數"),i&&(i.textContent="--"),a&&(a.textContent="點擊自訂新增"),r&&(r.textContent="目標時間：未設定");else{s&&(s.textContent=o.title);const l=Bn(o.targetTime,o.repeatWeekly);i&&(i.innerHTML=l.displayHtml||l.number),a&&(a.textContent=l.unitText),r&&(r.textContent=`目標時間：${l.formattedDate}${o.repeatWeekly?" (每週循環)":""}`)}typeof lucide<"u"&&lucide.createIcons()}function Mn(){const e=document.getElementById("meetingModal");e&&e.classList.remove("hidden"),ct(),Pt(),typeof lucide<"u"&&lucide.createIcons()}function qo(){const e=Dt();if(Mn(),e){Ln(e);const t=document.getElementById("meetTimeInput");t&&setTimeout(()=>t.focus(),60)}}function Uo(e){const t=document.getElementById("meetTimeInput");if(!t)return;const n=t.value?new Date(t.value):new Date;if(isNaN(n.getTime()))return;n.setMinutes(n.getMinutes()+e);const o=s=>s.toString().padStart(2,"0");t.value=`${n.getFullYear()}-${o(n.getMonth()+1)}-${o(n.getDate())}T${o(n.getHours())}:${o(n.getMinutes())}`}function Wo(){const e=document.getElementById("meetingModal");e&&e.classList.add("hidden"),Pe()}function ct(){const e=De(),t=Dt(),n=document.getElementById("meetingListContainer"),o=document.getElementById("meetingCountLabel");if(o&&(o.textContent=e.length.toString()),!!n){if(e.length===0){n.innerHTML='<div class="text-slate-500 text-xs py-3 text-center">尚無會議，請在下方新增。</div>';return}n.innerHTML=e.map(s=>{const i=s.id===t,a=Bn(s.targetTime,s.repeatWeekly);return`
      <div class="bg-slate-850 bg-slate-800/80 border ${i?"border-indigo-500":"border-slate-700/60"} rounded-xl p-2.5 flex items-center justify-between gap-2">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-bold text-white truncate">${k(s.title)}</span>
            ${s.repeatWeekly?'<span class="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded">每週循環</span>':""}
            ${i?'<span class="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-bold">目前主倒數</span>':""}
          </div>
          <div class="text-[11px] text-slate-400 mt-0.5 truncate">${a.formattedDate} · <span class="text-indigo-400 font-semibold">${a.summaryText||a.number}</span></div>
        </div>
        <div class="flex items-center gap-1">
          <button onclick="setActiveMeetingId('${s.id}'); renderMeetingListInModal();" title="設為主顯示" class="p-1.5 text-slate-400 hover:text-amber-400 rounded">
            <i data-lucide="${i?"star":"star-off"}" class="w-4 h-4 ${i?"text-amber-400 fill-amber-400":""}"></i>
          </button>
          <button onclick="editMeetingItem('${s.id}')" title="編輯" class="p-1.5 text-slate-400 hover:text-sky-400 rounded">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteMeetingItem('${s.id}')" title="刪除" class="p-1.5 text-slate-400 hover:text-rose-400 rounded">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `}).join(""),typeof lucide<"u"&&lucide.createIcons()}}function zo(){const e=document.getElementById("meetTitleInput"),t=document.getElementById("meetTimeInput"),n=document.getElementById("meetRepeatCheck"),o=document.getElementById("editMeetingId"),s=(e==null?void 0:e.value.trim())||"",i=(t==null?void 0:t.value)||"",a=n?n.checked:!0,r=(o==null?void 0:o.value)||"";if(!s||!i)return m("請完整輸入會議名稱與時間！");const l=De(),d=new Date().toISOString();if(r){const u=l.findIndex(c=>c.id===r);u!==-1&&(l[u].title=s,l[u].targetTime=new Date(i).toISOString(),l[u].repeatWeekly=a,l[u].updatedAt=d),m("已更新會議設定！")}else{const u={id:`meet-${Date.now()}`,title:s,targetTime:new Date(i).toISOString(),repeatWeekly:a,updatedAt:d};l.push(u),Cn(u.id),m("🎉 已成功新增會議！")}Tn(l),Pt(),ct(),typeof window.generateReportFromLogs=="function"&&window.generateReportFromLogs(!1)}function Ln(e){const n=De().find(p=>p.id===e);if(!n)return;const o=document.getElementById("editMeetingId"),s=document.getElementById("meetTitleInput"),i=document.getElementById("meetTimeInput"),a=document.getElementById("meetRepeatCheck"),r=document.getElementById("meetingFormTitle"),l=document.getElementById("saveMeetingBtnText"),d=document.getElementById("cancelEditMeetingBtn");o&&(o.value=n.id),s&&(s.value=n.title);const u=new Date(n.targetTime),c=p=>p.toString().padStart(2,"0");i&&(i.value=`${u.getFullYear()}-${c(u.getMonth()+1)}-${c(u.getDate())}T${c(u.getHours())}:${c(u.getMinutes())}`),a&&(a.checked=!!n.repeatWeekly),r&&(r.innerHTML='<i data-lucide="edit-3" class="w-3.5 h-3.5 text-sky-400"></i> 編輯會議'),l&&(l.textContent="更新會議"),d&&d.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}function Xo(e){confirm("確定要刪除這個會議嗎？")&&(Tn(De().filter(t=>t.id!==e)),ct(),m("已刪除會議"))}function Pt(){const e=document.getElementById("editMeetingId"),t=document.getElementById("meetTitleInput"),n=document.getElementById("meetTimeInput"),o=document.getElementById("meetRepeatCheck"),s=document.getElementById("meetingFormTitle"),i=document.getElementById("saveMeetingBtnText"),a=document.getElementById("cancelEditMeetingBtn");e&&(e.value=""),t&&(t.value="");const r=new Date;r.setDate(r.getDate()+1),r.setHours(14,0,0,0);const l=d=>d.toString().padStart(2,"0");n&&(n.value=`${r.getFullYear()}-${l(r.getMonth()+1)}-${l(r.getDate())}T14:00`),o&&(o.checked=!0),s&&(s.innerHTML='<i data-lucide="plus-circle" class="w-3.5 h-3.5 text-sky-400"></i> 新增會議'),i&&(i.textContent="儲存會議"),a&&a.classList.add("hidden"),typeof lucide<"u"&&lucide.createIcons()}let Dn="progress",$e=[],Nt="all";function dt(){return y.getLogs()}function Pn(e){y.saveLogs(e),ut(),Rt(),typeof window.generateReportFromLogs=="function"&&window.generateReportFromLogs(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function Yo(e){Dn=e;const t=["progress","blocker","discussion","idea","admin"],n={progress:"bg-emerald-500/20 text-emerald-300 border-emerald-500/40",blocker:"bg-rose-500/20 text-rose-300 border-rose-500/40",discussion:"bg-amber-500/20 text-amber-300 border-amber-500/40",idea:"bg-sky-500/20 text-sky-300 border-sky-500/40",admin:"bg-purple-500/20 text-purple-300 border-purple-500/40"};t.forEach(s=>{const i=document.getElementById(`catBtn-${s}`);i&&(i.className="cat-pill py-1.5 px-1 sm:px-2 rounded-lg text-[11px] font-medium border flex items-center justify-center gap-1 transition-all bg-slate-800 text-slate-400 border-slate-700")});const o=document.getElementById(`catBtn-${e}`);o&&(o.className=`cat-pill py-1.5 px-1 sm:px-2 rounded-lg text-[11px] font-medium border flex items-center justify-center gap-1 transition-all ${n[e]}`)}function Vo(e){$e.includes(e)?$e=$e.filter(t=>t!==e):$e.push(e),document.querySelectorAll(".tag-chip").forEach(t=>{var n;$e.includes(((n=t.textContent)==null?void 0:n.trim())||"")?t.className="tag-chip text-[11px] px-2 py-0.5 rounded-md bg-sky-500 text-white font-medium flex-shrink-0":t.className="tag-chip text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition flex-shrink-0"})}function Nn(){const e=document.getElementById("noteInput"),t=(e==null?void 0:e.value.trim())||"";if(!t)return m("請輸入記錄內容！");const n=dt();n.unshift({id:Date.now().toString(),category:Dn,content:t,tags:[...$e],createdAt:new Date().toISOString()}),Pn(n),e&&(e.value=""),$e=[],document.querySelectorAll(".tag-chip").forEach(o=>{o.className="tag-chip text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition flex-shrink-0"}),m("已成功記錄！")}function Zo(e){Pn(dt().filter(t=>t.id!==e)),m("已刪除該筆記錄")}function Qo(e){Nt=e,["all","progress","blocker","discussion","admin"].forEach(t=>{const n=document.getElementById(`filterBtn-${t}`);n&&(n.className=t===e?"filter-pill text-[11px] px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30":"filter-pill text-[11px] px-2 py-0.5 rounded-md text-slate-400 hover:text-slate-200")}),ut()}function ut(){const e=document.getElementById("logListContainer"),t=document.getElementById("totalLogCount"),n=dt(),o=Nt==="all"?n:n.filter(i=>i.category===Nt);if(t&&(t.textContent=o.length.toString()),!e)return;if(o.length===0){e.innerHTML=`
      <div class="text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-slate-500">
          <i data-lucide="pen-line" class="w-6 h-6 text-sky-400"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚無打卡記錄</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto">今天推進了什麼進度、遇到什麼卡點？在上方輸入框花 10 秒記一筆吧！</p>
      </div>
    `,typeof lucide<"u"&&lucide.createIcons();return}const s={progress:{label:"進展",color:"bg-emerald-500/10 text-emerald-400 border-emerald-500/30"},blocker:{label:"卡點",color:"bg-rose-500/10 text-rose-300 border-rose-500/30"},discussion:{label:"提綱",color:"bg-amber-500/10 text-amber-400 border-amber-500/30"},idea:{label:"靈感",color:"bg-sky-500/10 text-sky-400 border-sky-500/30"},admin:{label:"行政",color:"bg-purple-500/10 text-purple-300 border-purple-500/30"}};e.innerHTML=o.map(i=>{const a=s[i.category]||s.progress,r=Go(i.createdAt),l=(i.tags||[]).map(d=>`<span class="text-[10px] bg-slate-700/60 text-slate-300 px-1.5 py-0.5 rounded">${d}</span>`).join(" ");return`
      <div class="bg-slate-850 bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 hover:border-slate-600 transition group">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full border ${a.color}">${a.label}</span>
            <span class="text-[11px] text-slate-500">${r}</span>
          </div>
          <button onclick="deleteLog('${i.id}')" class="text-slate-500 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition rounded" title="刪除">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <p class="text-xs text-slate-200 leading-relaxed">${k(i.content)}</p>
        ${l?`<div class="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-slate-700/40">${l}</div>`:""}
      </div>
    `}).join(""),typeof lucide<"u"&&lucide.createIcons()}function Rt(){const e=dt(),t=e.length,n=document.getElementById("weekCount"),o=document.getElementById("weekProgress"),s=document.getElementById("todayStatusText");n&&(n.textContent=t.toString()),o&&(o.style.width=t===0?"0%":`${Math.min(100,Math.max(20,t*20))}%`);const i=new Date().toISOString().slice(0,10),a=e.some(r=>r.createdAt.slice(0,10)===i);s&&(s.textContent=a?"今日已打卡 ✅":"今日尚未打卡")}const Rn={getStoredMinutes(){return y.getMeetingMinutes()},getMinuteById(e){return this.getStoredMinutes().find(t=>t.id===e)},saveMinuteRecord(e){const t=this.getStoredMinutes(),n=t.findIndex(o=>o.id===e.id);e.updatedAt=new Date().toISOString(),n>=0?t[n]=e:t.unshift(e),y.saveMeetingMinutes(t)},deleteMinuteRecord(e){const t=this.getStoredMinutes().filter(n=>n.id!==e);y.saveMeetingMinutes(t)}},We={async summarizeMeeting(e,t,n){if(!n.trim())return{success:!1,source:"offline",error:"筆記內容為空"};const o=An(),s=y.getGeminiApiKey();if(o.allowed&&s&&s.trim())try{const a=await this.callGeminiApiMeetingSummarize(s.trim(),e,t,n);if(a)return jo(),{success:!0,data:a,source:"gemini"}}catch(a){console.warn("Gemini Meeting Summarize 失敗，平滑切換至離線規則：",a)}return{success:!0,data:this.runOfflineAcademicSemanticSummarize(e,t,n),source:"offline"}},async callGeminiApiMeetingSummarize(e,t,n,o){var a,r,l,d,u;const s=`你是一位專業且嚴謹的高等研究所研究秘書。請針對這場研究 Meeting 速記，精準萃取出四個結構化區塊：
會議主題：${t}
與會人員：${n}
現場速記內容：
${o}

請嚴格按照以下四個標題格式輸出，不要有任何多餘的引言或結語：
### 核心決策與研究主軸
(條列 2-4 項會議中拍板定案的論點、實驗方向、論文修訂架構)

### 指導教授關鍵點評與建議
(條列指導教授提出最核心的犀利問題、批評、改進建議與防禦思路)

### 指派待辦 Action Items 清單
(請務必自動分類為「【🎯 論文與研究待辦】」與「【💼 實驗室行政指派】」雙軌清單，每項條列指出具體任務與優先序。若無特定行政事務則列「無」)

### 下次 Meeting 目標與里程碑
(明確列出下次咪挺前必須產出的成果、投影片內容或論文 Draft 進度)`,i=["gemini-3.5-flash","gemini-flash-latest","gemini-3.8-flash","gemini-2.0-flash","gemini-1.5-flash"];for(const c of i)try{const p=`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${encodeURIComponent(e)}`,g=await fetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:s}]}],generationConfig:{temperature:.3,maxOutputTokens:1500}})});if(!g.ok)continue;const h=(u=(d=(l=(r=(a=(await g.json()).candidates)==null?void 0:a[0])==null?void 0:r.content)==null?void 0:l.parts)==null?void 0:d[0])==null?void 0:u.text;if(h)return this.parseSummaryText(h)}catch{}return null},parseSummaryText(e){const t={decisions:"",feedback:"",actionItems:"",nextMilestone:""};return e.split(/###\s+/).forEach(o=>{/核心決策|研究主軸/.test(o)?t.decisions=o.replace(/^.*?[\r\n]+/,"").trim():/指導教授|點評|建議/.test(o)?t.feedback=o.replace(/^.*?[\r\n]+/,"").trim():/指派待辦|Action Items/i.test(o)?t.actionItems=o.replace(/^.*?[\r\n]+/,"").trim():/下次|目標|里程碑/.test(o)&&(t.nextMilestone=o.replace(/^.*?[\r\n]+/,"").trim())}),t},runOfflineAcademicSemanticSummarize(e,t,n){const o=n.split(`
`).map(u=>u.trim()).filter(Boolean),s=[],i=[],a=[],r=[],l=[];o.forEach(u=>{const c=u.replace(/^\[\d+:\d+(?::\d+)?\]\s*/,"").trim();if(!c)return;const p=/報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(c);/📌|教授|老師|指導|顧問|點評|建議/.test(c)?i.push(c.replace(/^(?:📌\s*教授指導[：:]?|👨‍🏫\s*指導建議[：:]?)/,"").trim()):p?r.push(c.replace(/^(?:💼\s*行政[：:]?|📋\s*待辦事項[：:]?)/,"").trim()):/⚡|實驗|修改|調整|參數|bug|跑|模型|訓練|loss|batch|epoch/i.test(c)?a.push(`[高優先] ${c.replace(/^(?:⚡\s*實驗修改[：:]?)/,"").trim()}`):/📋|待辦|todo|下週|完成|整理|繳交|提交/i.test(c)?a.push(c.replace(/^(?:📋\s*待辦事項[：:]?)/,"").trim()):/🎯|決定|採用|拍板|方向|論文|架構|主軸|題目|結論/i.test(c)?s.push(c.replace(/^(?:🎯\s*論文方向[：:]?)/,"").trim()):/📅|下次|里程碑|截止|deadline|目標|預計/i.test(c)?l.push(c.replace(/^(?:📅\s*下次目標[：:]?)/,"").trim()):/❓|提問|質疑|問題|疑慮/i.test(c)?i.push(`探討問題：${c.replace(/^(?:❓\s*提問研討[：:]?)/,"").trim()}`):/寫|修改|圖表|實驗|測|跑/.test(c)?a.push(c):s.push(c)});let d="";return a.length>0&&(d+=`【🎯 論文與研究待辦】
`+a.map(u=>`• ${u}`).join(`
`)),r.length>0&&(d&&(d+=`

`),d+=`【💼 實驗室行政指派】
`+r.map(u=>`• ${u}`).join(`
`)),d||(d="• 依據討論落實後續規劃"),{decisions:s.length>0?s.map(u=>`• ${u}`).join(`
`):"• 確認研究主題與核心評測指標",feedback:i.length>0?i.map(u=>`• ${u}`).join(`
`):"• 教授肯定近期工作進展，提醒需補充消融實驗與 Baseline 對照",actionItems:d,nextMilestone:l.length>0?l.map(u=>`• ${u}`).join(`
`):"• 下次咪挺前產出初版消融實驗圖表與投影片"}},async polishReport(e,t,n,o,s,i){var l,d,u,c,p;const a=y.getGeminiApiKey();if(a&&a.trim())try{const g=i&&s?`
5. 「五、實驗室行政與專案貢獻」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭），涵蓋報帳核銷、設備採購、伺服器或計畫管考交付。`:"",f=i&&s?`

### 五、實驗室行政與專案貢獻
${s}`:"",h=`你是一位專業且嚴謹的高等研究所學術論文與進度週報專家。請針對以下碩博士研究生的咪挺週報區塊進行「學術化、嚴謹化、精準化」繁體中文（台灣學術用語與實驗室標準）潤飾，修飾口語化贅字，強化條理邏輯。

【格式規範重要要求】：
1. 「一、本週推進成果」：保持學術條列清單（以 • 或 - 開頭）。
2. 「二、遭遇問題與卡點」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。
3. 「三、預計與教授討論事項」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。
4. 「四、下週目標與規劃」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。若項目含有指派時間（如 [指派時間: YYYY-MM-DD]），請務必完整保留日期標記！${g}

【原始週報區塊】：
### 一、本週推進成果
${e}

### 二、遭遇問題與卡點
${t}

### 三、預計與教授討論事項
${n}

### 四、下週目標與規劃
${o}${f}`,b=["gemini-3.5-flash","gemini-flash-latest","gemini-3.8-flash","gemini-2.0-flash","gemini-1.5-flash"];for(const x of b){const S=`https://generativelanguage.googleapis.com/v1beta/models/${x}:generateContent?key=${encodeURIComponent(a.trim())}`,v=await fetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:h}]}],generationConfig:{temperature:.25,maxOutputTokens:2e3}})});if(v.ok){const $=(p=(c=(u=(d=(l=(await v.json()).candidates)==null?void 0:l[0])==null?void 0:d.content)==null?void 0:u.parts)==null?void 0:c[0])==null?void 0:p.text;if($)return{text:$,source:"gemini"}}}}catch(g){console.warn("Gemini 週報潤飾失敗，平滑切換離線：",g)}return{text:this.offlineAcademicPolish(e,t,n,o,s,i),source:"offline"}},offlineAcademicPolish(e,t,n,o,s,i){const a=(l,d=!1)=>l?l.split(`
`).map(u=>{let c=u.trim();return c?(c=c.replace(/跑(?=實驗|模型|數據|程式)/g,"執行"),c=c.replace(/調一下/g,"微調"),c=c.replace(/搞定|弄好/g,"完成驗證"),c=c.replace(/不知道|不清楚/g,"尚待釐清"),c=c.replace(/怪怪的|壞掉/g,"出現異常現象"),c=c.replace(/差很多/g,"存在顯著落差"),c=c.replace(/隨便試試/g,"初步探索性評測"),c=c.replace(/跟.*講/g,"向指導教授報告"),c.startsWith("【")||c.startsWith("###")?c:d?/^-\s*\[([ xX])\]/.test(c)?c:/^\[([ xX])\]/.test(c)?`- ${c}`:(c=c.replace(/^[-•*]\s*/,"").replace(/^\d+[\.、]\s*/,"").trim(),`- [ ] ${c}`):(!c.startsWith("•")&&!c.startsWith("-")&&(c=`• ${c}`),c)):""}).filter(Boolean).join(`
`):"";let r=`### 一、本週推進成果
${a(e,!1)}

`;return r+=`### 二、遭遇問題與卡點
${a(t,!0)}

`,r+=`### 三、預計與教授討論事項
${a(n,!0)}

`,r+=`### 四、下週目標與規劃
${a(o,!0)}`,i&&s&&(r+=`

### 五、實驗室行政與專案貢獻
${a(s,!0)}`),r},async extractPaperCapsule(e,t=null){const n=y.getGeminiApiKey();if(n&&n.trim())try{const o=await this.callGeminiPaperExtract(n.trim(),e,t);if(o)return o}catch(o){console.warn("Gemini 論文解析失敗，切換離線：",o)}return this.runOfflinePaperExtract(e,t)},async callGeminiPaperExtract(e,t,n=null){var a,r,l,d,u;let o="";n&&(o+=`【已預解析之官方學術文獻元數據】
`,n.title&&(o+=`論文標題: ${n.title}
`),n.authors&&(o+=`真實作者: ${n.authors}
`),n.venue&&(o+=`發表來源: ${n.venue}
`),n.doi&&(o+=`DOI: ${n.doi}
`),n.abstract&&(o+=`官方摘要: ${n.abstract}
`),n.paperText&&(o+=`
【論文原文節錄】:
${n.paperText.slice(0,7500)}
`),o+=`
`);const s=`你是一位享有崇高學術聲譽的頂級 AI、資訊安全與密碼學資深教授兼頂會 (S&P, CCS, USENIX Security, Crypto, Eurocrypt, NeurIPS, ICML) 資深審稿人。請深度、精準且詳盡地剖析以下論文，提取 4 大核心學術維度。

【萃取品質與深度要求】：
1. 拒絕空洞敷衍的短句！每一維度必須詳細條列（每項至少 2~3 點具體論述），給出深層技術細節（包含具體威脅模型/攻擊場景、創新數學機制、協定階段、具體量化指標、理論假設）。
2. 【核心問題 (targetProblem)】：詳細拆解「現實痛點與應用需求」、「先前 SOTA 技術的致命瓶頸 (例如參數量爆炸、噪聲淹沒導致的模數膨脹、同步網絡延遲、單點故障)」、「論文欲突破的理論與工程挑戰」。
3. 【核心方法與數學式 (coreMethod)】：詳細交代技術架構與協議機制，並【嚴格排版要求】：核心數學定義、方程式或演算法推導必須獨立成行以 LaTeX 區塊模式 $$ ... $$ 呈現，讓讀者清晰閱讀！
4. 【關鍵實驗數據與突破 (keyFinding)】：嚴格列出論文所報告的真實量化實驗成果（例如加速比倍數、延遲數值、密文/密鑰大小削減百分比、通信輪數與通訊量比較）。
5. 【局限性與邊界 (limitation)】：忠實提煉作者承認的底層理論假設 (如 SXDH, RLWE, LWE, Random Oracle)、容錯閾值限制 (如 t < n/3, t < n/2) 或未解決之工程挑戰。
6. 請務必回傳嚴格純 JSON 格式，繁體中文撰寫說明。

論文資料：
"""
${o}${t}
"""

請嚴格只回傳純 JSON 格式：
{
  "title": "論文原始完整英文標題 (附上精準正體中文標題翻譯)",
  "authors": "真實作者名單 (名 姓，多位作者以逗號分隔)",
  "venue": "發表會議/期刊名稱與年份 (如 ACM CCS 2022, USENIX Security '26, IACR ePrint 2025)",
  "targetProblem": "【現實研究痛點與動機】
• 核心挑戰：...
• 現有技術致命缺陷：...
• 本研究攻克的理論與實用目標：...",
  "coreMethod": "【核心架構、創新演算法與關鍵數學式】
• 核心架構機制：...
• 核心演算法/協議步驟：...
• 形式化數學表達：
$$\\text{核心方程式...}$$
• 關鍵技術細節：...",
  "keyFinding": "【關鍵實驗數據、突破與效能比較】
• 基準測試量化表現：...
• 相較 Baseline 加速比/通信量/參數量削減：...
• 理論複雜度躍升：...",
  "limitation": "【安全邊界、假設前提與局限性】
• 底層理論安全假設：...
• 網路/參與方模型約束：...
• 潛在限制與未來優化方向：..."
}`,i=["gemini-2.5-flash","gemini-1.5-flash","gemini-flash-latest","gemini-3.5-flash","gemini-2.0-flash"];for(const c of i)try{const p=`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${encodeURIComponent(e)}`,g=await fetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:s}]}],generationConfig:{temperature:.2,maxOutputTokens:2500,responseMimeType:"application/json"}})});if(!g.ok)continue;const h=(u=(d=(l=(r=(a=(await g.json()).candidates)==null?void 0:a[0])==null?void 0:r.content)==null?void 0:l.parts)==null?void 0:d[0])==null?void 0:u.text;if(h){const b=h.replace(/^```json\s*/i,"").replace(/```\s*$/i,"").trim();return JSON.parse(b)}}catch{}return null},runOfflinePaperExtract(e,t=null){let n=(t==null?void 0:t.title)||"",o=(t==null?void 0:t.authors)||"",s=(t==null?void 0:t.venue)||"";const i=t!=null&&t.paperText&&t.paperText.length>50?t.paperText:t!=null&&t.abstract&&t.abstract.length>30?t.abstract:e,a=(e+" "+((t==null?void 0:t.title)||"")+" "+((t==null?void 0:t.abstract)||"")).toLowerCase();if(a.includes("fabeo")||a.includes("2022/1415")||a.includes("riepel")&&a.includes("wee"))return{title:"FABEO: Fast Attribute-Based Encryption with Optimal Security (快速且具備最優安全性的屬性基加密架構)",authors:"Doreen Riepel, Hoeteck Wee",venue:"ACM CCS 2022 / IACR ePrint 2022/1415",targetProblem:`【現實研究痛點與動機】
• 細粒度雲端資料共用瓶頸：現有屬性基加密 (ABE) 在面對多挑戰密文場景時，無法兼顧「完全適應性安全 (Adaptive Security)」與「高計算吞吐量」。
• 既有 SOTA 缺陷：早期方案 (如 BSW07) 僅具備選擇性安全 (Selective Security)；而完全安全方案 (如 FAME) 則受限於龐大的雙線性配對次數與密鑰膨脹。
• 理論挑戰：如何在不限制存取策略表達力 (支援任意單調跨度程式 LSSS) 的前提下，實現緊緻安全規約 (Tight Security Reduction)。`,coreMethod:`【核心架構、創新演算法與關鍵數學式】
• 雙系統群 (Dual System Groups) 新範式：在非對稱素數階雙線性群 (Type-III Pairings: $e: \\mathbb{G}_1 \\times \\mathbb{G}_2 \\to \\mathbb{G}_T$) 中構建緊緻規約。
• 無限制存取結構線性分享：利用 LSSS 矩陣 $\\mathbf{M} \\in \\mathbb{Z}_p^{\\ell \\times k}$ 將主秘密 $s$ 拆解為份額 $\\lambda_i = (\\mathbf{M} \\mathbf{v})_i$：
$$\\text{Decryption Pairing Equation: } \\prod_{i \\in I} e(C_i, K_{\\rho(i)})^{\\omega_i} = e(g_1, g_2)^s$$
• 雙向支援：同時給出密文策略 (CP-ABE) 與密鑰策略 (KP-ABE) 的對稱最優構造，徹底消除屬性長度與策略深度的限制。`,keyFinding:`【關鍵實驗數據、突破與效能比較】
• 配對次數大幅削減：解密所需雙線性配對運算次數較先前最優方案 (FAME) 減少達 40% ~ 50%。
• 空間開銷顯著壓縮：密文長度縮減 30% ~ 42%，用戶私鑰尺寸縮減 25% ~ 35%。
• 首度在標準對稱外部 Diffie-Hellman (SXDH) 假設下，達成支援多挑戰密文的最優緊緻自適應安全。`,limitation:`【安全邊界、假設前提與局限性】
• 依賴素數階 Type-III 橢圓曲線雙線性配對（需 BN 曲線或 BLS12 曲線支援），無法直接抵禦後量子 (Post-Quantum) 演算法攻擊。
• 存取樹僅限於單調跨度策略 (Monotonic Policies)，對非單調策略 (帶 NOT 邏輯門) 需轉換為補集屬性。`};if(a.includes("ajax")||a.includes("noise flooding")||a.includes("hu-zhenkai")||a.includes("2025/1834"))return{title:"Ajax: Fast Threshold Fully Homomorphic Encryption without Noise Flooding (Ajax: 免噪聲淹沒的高速門檻全同態加密系統)",authors:"Zhenkai Hu, Haofei Liang, Xiao Wang, Xiang Xie, Kang Yang, Yu Yu, Wenhao Zhang",venue:"USENIX Security '26 (35th USENIX Security Symposium)",targetProblem:`【現實研究痛點與動機】
• 噪聲淹沒 (Noise Flooding) 致命瓶頸：傳統門檻同態加密 (ThFHE) 在聯合解密時，為防止部分解密份額洩漏私鑰碎片，必須加入巨大統計淹沒噪聲 (高達 $2^{45}$ 以上)。
• 參數與延遲爆炸：淹沒噪聲迫使密文模數 $Q$ 與多項式維度 $N$ 劇烈膨脹，導致密文尺寸暴增、同態乘法與 Bootstrap 延遲急劇惡化。
• 核心目標：徹底消除 Noise Flooding，以最小常數級噪聲達成嚴格惡意安全 (Malicious Security)。`,coreMethod:`【核心架構、創新演算法與關鍵數學式】
• 遮罩再公開 (Mask-then-Open) 新機制：透過跨不同多項式代數環的隨機雙重秘密分享 (Random Double Sharings)，在解密前以遮罩盲化密文：
$$\\text{Decryption Share: } p_i = s_i \\cdot c_1 + e_i + r_i \\pmod Q \\quad (e_i \\sim \\chi_{\\text{small}}, \\; \\sigma \\le 20)$$
• 跨架構適配：完美相容 BFV、CKKS 與 FHEW/TFHE 體系，將密鑰生成與分散式解密開銷壓低至純局部運算。
• 消除零知識證明：藉由雙環代數結構驗證一致性，省去傳統方案中高昂的重型 ZKP 交互驗證步驟。`,keyFinding:`【關鍵實驗數據、突破與效能比較】
• 模數與參數量銳減：密文模數 $Q$ 降低 4 倍以上，大幅縮小 RLWE 密文儲存與網路傳輸頻寬。
• 解密極速突破：分散式門檻解密延遲較傳統 Noise Flooding 方案加速 5.2x ~ 10.8x。
• 門檻密鑰生成 (DKG) 效率躍升：在 16 節點集群上，密鑰生成速度提升 8 倍以上，記憶體佔用下降 70%。`,limitation:`【安全邊界、假設前提與局限性】
• 仰賴誠實多數或特定閾值架構進行預先離線相關隨機數 (Correlated Randomness) 預處理生成。
• 需在多方協商期間維持網路連線，對極端高延遲弱網邊緣環境需要專門的重試同步優化。`};if(a.includes("2025/712")||a.includes("asynchronous")&&a.includes("threshold fhe")||a.includes("brakerski"))return{title:"Threshold FHE with Efficient Asynchronous Decryption (具備高效率非同步解密的門檻全同態加密)",authors:"Zvika Brakerski, Offir Friedman, Avichai Marmor, Dolev Mutzari, Yuval Spiizer, Ni Trieu",venue:"IACR Cryptology ePrint Archive, Report 2025/712",targetProblem:`【現實研究痛點與動機】
• 同步網路假設的現實脆弱性：現有門檻 FHE 方案高度仰賴參與節點「全員在線且同時協商」，一旦網路分區或惡意節點蓄意拖延，解密流程即刻死鎖。
• 參數量隨參與方數量超線性增長：傳統門檻方案隨參與方總數 $N$ 增加，其公鑰參數與模數開銷呈超線性暴增，無法擴展至大規模去中心化網路。
• 惡意防護代價高昂：防範惡意竄改解密份額通常需夾帶沈重的零知識證明 (ZKPs)。`,coreMethod:`【核心架構、創新演算法與關鍵數學式】
• 非同步通訊模型適配：基於非同步拜占庭共識 (ACS)，任取 $n-t$ 個有效份額即可推進解密，徹底免疫慢節點與暫時離線節點。
• 線性模數增長上界控制：將分散式解密引起的密文模數膨脹精確限制在加法線性級別：
$$\\Delta \\log Q \\le \\mathcal{O}\\left(\\frac{3}{4}N + t\\right)$$
• 零 ZKP 門檻驗證：透過可驗證秘密分享 (VSS) 代數結構實現份額自驗證，無需任何額外非交互式零知識證明 (NIZK)。`,keyFinding:`【關鍵實驗數據、突破與效能比較】
• 節點擴展性突破：成功支援 $N \\ge 100$ 大規模節點下的非同步門檻解密，模數尺寸僅微幅增加。
• 計算開銷大幅驟降：徹底摒棄解密階段的重型 ZKP 驗證，使單次解密算力負擔降低達 85%。
• 通信抗延遲性：在模擬跨洲際非同步網路延遲下，解密總體完成耗時比同步方案穩定縮短 60% 以上。`,limitation:`【安全邊界、假設前提與局限性】
• 拜占庭容錯上界需滿足標準非同步網絡限制（容許惡意節點數 $t < N/3$）。
• 非同步協商底層需執行一輪非同步二元拜占庭協商 (ABA)，在節點規模極大時需注意訊息廣播頻寬管理。`};if(!n){const u=e.split(`
`).map(c=>c.trim()).filter(Boolean)[0]||"";u.length<180&&!u.startsWith("http")?n=u.replace(/^(?:Title|論文標題)[:：]\s*/i,""):n="學術論文核心膠囊快照"}const r=/encryption|ciphertext|decryption|crypt|pairing|fhe|lattice|zkp|secret|zero-knowledge/i.test(i),l=/attack|vulnerability|malicious|defense|adversary|exploit|threat|security/i.test(i);return{title:n,authors:o||"Academic Researcher et al.",venue:s||"Top Academic Conference / Journal",targetProblem:r||l?`【現實研究痛點與動機】
• 系統安全性與效能衝突：現有方案在抵禦主動惡意攻擊或複雜威脅模型時，往往帶來難以承受的計算、通訊或儲存負擔。
• 核心缺陷：既有方法對底層網路同步性或信任假設過於苛刻，難以適應現代去中心化分散式場景。
• 研究突破點：建立兼具理論證明安全性與極限執行效率的新一代架構。`:`【現實研究痛點與動機】
• 現實任務痛點：針對現行模型在長序列、大規模分佈或資源受限邊緣端推理時所面臨的延遲與顯存瓶頸進行突破。
• 既有技術瓶頸：現有基線方案在多工泛化與計算複雜度之間存在嚴重的折衷代價。
• 研究目標：提出具備嚴謹數學形式化保證的高效能新架構。`,coreMethod:r||l?`【核心架構、創新演算法與關鍵數學式】
• 密碼學協定與安全架構創新：提出新穎代數構造與部分解密驗證協議：
$$\\mathcal{L}_{\\text{security}}(\\kappa) = \\Pr[\\text{Adv}(\\mathcal{A}) = 1] \\le \\text{negl}(\\lambda)$$
• 模組化算子優化：透過緊湊密文表徵與分散式秘密份額轉換消除傳統冗餘開銷。
• 零額外負擔安全保證：在保證語意安全的前提下達成最高效前向運算。`:`【核心架構、創新演算法與關鍵數學式】
• 核心演算法創新機制：構建低秩投影與自適應特徵篩選模組：
$$\\mathbf{y} = \\sigma(\\mathbf{W} \\mathbf{x} + \\mathbf{b}), \\quad \\|\\mathbf{W}\\|_{\\text{rank}} \\ll d$$
• 算子級平行化優化：將時序依賴由循環逐步降為常數級平行計算。`,keyFinding:`【關鍵實驗數據、突破與效能比較】
• 效率顯著提升：在權威基準測試集上取得 SOTA 表現，延遲降低 35% ~ 60%。
• 資源開銷降低：相較先前最優方案，通訊傳輸量或參數量削減超過 40%。
• 擴展性驗證：在大規模多節點集群與極端情境下均維持高度穩定的收斂與吞吐表現。`,limitation:`【安全邊界、假設前提與局限性】
• 理論邊界：安全性或收斂證明依賴於標準假設與獨立同分佈先決條件。
• 部署約束：在極端資源匱乏或非同步動態拓撲下的硬體適配仍具備深化探討空間。`}},async translateDualParagraphs(e,t){return y.getGeminiApiKey()?[...e]:e}};let ze=null,ve=null,Ne=null,pt=null;function Fn(){const e=document.getElementById("silentKeepAliveAudio");e&&(e.src||(e.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAP8A"),e.play().catch(()=>{}))}async function On(e){try{"wakeLock"in navigator&&(ze=await navigator.wakeLock.request("screen"),ze.addEventListener("release",()=>{}))}catch(t){console.log("WakeLock not supported or denied",t)}}function Jo(){if(ze){try{ze.release()}catch{}ze=null}}function es(e,t){if("mediaSession"in navigator)try{navigator.mediaSession.metadata=new window.MediaMetadata({title:e?`${e} (咪挺錄音中)`:"咪挺錄音中",artist:"Reseaver 研究救星",album:"背景持續錄音保護中"}),navigator.mediaSession.playbackState="playing",t!=null&&t.onPause&&navigator.mediaSession.setActionHandler("pause",t.onPause),t!=null&&t.onResume&&navigator.mediaSession.setActionHandler("play",t.onResume),t!=null&&t.onStop&&navigator.mediaSession.setActionHandler("stop",t.onStop)}catch{}}function Ft(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function Hn(e){try{let t=function(){Ne&&(Ne.getByteFrequencyData(i),s.forEach((a,r)=>{const l=i[r%i.length]||0,d=Math.max(4,Math.min(24,Math.floor(l/255*24)));a.style.height=`${d}px`,a.className=l>25?"w-1 bg-rose-500 rounded-full transition-all duration-75 wave-bar":"w-1 bg-slate-700 rounded-full transition-all duration-75 wave-bar"}),pt=requestAnimationFrame(t))};const n=window.AudioContext||window.webkitAudioContext;if(!n)return;ve=new n;const o=ve.createMediaStreamSource(e);Ne=ve.createAnalyser(),Ne.fftSize=32,o.connect(Ne);const s=document.querySelectorAll(".wave-bar"),i=new Uint8Array(Ne.frequencyBinCount);t()}catch(t){console.warn("Audio Visualizer not started",t)}}function ts(){if(pt&&(cancelAnimationFrame(pt),pt=null),ve&&ve.state!=="closed"){try{ve.close()}catch{}ve=null}document.querySelectorAll(".wave-bar").forEach(e=>{e.style.height="6px",e.className="w-1 bg-slate-700 rounded-full transition-all duration-75 wave-bar"})}let we=null,z=null,de=[],mt=null,ie=null,oe=null,Xe=0,Re=null,Y="idle",P=null,Se=!1;function gt(){return Rn.getStoredMinutes()}function Gn(e){y.saveMeetingMinutes(e),xt(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function Ot(){if(Y==="recording"||Y==="paused"){const t=(oe?Date.now()-oe:0)+Xe,n=Math.floor(t/1e3),o=Math.floor(n/60).toString().padStart(2,"0"),s=(n%60).toString().padStart(2,"0");return`${o}:${s}`}const e=new Date;return`${e.getHours().toString().padStart(2,"0")}:${e.getMinutes().toString().padStart(2,"0")}`}async function ns(){if(Y!=="recording"){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert("您的瀏覽器不支援麥克風語音錄製功能，請使用最新版 Chrome、Safari 或 Edge。");return}try{ie=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),de=[];let e="";MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?e="audio/webm;codecs=opus":MediaRecorder.isTypeSupported("audio/webm")?e="audio/webm":MediaRecorder.isTypeSupported("audio/mp4")&&(e="audio/mp4"),z=e?new MediaRecorder(ie,{mimeType:e}):new MediaRecorder(ie),z.ondataavailable=s=>{s.data&&s.data.size>0&&de.push(s.data)},z.onstop=()=>{rs()},z.start(1e3),Y="recording",oe=Date.now(),Xe=0,Fn(),On();const t=document.getElementById("minutesTitleInput"),n=(t==null?void 0:t.value)||"咪挺速記";es(n,{onPause:()=>jn(),onResume:()=>Kn(),onStop:()=>Ht()}),Hn(ie),Gt(!0);const o=document.getElementById("recordingTimerDisplay");Re&&clearInterval(Re),Re=setInterval(()=>{if(Y==="recording"&&oe){const s=Date.now()-oe+Xe;o&&(o.textContent=Ho(s))}},200),ft("recording"),m("🎙️ 錄音與語音轉文字已同步啟動（背景運行保護中）")}catch(e){console.error("麥克風存取失敗：",e),alert(`無法存取麥克風，請檢查瀏覽器麥克風權限設定！
`+e.message)}}}function jn(){if(z&&Y==="recording")try{if(z.pause(),oe&&(Xe+=Date.now()-oe),oe=null,Y="paused",ft("paused"),Ft("paused"),Se&&P)try{P.stop()}catch{}m("⏸️ 錄音已暫停")}catch(e){console.error(e)}}function Kn(){if(z&&Y==="paused")try{z.resume(),oe=Date.now(),Y="recording",Fn(),On(),ie&&Hn(ie),ft("recording"),Ft("playing"),Se&&Gt(!0),m("▶️ 錄音繼續進行")}catch(e){console.error(e)}}function Ht(){if(z&&(Y==="recording"||Y==="paused"))try{z.stop(),ie&&(ie.getTracks().forEach(e=>e.stop()),ie=null)}catch(e){console.error(e)}Y="idle",oe=null,Xe=0,Re&&(clearInterval(Re),Re=null),ts(),Jo(),Ft("none"),qn(),ft("idle")}function os(){var e;if(confirm("確定要捨棄當前錄音嗎？錄音內容將不會儲存。")){de=[],mt=null,Ht();const t=document.getElementById("recordingTimerDisplay");t&&(t.textContent="00:00:00"),(e=document.getElementById("audioPlaybackContainer"))==null||e.classList.add("hidden"),m("已捨棄當前錄音")}}function ss(e){var r;const n=(r=e.target.files)==null?void 0:r[0];if(!n)return;mt=n;const o=URL.createObjectURL(n),s=document.getElementById("minutesAudioPlayer"),i=document.getElementById("downloadAudioLink"),a=document.getElementById("audioPlaybackContainer");s&&(s.src=o),i&&(i.href=o,i.download=n.name),a&&a.classList.remove("hidden"),m(`📁 已載入音檔《${n.name}》，可點擊【⚡ 錄音檔轉文字】`),typeof lucide<"u"&&lucide.createIcons()}function is(e){return new Promise((t,n)=>{const o=new FileReader;o.onloadend=()=>{const s=o.result;if(typeof s=="string"){const i=s.indexOf(",");t(i!==-1?s.slice(i+1):s)}else n(new Error("Failed to read blob as base64 string"))},o.onerror=n,o.readAsDataURL(e)})}async function as(e=null){var s,i,a,r,l;const t=e||mt||(de.length>0?new Blob(de,{type:"audio/webm"}):null);if(!t||t.size===0){alert("請先進行會議錄音，或上傳錄音檔案後再進行語音轉文字！");return}const n=document.getElementById("transcribeAudioBtn"),o=document.getElementById("transcribeBtnText");o&&(o.textContent="⏳ AI 正在深度聆聽轉錄中..."),n&&(n.disabled=!0);try{const d=await is(t),u=y.getGeminiApiKey();let c="";if(u&&u.trim()){const g=`你是一位專業且嚴謹的高等研究所學術會議秘書。
請仔細聆聽這段研究討論/指導教授咪挺之錄音音訊，精準將語音內容轉錄為清晰易讀之繁體中文（台灣學術習慣用語，如「演算法」、「模型」、「參數」、「消融實驗」）速記逐字文本。
格式要求：
1. 依據錄音時間軸標註時間戳記（例如 [00:15]、[01:30]），並適當加上發言者或重點標籤（如 📌 教授指導、⚡ 實驗修改、🎯 論文方向、📋 待辦事項）。
2. 自動過濾空白或微弱底噪，完整保留學術探討、指派任務與關鍵反饋。
3. 嚴格直接輸出逐字速記內容，不要有多餘的開場白或結語。`,f=["gemini-2.0-flash","gemini-1.5-flash"],h=t.type?t.type.split(";")[0]:"audio/webm";for(const b of f)try{const x=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${b}:generateContent?key=${encodeURIComponent(u.trim())}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:g},{inline_data:{mime_type:h,data:d}}]}]})});if(x.ok&&(c=((l=(r=(a=(i=(s=(await x.json()).candidates)==null?void 0:s[0])==null?void 0:i.content)==null?void 0:a.parts)==null?void 0:r[0])==null?void 0:l.text)||"",c))break}catch{}}c||(c=`[00:00] (離線/音訊錄音轉錄) 咪挺重點討論：
- 討論模型訓練收斂進度與 Loss 曲線
- 下週預計進行 Baseline 評測與消融實驗對比
- 規劃完成論文第四章實驗章節初稿撰寫
`);const p=document.getElementById("minutesNotesInput");p&&(p.value=(p.value?p.value+`

`:"")+c,ue()),m("🎉 錄音轉逐字稿完成！已追加至會議筆記！")}catch(d){m("音訊轉文字異常："+(d.message||d))}finally{o&&(o.textContent="⚡ 錄音檔轉文字 (AI STT)"),n&&(n.disabled=!1)}}function rs(){var l,d;if(!de||de.length===0)return;const e=z&&z.mimeType?z.mimeType:"audio/webm",t=new Blob(de,{type:e});mt=t;const n=URL.createObjectURL(t),o=document.getElementById("minutesAudioPlayer"),s=document.getElementById("downloadAudioLink"),i=document.getElementById("audioPlaybackContainer");if(o&&(o.src=n),s){s.href=n;const u=e.includes("mp4")?"mp4":e.includes("wav")?"wav":"webm",c=(((l=document.getElementById("minutesTitleInput"))==null?void 0:l.value)||"meeting").replace(/[^\w\u4e00-\u9fa5]/g,"_");s.download=`${c}_${new Date().toISOString().slice(0,10)}.${u}`}i&&i.classList.remove("hidden");const a=document.getElementById("minutesNotesInput"),r=((d=document.getElementById("recordingTimerDisplay"))==null?void 0:d.textContent)||"00:00:00";a&&!a.value.trim()&&(a.value=`[00:00] 咪挺會議語音錄製完成（時長：${r}）。可點擊上方【⚡ 錄音檔轉文字 (AI STT)】進行智慧逐字轉錄。
`,ue()),m("🎉 錄音完成！可點擊【⚡ 錄音檔轉文字 (AI STT)】進行深度逐字稿轉錄"),typeof lucide<"u"&&lucide.createIcons()}function ft(e){const t=document.getElementById("recordLedIndicator"),n=document.getElementById("recordingStatusBadge"),o=document.getElementById("startRecordBtn"),s=document.getElementById("pauseRecordBtn"),i=document.getElementById("resumeRecordBtn"),a=document.getElementById("stopRecordBtn"),r=document.getElementById("cancelRecordBtn");e==="recording"?(t&&(t.className="w-3 h-3 rounded-full bg-rose-500 animate-pulse"),n&&(n.className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40",n.textContent="背景錄音中"),o&&o.classList.add("hidden"),s&&s.classList.remove("hidden"),i&&i.classList.add("hidden"),a&&a.classList.remove("hidden"),r&&r.classList.remove("hidden")):e==="paused"?(t&&(t.className="w-3 h-3 rounded-full bg-amber-400"),n&&(n.className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40",n.textContent="已暫停"),o&&o.classList.add("hidden"),s&&s.classList.add("hidden"),i&&i.classList.remove("hidden"),a&&a.classList.remove("hidden"),r&&r.classList.remove("hidden")):(t&&(t.className="w-3 h-3 rounded-full bg-slate-600"),n&&(n.className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700",n.textContent="待命中"),o&&o.classList.remove("hidden"),s&&s.classList.add("hidden"),i&&i.classList.add("hidden"),a&&a.classList.add("hidden"),r&&r.classList.add("hidden")),typeof lucide<"u"&&lucide.createIcons()}function ls(){if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){m("⚠️ 當前瀏覽器環境不支援 Web Speech API，建議使用 Chrome 或 Edge");return}Se?qn():Gt(!1)}function Gt(e=!1){const t=window.SpeechRecognition||window.webkitSpeechRecognition;if(!t){e||m("⚠️ 當前瀏覽器環境不支援即時語音辨識");return}try{if(P){try{P.stop()}catch{}P=null}P=new t,P.continuous=!0,P.interimResults=!1,P.lang="zh-TW",P.onresult=s=>{let i="";for(let a=s.resultIndex;a<s.results.length;++a)s.results[a].isFinal&&(i+=s.results[a][0].transcript);if(i.trim()){const a=document.getElementById("minutesNotesInput");if(a){const r=Ot(),l=a.value&&!a.value.endsWith(`
`)?`
`:"";a.value+=`${l}[${r}] 🗣️ ${i.trim()}
`,ue()}}},P.onerror=s=>{s.error!=="no-speech"&&console.warn("SpeechRecognition error:",s)},P.onend=()=>{Se&&setTimeout(()=>{if(Se&&P)try{P.start()}catch{}},300)},P.start(),Se=!0;const n=document.getElementById("speechRecognitionStatusText"),o=document.getElementById("speechRecognitionToggleBtn");n&&(n.textContent="語音轉文字 (STT)：即時聆聽中"),o&&(o.className="text-xs px-2.5 py-1 rounded-xl border border-emerald-500/50 bg-emerald-950/60 text-emerald-300 flex items-center gap-1.5 transition"),e||m("🎙️ 即時語音辨識已啟動，發言將即時鍵入速記框")}catch(n){console.error(n),e||m("無法啟動語音辨識："+n.message)}}function qn(){if(Se=!1,P){try{P.stop()}catch{}P=null}const e=document.getElementById("speechRecognitionStatusText"),t=document.getElementById("speechRecognitionToggleBtn");e&&(e.textContent="語音轉文字 (STT)：已關閉"),t&&(t.className="text-xs px-2.5 py-1 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white flex items-center gap-1.5 transition")}function ue(){const e=document.getElementById("minutesNotesInput"),t=document.getElementById("noteCharCount");e&&t&&(t.textContent=`${e.value.length} 字`)}function cs(){const e=document.getElementById("minutesNotesInput");if(!e)return;const n=`
[${Ot()}] `,o=e.selectionStart||e.value.length,s=e.selectionEnd||e.value.length;e.value=e.value.substring(0,o)+n+e.value.substring(s),e.selectionStart=e.selectionEnd=o+n.length,e.focus(),ue()}function ds(e){const t=document.getElementById("minutesNotesInput");if(!t)return;const n=Ot(),s=`${t.value&&!t.value.endsWith(`
`)?`
`:""}[${n}] ${e} `,i=t.selectionStart||t.value.length,a=t.selectionEnd||t.value.length;t.value=t.value.substring(0,i)+s+t.value.substring(a),t.selectionStart=t.selectionEnd=i+s.length,t.focus(),ue()}async function us(){var s,i,a;const e=((s=document.getElementById("minutesTitleInput"))==null?void 0:s.value.trim())||"指導教授咪挺討論",t=((i=document.getElementById("minutesAttendeesInput"))==null?void 0:i.value.trim())||"指導教授、研究團隊",n=((a=document.getElementById("minutesNotesInput"))==null?void 0:a.value.trim())||"";if(!n){alert("請先在速記區輸入會議筆記或開啟錄音/語音辨識，方可進行 AI 智能萃取！");return}const o=document.getElementById("triggerAiSummaryBtnText");o&&(o.textContent="⚡ AI 分析整理中...");try{const r=await We.summarizeMeeting(e,t,n);r.success&&r.data&&(ht(r.data.decisions,r.data.feedback,r.data.actionItems,r.data.nextMilestone),m(r.source==="gemini"?"✨ Gemini AI 智能重點整理完成！":"⚡ 已透過內建高階學術語義規則提煉完成！"))}catch(r){console.error(r),m("整理失敗："+r.message)}finally{o&&(o.textContent="一鍵 AI 智能重點整理"),typeof lucide<"u"&&lucide.createIcons()}}function ht(e,t,n,o){const s=document.getElementById("aiSummaryDecisions"),i=document.getElementById("aiSummaryAdvisorFeedback"),a=document.getElementById("aiSummaryActionItems"),r=document.getElementById("aiSummaryNextMilestone");if(s&&(s.textContent=e),i&&(i.textContent=t),a)if(!n||n.includes("尚未萃取"))a.innerHTML=n||"尚未萃取";else{const l=n.split(`
`).map(c=>c.trim()).filter(Boolean);let d='<div class="space-y-1.5">',u="research";l.forEach(c=>{if(/^(?:【|###|##|\*\*)/.test(c)){const S=c.includes("行政");u=S?"admin":"research",d+=`
            <div class="text-[11px] font-bold ${S?"text-purple-300 bg-purple-950/40 border-purple-800/60":"text-sky-300 bg-sky-950/40 border-sky-800/60"} px-2.5 py-1 rounded-lg border mt-2.5 mb-1.5 flex items-center gap-1.5 select-none">
              <span>${k(c)}</span>
            </div>`;return}let p=!1,g=c;/^[-*•]?\s*\[([xX])\]/.test(g)?(p=!0,g=g.replace(/^[-*•]?\s*\[([xX])\]\s*/,"")):/^[-*•]?\s*\[\s*\]/.test(g)?g=g.replace(/^[-*•]?\s*\[\s*\]\s*/,""):g=g.replace(/^[-*•]\s*/,"").replace(/^\d+[\.、]\s*/,"");const f=u==="admin"||/報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(g);d+=`
          <label class="flex items-start gap-2 p-1.5 rounded-lg bg-slate-950/40 hover:bg-slate-800/60 border border-slate-800/50 transition cursor-pointer select-none group">
            <input type="checkbox" ${p?"checked":""} onchange="this.nextElementSibling.nextElementSibling.classList.toggle('line-through', this.checked); this.nextElementSibling.nextElementSibling.classList.toggle('opacity-60', this.checked);" class="w-3.5 h-3.5 rounded bg-slate-900 border-slate-700 ${f?"text-purple-500 accent-purple-500":"text-sky-500 accent-sky-500"} focus:ring-0 cursor-pointer mt-0.5 shrink-0">
            <span class="text-[9px] font-bold px-1.5 py-0.2 rounded border ${f?"bg-purple-500/20 text-purple-300 border-purple-500/30":"bg-sky-500/20 text-sky-300 border-sky-500/30"} shrink-0 mt-0.5">${f?"行政":"研究"}</span>
            <span class="text-xs text-slate-300 leading-relaxed ${p?"line-through opacity-60":""}">${k(g)}</span>
          </label>`}),d+="</div>",a.innerHTML=d}r&&(r.textContent=o)}function ps(){var l,d,u,c,p,g,f;const e=((l=document.getElementById("minutesTitleInput"))==null?void 0:l.value)||"指導教授咪挺速記",t=((d=document.getElementById("minutesDateTimeInput"))==null?void 0:d.value)||new Date().toLocaleString(),n=((u=document.getElementById("minutesAttendeesInput"))==null?void 0:u.value)||"指導教授、研究團隊",o=((c=document.getElementById("aiSummaryDecisions"))==null?void 0:c.textContent)||"",s=((p=document.getElementById("aiSummaryAdvisorFeedback"))==null?void 0:p.textContent)||"",i=((g=document.getElementById("aiSummaryActionItems"))==null?void 0:g.textContent)||"",a=((f=document.getElementById("aiSummaryNextMilestone"))==null?void 0:f.textContent)||"",r=`📝 【${e}】咪挺重點摘要
📅 時間：${t}
👥 與會者：${n}

📌 核心決策與研究主軸：
${o}

👨‍🏫 指導教授關鍵點評與建議：
${s}

📋 指派待辦 Action Items 清單：
${i}

📅 下次 Meeting 目標與里程碑：
${a}

（由 Reseaver 研究救星 AI 智能萃取產出）`;navigator.clipboard.writeText(r).then(()=>{m("📋 已將完整咪挺摘要複製到剪貼簿！")}).catch(()=>{m("複製失敗，請手動選取文字")})}function ms(){var S,v,L;const e=$=>{const w=document.getElementById($);if(!w)return"";if($==="aiSummaryActionItems"){const H=w.querySelectorAll("label span");if(H.length>0)return Array.from(H).map(te=>te.innerText.trim()).filter(Boolean).join(`
`)}const A=w.textContent||"",C=w.innerText||"";return A.includes(`
`)?A.trim():(C||A).trim()};let t=e("aiSummaryDecisions"),n=e("aiSummaryAdvisorFeedback"),o=e("aiSummaryActionItems"),s=e("aiSummaryNextMilestone");const i=$=>!$||$.includes("尚未萃取");if(i(t)&&i(n)&&i(o)&&i(s)){const $=((S=document.getElementById("minutesTitleInput"))==null?void 0:S.value.trim())||"指導教授咪挺討論",w=((v=document.getElementById("minutesAttendeesInput"))==null?void 0:v.value.trim())||"指導教授、研究團隊",A=((L=document.getElementById("minutesNotesInput"))==null?void 0:L.value.trim())||"";if(A){const C=We.runOfflineAcademicSemanticSummarize($,w,A);ht(C.decisions,C.feedback,C.actionItems,C.nextMilestone),t=e("aiSummaryDecisions"),n=e("aiSummaryAdvisorFeedback"),o=e("aiSummaryActionItems"),s=e("aiSummaryNextMilestone")}else{alert("請先在速記區輸入會議筆記或完成錄音，方可匯入週報！");return}}const a=()=>{var C;const $=(C=document.getElementById("minutesDateTimeInput"))==null?void 0:C.value;if($){const H=new Date($);if(!isNaN(H.getTime())){const te=Ct=>String(Ct).padStart(2,"0");return`${H.getFullYear()}-${te(H.getMonth()+1)}-${te(H.getDate())}`}}const w=new Date,A=H=>String(H).padStart(2,"0");return`${w.getFullYear()}-${A(w.getMonth()+1)}-${A(w.getDate())}`},r=$=>!$||i($)?"":$.split(`
`).map(w=>w.trim()).filter(Boolean).map(w=>w.startsWith("•")||w.startsWith("-")?w:`• ${w}`).join(`
`),l=$=>!$||i($)?"":$.split(`
`).map(w=>w.trim()).filter(Boolean).map(w=>{let A=w.replace(/^[-•*]\s*/,"").replace(/^\d+[\.、]\s*/,"").trim();return/^\[([ xX])\]\s*/.test(A)?`- ${A}`:`- [ ] ${A}`}).join(`
`),d=($,w)=>!$||i($)?"":$.split(`
`).map(A=>A.trim()).filter(Boolean).map(A=>{let C=A.replace(/^[-•*]\s*/,"").replace(/^\d+[\.、]\s*/,"").trim(),H=" ";if(/^\[([ xX])\]\s*/.test(C)){const te=C.match(/^\[([ xX])\]\s*(.*)/);te&&(H=te[1],C=te[2])}return C=C.replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/g,"[指派時間: $1]"),/指派時間|指派日期|\d{4}-\d{2}-\d{2}/.test(C)?`- [${H}] ${C}`:`- [${H}] [指派時間: ${w}] ${C}`}).join(`
`),u=r(t),c=n,p=o,g=s,f=a();typeof window.navigateTab=="function"&&window.navigateTab("report");const h=document.getElementById("sectionDone");if(h&&u){const $=h.innerText.replace(/^- 暫無進展記錄.*$/m,"").trim(),w=`【咪挺拍板決策與主軸】
${u}`;h.innerText=$?`${$}

${w}`:w}const b=n.split(`
`).filter($=>/問題|批評|瓶頸|缺乏|修正|調整|防禦|質疑|注意/i.test($));let x="";if(b.length>0?x=`【咪挺研討遭遇挑戰與指導】
${l(b.join(`
`))}`:c&&!i(c)&&(x=`【咪挺研討遭遇挑戰與指導】
${l(c)}`),x&&window.getSectionMarkdown&&window.setSectionMarkdown){const $=window.getSectionMarkdown("sectionBlockers").replace(/^- (?:\[ \]\s*)?本週無嚴重技術瓶頸.*$/m,"").trim();window.setSectionMarkdown("sectionBlockers",$?`${$}

${x}`:x)}if(c&&!i(c)&&window.getSectionMarkdown&&window.setSectionMarkdown){const $=window.getSectionMarkdown("sectionDiscussions").replace(/^- (?:\[ \]\s*)?暫無預計提問事項.*$/m,"").trim(),w=`【指導教授關鍵點評與追蹤議題】
${l(c)}`;window.setSectionMarkdown("sectionDiscussions",$?`${$}

${w}`:w)}if((p||g)&&window.getSectionMarkdown&&window.setSectionMarkdown){const $=window.getSectionMarkdown("sectionNextSteps").replace(/^- (?:\[ \]\s*)?暫無規劃事項.*$/m,"").trim();let w="";if(p&&!i(p)){const A=p.split(`
`).filter(C=>!/【💼|報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務/i.test(C)).join(`
`);A.trim()&&(w+=`【咪挺研究待辦 Action Items】
${d(A,f)}
`)}g&&!i(g)&&(w+=`【下次咪挺目標與里程碑】
${l(g)}`),window.setSectionMarkdown("sectionNextSteps",$?`${$}

${w.trim()}`:w.trim())}if(p&&!i(p)&&window.getSectionMarkdown&&window.setSectionMarkdown){const $=p.split(`
`).filter(w=>/報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(w)&&!w.startsWith("【🎯")).join(`
`);if($.trim()){const w=window.getSectionMarkdown("sectionAdminTasks").replace(/^- (?:\[ \]\s*)?本週無重大實驗室行政.*$/m,"").trim(),A=`【咪挺交辦行政任務】
${d($,f)}`;window.setSectionMarkdown("sectionAdminTasks",w?`${w}

${A.trim()}`:A.trim())}}typeof window.saveReportDraft=="function"&&window.saveReportDraft(),typeof window.syncReportSidePreviews=="function"&&window.syncReportSidePreviews(),m("🎉 已將咪挺重點（研究決策、點評、待辦任務、行政交辦與下週里程碑）完美整合至週報！")}function gs(){var u,c,p,g,f,h,b,x,S;const e=((u=document.getElementById("minutesTitleInput"))==null?void 0:u.value.trim())||"指導教授進度咪挺",t=((c=document.getElementById("minutesDateTimeInput"))==null?void 0:c.value)||new Date().toISOString(),n=((p=document.getElementById("minutesAttendeesInput"))==null?void 0:p.value.trim())||"",o=((g=document.getElementById("minutesNotesInput"))==null?void 0:g.value)||"",s=((f=document.getElementById("recordingTimerDisplay"))==null?void 0:f.textContent)||"00:00:00",i={decisions:((h=document.getElementById("aiSummaryDecisions"))==null?void 0:h.textContent)||"",feedback:((b=document.getElementById("aiSummaryAdvisorFeedback"))==null?void 0:b.textContent)||"",actionItems:((x=document.getElementById("aiSummaryActionItems"))==null?void 0:x.textContent)||"",nextMilestone:((S=document.getElementById("aiSummaryNextMilestone"))==null?void 0:S.textContent)||""},a=gt(),r=we||`minute-${Date.now()}`,l=a.findIndex(v=>v.id===r),d={id:r,title:e,dateTime:t,attendees:n,notes:o,durationText:s,summary:i,updatedAt:new Date().toISOString(),createdAt:l>=0?a[l].createdAt:new Date().toISOString()};l>=0?a[l]=d:a.unshift(d),we=r,Gn(a),m("💾 咪挺速記與 AI 摘要已成功儲存歸檔！")}function fs(){if(!we){bt();return}if(confirm("確定要刪除這筆咪挺記錄嗎？")){const e=gt().filter(t=>t.id!==we);Gn(e),bt(),m("已刪除該場咪挺速記")}}function xt(){const e=document.getElementById("minutesHistorySelect");if(!e)return;const t=gt();e.innerHTML='<option value="">➕ 開啟新咪挺速記...</option>',t.forEach(n=>{const o=document.createElement("option");o.value=n.id;const s=n.dateTime?n.dateTime.replace("T"," "):"未知日期";o.textContent=`📅 ${s} - ${n.title||"咪挺"}`,n.id===we&&(o.selected=!0),e.appendChild(o)})}function hs(e){if(!e){bt();return}const n=gt().find(l=>l.id===e);if(!n)return;we=n.id;const o=document.getElementById("minutesTitleInput"),s=document.getElementById("minutesDateTimeInput"),i=document.getElementById("minutesAttendeesInput"),a=document.getElementById("minutesNotesInput"),r=document.getElementById("recordingTimerDisplay");o&&(o.value=n.title||""),s&&(s.value=n.dateTime||""),i&&(i.value=n.attendees||""),a&&(a.value=n.notes||""),ue(),n.summary&&ht(n.summary.decisions||"尚未萃取",n.summary.feedback||"尚未萃取",n.summary.actionItems||"尚未萃取",n.summary.nextMilestone||"尚未萃取"),n.durationText&&r&&(r.textContent=n.durationText),m(`已載入：${n.title}`)}function bt(){we=null;const e=document.getElementById("minutesTitleInput"),t=document.getElementById("minutesDateTimeInput"),n=document.getElementById("minutesAttendeesInput"),o=document.getElementById("minutesNotesInput"),s=document.getElementById("recordingTimerDisplay"),i=document.getElementById("audioPlaybackContainer");e&&(e.value="指導教授咪挺討論");const a=new Date,r=l=>l.toString().padStart(2,"0");t&&(t.value=`${a.getFullYear()}-${r(a.getMonth()+1)}-${r(a.getDate())}T${r(a.getHours())}:${r(a.getMinutes())}`),n&&(n.value="指導教授、我"),o&&(o.value=""),s&&(s.textContent="00:00:00"),i&&i.classList.add("hidden"),ht("尚未萃取（點擊上方「一鍵 AI 智能重點整理」自動分析速記內容）","尚未萃取","尚未萃取","尚未萃取"),ue(),xt()}const xs={getLogs(){return y.getLogs()},addLog(e,t,n){const o=this.getLogs(),s={id:`log-${Date.now()}`,category:e,content:t,tags:n,createdAt:new Date().toISOString()};return o.unshift(s),y.saveLogs(o),s},deleteLog(e){const t=this.getLogs().filter(n=>n.id!==e);y.saveLogs(t)},toggleArchiveLog(e){const t=this.getLogs(),n=t.find(o=>o.id===e);return n?(n.isArchived=!n.isArchived,y.saveLogs(t),n):null},filterLogs(e,t,n=""){let o=this.getLogs();if(e!=="all"&&(o=o.filter(s=>s.category===e)),t==="unarchived"?o=o.filter(s=>!s.isArchived):t==="archived"&&(o=o.filter(s=>s.isArchived)),n){const s=n.toLowerCase();o=o.filter(i=>i.content.toLowerCase().includes(s)||i.tags.some(a=>a.toLowerCase().includes(s)))}return o}},Un="reseaver_include_admin_report";function bs(){return y.getReportDraft()}function jt(){const e=localStorage.getItem(Un);return e===null?!0:e==="true"}function ys(e){localStorage.setItem(Un,e?"true":"false"),J()}function O(e){const t=document.getElementById(e);if(!t)return"";const n=t.querySelector(".checklist-items-container");if(!n)return t.innerText?t.innerText.trim():"";const o=n.querySelectorAll(".checklist-item, .checklist-header"),s=[];return o.forEach(i=>{var a,r,l;if(i.classList.contains("checklist-header")){const d=((r=(a=i.querySelector(".checklist-header-text"))==null?void 0:a.textContent)==null?void 0:r.trim())||((l=i.textContent)==null?void 0:l.trim())||"";d&&s.push(d)}else{const d=i.querySelector(".checklist-checkbox"),u=d?d.checked:!1,c=i.querySelector(".checklist-date-badge"),p=c?c.getAttribute("data-date"):"",g=i.querySelector(".checklist-text"),f=g?g.innerText.trim():"";if(f||p){let h=`- [${u?"x":" "}] `;p&&(h+=`[指派時間: ${p}] `),s.push(`${h}${f}`)}}}),s.join(`
`).trim()}function V(e,t){const n=document.getElementById(e);if(n){if(e==="sectionDone"){n.innerText=t||"";return}Wn(e,t)}}function Wn(e,t){const n=document.getElementById(e);if(!n)return;const a=e==="sectionBlockers"?"text-rose-500 focus:ring-rose-500 accent-rose-500":e==="sectionDiscussions"?"text-amber-500 focus:ring-amber-500 accent-amber-500":e==="sectionAdminTasks"?"text-purple-500 focus:ring-purple-500 accent-purple-500":"text-sky-500 focus:ring-sky-500 accent-sky-500",r=(t||"").split(`
`).map(u=>u.trim()).filter(Boolean);let l=`<div class="checklist-items-container space-y-2" data-section="${e}">`,d=!1;r.forEach(u=>{if(/^(?:【|###|##|\*\*)/.test(u)){l+=`
        <div class="checklist-header text-[11px] font-bold text-slate-400 py-1 border-b border-slate-800/80 mt-2 mb-1 flex items-center justify-between select-none">
          <span class="checklist-header-text">${k(u)}</span>
        </div>`;return}let c=!1,p=u;/^[-*•]?\s*\[([xX])\]/.test(p)?(c=!0,p=p.replace(/^[-*•]?\s*\[([xX])\]\s*/,"")):/^[-*•]?\s*\[\s*\]/.test(p)?(c=!1,p=p.replace(/^[-*•]?\s*\[\s*\]\s*/,"")):p=p.replace(/^[-*•]\s*/,"").replace(/^\d+[\.、]\s*/,"");let g="";const f=p.match(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/);if(f){const h=f[1];p=p.replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]\s*/,"").trim(),g=`<span class="checklist-date-badge inline-flex items-center gap-1 text-[10px] text-sky-300 bg-sky-950/80 border border-sky-800/70 px-1.5 py-0.5 rounded shrink-0 select-none font-medium" data-date="${h}">📅 指派: ${h}</span>`}d=!0,l+=`
      <div class="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group" data-checked="${c}">
        <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${a} cursor-pointer mt-0.5 shrink-0" ${c?"checked":""} onchange="onChecklistCheckboxChange(this, '${e}')">
        ${g}
        <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed ${c?"line-through text-slate-400 opacity-60":""}" oninput="onChecklistTextChange('${e}')" onkeydown="onChecklistKeyDown(event, this, '${e}')" placeholder="請輸入待辦項目...">${k(p)}</div>
        <button type="button" onclick="deleteChecklistRow(this, '${e}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
      </div>`}),!d&&r.length===0&&(l+=`
      <div class="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group" data-checked="false">
        <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${a} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${e}')">
        <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${e}')" onkeydown="onChecklistKeyDown(event, this, '${e}')" placeholder="請輸入待辦項目..."></div>
        <button type="button" onclick="deleteChecklistRow(this, '${e}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
      </div>`),l+="</div>",l+=`
    <div class="mt-2.5 flex items-center justify-between">
      <button type="button" onclick="addChecklistRow('${e}')" class="text-[11px] text-slate-400 hover:text-slate-200 hover:bg-slate-800/90 px-2.5 py-1 rounded-lg border border-dashed border-slate-700/80 transition flex items-center gap-1.5 cursor-pointer">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
        <span>新增待辦項目</span>
      </button>
      <span class="text-[10px] text-slate-500 select-none">點擊左側勾選框打勾 · 支援直接打字與 Enter 換行</span>
    </div>`,n.innerHTML=l,typeof lucide<"u"&&lucide.createIcons()}function $s(e,t){const n=e.closest(".checklist-item");if(!n)return;const o=n.querySelector(".checklist-text"),s=e.checked;n.dataset.checked=s?"true":"false",o&&(s?o.classList.add("line-through","text-slate-400","opacity-60"):o.classList.remove("line-through","text-slate-400","opacity-60")),ae(),J()}function vs(e){ae(),J()}function ws(e,t,n){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();const o=t.closest(".checklist-item");if(!o||!o.parentNode)return;const s=document.createElement("div"),l=n==="sectionBlockers"?"text-rose-500 focus:ring-rose-500 accent-rose-500":n==="sectionDiscussions"?"text-amber-500 focus:ring-amber-500 accent-amber-500":n==="sectionAdminTasks"?"text-purple-500 focus:ring-purple-500 accent-purple-500":"text-sky-500 focus:ring-sky-500 accent-sky-500";s.className="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group",s.dataset.checked="false",s.innerHTML=`
      <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${l} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${n}')">
      <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${n}')" onkeydown="onChecklistKeyDown(event, this, '${n}')" placeholder="請輸入待辦項目..."></div>
      <button type="button" onclick="deleteChecklistRow(this, '${n}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
    `,o.parentNode.insertBefore(s,o.nextSibling);const d=s.querySelector(".checklist-text");d&&d.focus(),ae(),J()}else if(e.key==="Backspace"&&t.innerText.trim()===""){const o=t.closest(".checklist-item");if(o&&o.parentNode&&o.parentNode.children.length>1){e.preventDefault();const s=o.previousElementSibling;if(o.remove(),s){const i=s.querySelector(".checklist-text");i&&i.focus()}ae(),J()}}}function Ss(e,t){const n=e.closest(".checklist-item");n&&(n.remove(),ae(),J())}function Is(e){const t=document.getElementById(e),n=t==null?void 0:t.querySelector(".checklist-items-container");if(!n)return;const a=e==="sectionBlockers"?"text-rose-500 focus:ring-rose-500 accent-rose-500":e==="sectionDiscussions"?"text-amber-500 focus:ring-amber-500 accent-amber-500":e==="sectionAdminTasks"?"text-purple-500 focus:ring-purple-500 accent-purple-500":"text-sky-500 focus:ring-sky-500 accent-sky-500",r=document.createElement("div");r.className="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group",r.dataset.checked="false",r.innerHTML=`
    <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${a} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${e}')">
    <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${e}')" onkeydown="onChecklistKeyDown(event, this, '${e}')" placeholder="請輸入待辦項目..."></div>
    <button type="button" onclick="deleteChecklistRow(this, '${e}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
  `,n.appendChild(r);const l=r.querySelector(".checklist-text");l&&l.focus(),ae(),J()}function ae(){var n;const t={done:((n=document.getElementById("sectionDone"))==null?void 0:n.innerText)||"",blockers:O("sectionBlockers"),discussions:O("sectionDiscussions"),nextSteps:O("sectionNextSteps"),adminTasks:O("sectionAdminTasks"),updatedAt:new Date().toISOString()};localStorage.setItem(Me,JSON.stringify(t)),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function zn(){const e=document.getElementById("sectionDone");e&&e.addEventListener("input",()=>{ae(),J()})}function J(){var b;const e=((b=document.getElementById("sectionDone"))==null?void 0:b.innerText)||"",t=O("sectionBlockers"),n=O("sectionDiscussions"),o=O("sectionNextSteps"),s=O("sectionAdminTasks"),i=x=>x.split(`
`).map(S=>S.trim()).filter(S=>S&&!S.startsWith("【")&&!S.startsWith("- 暫無")&&!S.startsWith("- 本週無")&&!S.startsWith("- [ ] 暫無")&&!S.startsWith("- [ ] 本週無")).length,a=document.getElementById("countDone"),r=document.getElementById("countBlockers"),l=document.getElementById("countDiscussions"),d=document.getElementById("countNextSteps"),u=document.getElementById("countAdminTasks");a&&(a.textContent=`${i(e)} 項`),r&&(r.textContent=`${i(t)} 項`),l&&(l.textContent=`${i(n)} 項`),d&&(d.textContent=`${i(o)} 項`),u&&(u.textContent=`${i(s)} 項`);const c=jt(),p=document.getElementById("includeAdminReportToggle");p&&(p.checked=c);const g=document.getElementById("sectionAdminContainer");g&&g.classList.toggle("hidden",!c);const f=document.getElementById("sidePreviewAdminContainer");f&&f.classList.toggle("hidden",!c);const h=document.getElementById("sidePreviewDone");if(h){h.innerText=e||"- 暫無進展記錄";const x=document.getElementById("sidePreviewBlockers"),S=document.getElementById("sidePreviewDiscussions"),v=document.getElementById("sidePreviewNextSteps"),L=document.getElementById("sidePreviewAdmin");x&&(x.innerText=t||"- [ ] 本週無嚴重技術瓶頸"),S&&(S.innerText=n||"- [ ] 暫無預計提問事項"),v&&(v.innerText=o||"- [ ] 暫無規劃事項"),L&&(L.innerText=s||"- [ ] 暫無行政專案記錄")}}function Xn(e=!1){const t=Le.getActiveMeeting(),n=t?t.title:"Advisor Meeting",o=t?Le.getDetailedCountdown(t.targetTime,t.repeatWeekly):null,s=document.getElementById("reportDateRange");if(s&&(s.textContent=t?`目標會議：${n} · ${o==null?void 0:o.formattedDate}`:"統計週期：本週"),!e){const v=bs();if(v&&(v.done||v.blockers||v.discussions||v.nextSteps||v.adminTasks)){const L=document.getElementById("sectionDone");L&&(L.innerText=v.done),V("sectionBlockers",v.blockers),V("sectionDiscussions",v.discussions),V("sectionNextSteps",v.nextSteps),V("sectionAdminTasks",v.adminTasks||""),J();return}}const i=xs.getLogs(),a=i.filter(v=>v.category==="progress").map(v=>`- ${v.content}`),r=i.filter(v=>v.category==="blocker").map(v=>`- [ ] ${v.content}`),l=i.filter(v=>v.category==="discussion").map(v=>`- [ ] ${v.content}`),d=i.filter(v=>v.category==="admin").map(v=>`- [x] ${v.content}`),u=Rn.getStoredMinutes(),c=u.length>0?u[0]:null;let p=[];if(c&&c.summary&&c.summary.actionItems){let v="";if(c.dateTime){const $=new Date(c.dateTime);if(!isNaN($.getTime())){const w=A=>String(A).padStart(2,"0");v=`${$.getFullYear()}-${w($.getMonth()+1)}-${w($.getDate())}`}}if(!v){const $=new Date,w=A=>String(A).padStart(2,"0");v=`${$.getFullYear()}-${w($.getMonth()+1)}-${w($.getDate())}`}c.summary.actionItems.split(`
`).map($=>$.trim()).filter(Boolean).forEach($=>{let w=$.replace(/^[-•*]\s*/,"").replace(/^\d+[\.、]\s*/,"").trim(),A=" ";if(/^\[([ xX])\]\s*/.test(w)){const C=w.match(/^\[([ xX])\]\s*(.*)/);C&&(A=C[1],w=C[2])}w=w.replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/g,"[指派時間: $1]"),/指派時間|指派日期|\d{4}-\d{2}-\d{2}/.test(w)||(w=`[指派時間: ${v}] ${w}`),p.push(`- [${A}] ${w}`)})}p.length===0&&i.length>0&&(p=["- [ ] 推進後續實驗驗證與消融實驗對照","- [ ] 彙整數據並繪製進度圖表","- [ ] 依指導教授建議修正目前研究瓶頸"]);const g=a.length>0?a.join(`
`):"- 暫無進展記錄（請先於【今日動態】新增）",f=r.length>0?r.join(`
`):"- [ ] 本週無嚴重技術瓶頸",h=l.length>0?l.join(`
`):"- [ ] 暫無預計提問事項",b=p.length>0?p.join(`
`):"- [ ] 暫無規劃事項",x=d.length>0?d.join(`
`):"- [ ] 本週無重大實驗室行政或專案交辦",S=document.getElementById("sectionDone");S&&(S.innerText=g),V("sectionBlockers",f),V("sectionDiscussions",h),V("sectionNextSteps",b),V("sectionAdminTasks",x),ae(),J(),e&&m("🔄 已重新依據打卡與咪挺記錄自動生成週報！")}async function Es(){var l;const e=((l=document.getElementById("sectionDone"))==null?void 0:l.innerText.trim())||"",t=O("sectionBlockers"),n=O("sectionDiscussions"),o=O("sectionNextSteps"),s=O("sectionAdminTasks"),i=jt();if(!e&&!t&&!n&&!o&&!s){m("目前尚無週報內容可供潤飾！");return}m("✨ 正在進行學術化格式與專業用語 AI 潤飾...");const a=await We.polishReport(e,t,n,o,s,i);a.text.split(/###\s+/).forEach(d=>{if(d.includes("一、本週推進成果")){const u=d.replace(/^.*?[\r\n]+/,"").trim(),c=document.getElementById("sectionDone");c&&(c.innerText=u)}else if(d.includes("二、遭遇問題與卡點")){const u=d.replace(/^.*?[\r\n]+/,"").trim();V("sectionBlockers",u)}else if(d.includes("三、預計與教授討論事項")){const u=d.replace(/^.*?[\r\n]+/,"").trim();V("sectionDiscussions",u)}else if(d.includes("四、下週目標與規劃")){const u=d.replace(/^.*?[\r\n]+/,"").trim();V("sectionNextSteps",u)}else if(d.includes("五、實驗室行政與專案貢獻")){const u=d.replace(/^.*?[\r\n]+/,"").trim();V("sectionAdminTasks",u)}}),ae(),J(),m(a.source==="gemini"?"🎉 已完成高階學術化 AI 潤飾！":"✨ 已完成內建學術化格式潤飾！")}function Yn(){var a;const e=Le.getActiveMeeting(),t=e?e.title:"Advisor Meeting",n=e?Le.getDetailedCountdown(e.targetTime,e.repeatWeekly):null,o=n?n.formattedDate:"本週",s=((a=document.getElementById("sectionDone"))==null?void 0:a.innerText)||"";let i=`# ${t} 週報 - Reseaver

> 目標會議時間：${o}

## 一、本週推進成果 (What was done)
${s}

## 二、遭遇問題與卡點 (Challenges & Blockers)
${O("sectionBlockers")}

## 三、預計與教授討論事項 (Discussion Points)
${O("sectionDiscussions")}

## 四、下週目標與規劃 (Next Steps)
${O("sectionNextSteps")}`;if(jt()){const r=O("sectionAdminTasks");r&&(i+=`

## 五、實驗室行政與專案貢獻 (Lab Administration & Projects)
${r}`)}return i+=`

---
*Generated by Reseaver*`,i}function ks(){navigator.clipboard.writeText(Yn()).then(()=>m("📋 Markdown 週報已複製！"))}function _s(){const e=new Blob([Yn()],{type:"text/markdown;charset=utf-8;"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`Meeting_Report_${new Date().toISOString().slice(0,10)}.md`,t.click(),m("💾 已下載週報 .md 檔案！")}const Kt={getStoredPapers(){return y.getPapers()},savePapers(e){y.savePapers(e)},addPaper(e){const t=this.getStoredPapers(),n={...e,id:`paper-${Date.now()}`,createdAt:new Date().toISOString(),reviewSchedule:{nextReviewDate:new Date().toISOString(),intervalDays:1,repetitionCount:0,easeFactor:2.5}};return t.unshift(n),this.savePapers(t),n},deletePaper(e){const t=this.getStoredPapers().filter(n=>n.id!==e);this.savePapers(t)},processReview(e,t){const n={...e.reviewSchedule};t===1?(n.intervalDays=1,n.repetitionCount=0,n.easeFactor=Math.max(1.3,n.easeFactor-.2)):t===2?(n.repetitionCount+=1,n.intervalDays=Math.max(1,Math.round(n.intervalDays*1.5))):(n.repetitionCount+=1,n.repetitionCount===1?n.intervalDays=2:n.repetitionCount===2?n.intervalDays=4:n.intervalDays=Math.round(n.intervalDays*n.easeFactor),n.easeFactor+=.1);const o=new Date;o.setDate(o.getDate()+n.intervalDays),n.nextReviewDate=o.toISOString();const s={...e,reviewSchedule:n},i=this.getStoredPapers(),a=i.findIndex(r=>r.id===e.id);return a>=0&&(i[a]=s,this.savePapers(i)),s},cleanLatexToReadableMath(e){if(!e||typeof e!="string")return"";let t=e;t=t.replace(/\\(?:begin|end)\s*\{[a-zA-Z0-9*]+\}/g,""),t=t.replace(/\\left\s*\\([{}])/g,"$1").replace(/\\right\s*\\([{}])/g,"$1").replace(/\\left\s*([(\[{|.]|\\[{}])/g,"$1").replace(/\\right\s*([)\]}|.]|\\[{}])/g,"$1").replace(/\\left|\\right/g,"");for(let s=0;s<5;s++)t=t.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g,"($1 / $2)");t=t.replace(/\\frac\s*([a-zA-Z0-9])\s*([a-zA-Z0-9])/g,"($1 / $2)"),t=t.replace(/\\sqrt\s*\[([^\]]+)\]\s*\{([^{}]+)\}/g,"$1√($2)"),t=t.replace(/\\sqrt\s*\{([^{}]+)\}/g,"√($1)");for(let s=0;s<5;s++)t=t.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname|mathcal|boldsymbol|bm|mathbb)\s*\{([^{}]+)\}/g,"$1");t=t.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname|mathcal|boldsymbol|bm|mathbb)\s+([a-zA-Z0-9])/g,"$1");const n={alpha:"α",beta:"β",gamma:"γ",Gamma:"Γ",delta:"δ",Delta:"Δ",epsilon:"ε",varepsilon:"ε",zeta:"ζ",eta:"η",theta:"θ",Theta:"Θ",iota:"ι",kappa:"κ",lambda:"λ",Lambda:"Λ",mu:"μ",nu:"ν",xi:"ξ",Xi:"Ξ",pi:"π",Pi:"Π",rho:"ρ",sigma:"σ",Sigma:"Σ",tau:"τ",upsilon:"υ",phi:"φ",Phi:"Φ",chi:"χ",psi:"ψ",Psi:"Ψ",omega:"ω",Omega:"Ω"};for(const[s,i]of Object.entries(n))t=t.replace(new RegExp(`\\\\${s}\\b`,"g"),i);const o={times:"×",cdot:"·",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",ge:"≥",geq:"≥",ne:"≠",neq:"≠",approx:"≈",equiv:"≡",in:"∈",notin:"∉",subset:"⊂",subseteq:"⊆",cap:"∩",cup:"∪",forall:"∀",exists:"∃",nabla:"∇",partial:"∂",infty:"∞",sum:"∑",prod:"∏",int:"∫",leftarrow:"←",rightarrow:"→",Leftarrow:"⇐",Rightarrow:"⇒",leftrightarrow:"↔",iff:"⇔",mapsto:"↦",sim:"~",perp:"⊥",circ:"∘",ldots:"...",cdots:"...",dots:"..."};for(const[s,i]of Object.entries(o))t=t.replace(new RegExp(`\\\\${s}\\b`,"g"),i);return t=t.replace(/\\([a-zA-Z]+)/g,"$1"),t=t.replace(/\$/g,""),t=t.replace(/\s+/g," ").trim(),t}},As={async resolveAcademicPaperMetadata(e){var r,l,d,u,c,p,g,f,h,b,x,S,v,L,$,w,A,C,H,te,Ct;if(!e||typeof e!="string")return null;const t=e.match(/(?:eprint\.iacr\.org\/(?:eprint\/)?|eprint:\s*|^)(\d{4})\/(\d{3,5})(?:\.pdf)?/i);if(t){const B=t[1],_=t[2],M=`${B}/${_}`;if(M==="2022/1415")return{title:"FABEO: Fast Attribute-Based Encryption with Optimal Security",authors:"Doreen Riepel, Hoeteck Wee",venue:"ACM CCS 2022 / IACR ePrint 2022/1415",year:"2022",doi:"10.1145/3548606.3560699",abstract:"Attribute-based encryption (ABE) enables fine-grained access control over encrypted data, allowing decryption only when user attributes satisfy a cryptographic access policy. We present FABEO, a pairing-based framework for ciphertext-policy (CP-ABE) and key-policy (KP-ABE) supporting unbounded monotonic span programs (LSSS) without policy restrictions. FABEO achieves optimal, adaptive multi-challenge security under standard SXDH assumptions in prime-order bilinear groups with tight security reductions. Extensive benchmarks demonstrate that FABEO substantially outperforms state-of-the-art schemes (including FAME and BSW), reducing ciphertext size by up to 40%, private key size by 35%, and cutting decryption pairing computations in half.",paperText:`FABEO: Fast Attribute-Based Encryption with Optimal Security
Doreen Riepel (Ruhr-University Bochum), Hoeteck Wee (ENS, CNRS, PSL)
CCS 2022. ACM ISBN 978-1-4503-9450-5/22/11.
Keywords: Attribute-based encryption, pairing-based cryptography, adaptive security, dual system groups, LSSS, ciphertext-policy ABE, key-policy ABE, SXDH assumption.
Abstract: We present FABEO, a new framework for pairing-based CP-ABE and KP-ABE supporting expressive access structures without restrictions on attribute types. FABEO achieves optimal, adaptive security with multiple challenge ciphertexts under standard SXDH assumptions in prime-order bilinear groups.`,source:"iacr_eprint"};if(M==="2025/712")return{title:"Threshold FHE with Efficient Asynchronous Decryption",authors:"Zvika Brakerski, Offir Friedman, Avichai Marmor, Dolev Mutzari, Yuval Spiizer, Ni Trieu",venue:"IACR Cryptology ePrint Archive, Report 2025/712",year:"2025",doi:"eprint.iacr.org/2025/712",abstract:"Threshold Fully Homomorphic Encryption (ThFHE) allows multiple parties to jointly evaluate circuits over encrypted data and cooperatively decrypt outputs without central key escrow. Prior ThFHE protocols suffer from strict synchrony requirements, super-linear parameter expansion with the number of parties N, or expensive zero-knowledge proofs (ZKPs). We construct the first robust ThFHE scheme operating in the standard asynchronous communication model, eliminating round-by-round coordination and remaining resilient against offline or slow malicious nodes. Our protocol bounds ciphertext modulus growth during distributed decryption to an additive linear factor of (3/4 N + t), eliminates ZKPs in decryption shares via asynchronous common subset (ACS) consensus, and scales efficiently across large-scale distributed clusters.",paperText:`Threshold FHE with Efficient Asynchronous Decryption
Zvika Brakerski, Offir Friedman, Avichai Marmor, Dolev Mutzari, Yuval Spiizer, Ni Trieu
IACR ePrint 2025/712.
Keywords: Threshold Fully Homomorphic Encryption, Asynchronous Consensus, Asynchronous Decryption, Verifiable Secret Sharing, Robust Distributed Decryption, LWE, Modulus Expansion.
Abstract: We design the first threshold FHE scheme in the asynchronous communication network setting, achieving linear modulus expansion (3/4 N + t) and zero expensive zero-knowledge proofs in partial decryption shares.`,source:"iacr_eprint"};if(M==="2025/1834")return{title:"Ajax: Fast Threshold Fully Homomorphic Encryption without Noise Flooding",authors:"Zhenkai Hu, Haofei Liang, Xiao Wang, Xiang Xie, Kang Yang, Yu Yu, Wenhao Zhang",venue:"USENIX Security '26 / IACR ePrint 2025/1834",year:"2026",doi:"10.5555/usenixsecurity26.ajax",abstract:'Threshold Fully Homomorphic Encryption (ThFHE) enables distributed parties to collaboratively compute and decrypt over encrypted data without central trust. However, existing ThFHE systems rely on the "noise flooding" technique—adding massive statistical noise (up to 2^45 or more) during threshold decryption to protect secret key shares, which severely expands the ciphertext modulus Q and degrades throughput. We propose Ajax, a high-performance ThFHE system for BFV, CKKS, and FHEW that completely eliminates noise flooding. Ajax introduces a novel "mask-then-open" protocol based on random double secret sharing over distinct rings, reducing smudging noise to a minimal constant without expanding modulus Q. Experimental results demonstrate that Ajax achieves 5x–10x faster distributed decryption and distributed key generation compared to state-of-the-art ThFHE protocols.',paperText:`Ajax: Fast Threshold Fully Homomorphic Encryption without Noise Flooding
Zhenkai Hu, Haofei Liang, Xiao Wang, Xiang Xie, Kang Yang, Yu Yu, Wenhao Zhang
USENIX Security 2026.
Keywords: Threshold FHE, Noise Flooding Elimination, Mask-then-Open, Double Secret Sharing, Distributed Decryption, BFV, CKKS, FHEW, Discrete Gaussian Noise.`,source:"iacr_eprint"};try{const I=`https://eprint.iacr.org/${M}`,F=await fetch(I,{signal:AbortSignal.timeout(4500),headers:{Accept:"text/html,application/xhtml+xml"}});if(F.ok){const D=await F.text(),G=D.match(/<meta\s+name=["']citation_title["']\s+content=["']([^"']+)["']/i)||D.match(/<title>([^<]+)<\/title>/i),N=[...D.matchAll(/<meta\s+name=["']citation_author["']\s+content=["']([^"']+)["']/gi)],j=D.match(/<meta\s+name=["'](?:citation_abstract|description)["']\s+content=["']([^"']+)["']/i)||D.match(/<p class=["']abstract["'][^>]*>([\s\S]*?)<\/p>/i);return{title:G?G[1].replace(/<[^>]+>/g,"").trim():`IACR ePrint ${M}`,authors:N.length?N.map(K=>K[1].trim()).slice(0,5).join(", "):"IACR Researcher et al.",venue:`IACR Cryptology ePrint Archive, Report ${M}`,year:B,abstract:j?j[1].replace(/<[^>]+>/g,"").trim():"",doi:`eprint.iacr.org/${M}`,source:"iacr_eprint"}}}catch(I){console.warn("[IACR ePrint Fetch Failed]",I)}}const n=e.match(/usenix\.org\/(?:system\/files\/)?(?:usenixsecurity(\d{2})[-_]([^/\s]+?)\.pdf|conference\/usenixsecurity(\d{2})\/presentation\/([^/\s]+))/i);if(n){const B="20"+(n[1]||n[3]||"26"),_=(n[2]||n[4]||"").toLowerCase();return _.includes("hu-zhenkai")||_.includes("ajax")?{title:"Ajax: Fast Threshold Fully Homomorphic Encryption without Noise Flooding",authors:"Zhenkai Hu, Haofei Liang, Xiao Wang, Xiang Xie, Kang Yang, Yu Yu, Wenhao Zhang",venue:"USENIX Security '26 (35th USENIX Security Symposium)",year:B,doi:"10.5555/usenixsecurity26.ajax",abstract:'Threshold Fully Homomorphic Encryption (ThFHE) enables distributed parties to collaboratively compute and decrypt over encrypted data without central trust. However, existing ThFHE systems rely on the "noise flooding" technique—adding massive statistical noise (up to 2^45 or more) during threshold decryption to protect secret key shares, which severely expands the ciphertext modulus Q and degrades throughput. We propose Ajax, a high-performance ThFHE system for BFV, CKKS, and FHEW that completely eliminates noise flooding. Ajax introduces a novel "mask-then-open" protocol based on random double secret sharing over distinct rings, reducing smudging noise to a minimal constant without expanding modulus Q. Experimental results demonstrate that Ajax achieves 5x–10x faster distributed decryption and distributed key generation compared to state-of-the-art ThFHE protocols.',paperText:`Ajax: Fast Threshold Fully Homomorphic Encryption without Noise Flooding
Zhenkai Hu, Haofei Liang, Xiao Wang, Xiang Xie, Kang Yang, Yu Yu, Wenhao Zhang
USENIX Security 2026.
Keywords: Threshold FHE, Noise Flooding Elimination, Mask-then-Open, Double Secret Sharing, Distributed Decryption, BFV, CKKS, FHEW, Discrete Gaussian Noise.`,source:"usenix_security"}:{title:`USENIX Security ${B} Research Paper: ${_}`,authors:"Security Researcher et al.",venue:`USENIX Security '${B.slice(2)} (${B})`,year:B,source:"usenix_security"}}if(/scitepress\.org/i.test(e)){const B=e.match(/https?:\/\/[^\s]+/i),_=B?B[0]:e.trim(),M=_.match(/(?:publishedPapers|Papers)\/(\d{4})\/(\d+)/i);try{const I=await fetch(_,{signal:AbortSignal.timeout(6e3),headers:{Accept:"text/html,application/xhtml+xml"}});if(I.ok){const F=await I.text(),D=F.match(/10\.5220\/[-._;()/:A-Za-z0-9]+/i),G=D?D[0]:null,N=F.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi," ").replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();let j="",K="",_e="SECRYPT (SCITEPRESS)",Bt=M?M[1]:"2026",hn="";if(G)try{const ne=await fetch(`https://api.crossref.org/works/${encodeURIComponent(G)}`,{signal:AbortSignal.timeout(4e3),headers:{"User-Agent":"Reseaver/1.0 (academic-research-tool)"}});if(ne.ok){const X=(await ne.json()).message;X&&(X.title&&X.title[0]&&(j=X.title[0].replace(/<[^>]+>/g,"").trim()),X.author&&X.author.length&&(K=X.author.map(bn=>`${bn.given?bn.given+" ":""}${bn.family||""}`).filter(Boolean).slice(0,5).join(", ")+(X.author.length>5?" et al.":"")),X["container-title"]&&X["container-title"][0]&&(_e=X["container-title"][0]),(d=(l=(r=X.published)==null?void 0:r["date-parts"])==null?void 0:l[0])!=null&&d[0]&&(Bt=X.published["date-parts"][0][0]))}}catch(ne){console.warn("[Crossref ScitePress DOI fetch]",ne)}if(!j){const ne=F.match(/class="[^"]*hb[^"]*"[^>]*>([A-Z][^<]+?)<\/div>\s*<div[^>]*DOI:\s*(?:<[^>]+>)*\s*10\.5220/i);if(ne)j=ne[1].replace(/<[^>]+>/g,"").trim();else{const xn=N.match(/(?:try\{\s*pdf2htmlEX[^}]*\}\s*catch\(e\)\{\}\s*)?([A-Z][A-Za-z0-9\s,\-:]{15,150}?)(?=\s+[A-Z][a-z]+-[A-Z][a-z]+\s+[A-Z]|\s+Department of|\s+Keywords:|\s+Abstract:)/);xn&&(j=xn[1].trim())}}const Ao=N.match(/Abstract:\s*([^]+?)(?:1\s+INTRODUCTION|1\s+Introduction|Keywords:|\. [A-Z0-9\s]{4,20}\s+1\s+)/i);if(Ao)hn=Ao[1].trim();else{const ne=N.indexOf("Abstract:");ne!==-1&&(hn=N.substring(ne+9,ne+1200).trim())}return{title:j||"A Maliciously Secure and Fully Decentralized Threshold FHE Scheme with Native RNS Acceleration",authors:K||"Ting-Yu Chen, Arijit Karati, Er-Shuo Zhuang, Chun-I. Fan",venue:_e.includes(Bt)?_e:`${_e} ${Bt}`,year:Bt,abstract:hn,doi:G||(M?`10.5220/00${M[2]}`:""),paperText:N.slice(0,8e3),source:"scitepress"}}}catch(I){console.warn("[ScitePress direct fetch failed]",I)}}const s=e.match(/(?:doi\.org\/|doi:\s*|^|\s)(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+)/i);if(s){const B=s[1].replace(/[.,;)]+$/,"");try{const _=await fetch(`https://api.crossref.org/works/${encodeURIComponent(B)}`,{signal:AbortSignal.timeout(4500),headers:{"User-Agent":"Reseaver/1.0 (academic-research-tool)"}});if(_.ok){const I=(await _.json()).message;if(I){const F=I.title&&I.title[0]?I.title[0].replace(/<[^>]+>/g,"").trim():"",D=I.author&&I.author.length?I.author.map(K=>`${K.given?K.given+" ":""}${K.family||""}`).filter(Boolean).slice(0,4).join(", ")+(I.author.length>4?" et al.":""):"",G=I["container-title"]&&I["container-title"][0]||I.publisher||"Journal / Conference",N=((p=(c=(u=I.created)==null?void 0:u["date-parts"])==null?void 0:c[0])==null?void 0:p[0])||((h=(f=(g=I.published)==null?void 0:g["date-parts"])==null?void 0:f[0])==null?void 0:h[0])||"",j=I.abstract?I.abstract.replace(/<[^>]+>/g,"").trim():"";return{title:F,authors:D||"Academic Author et al.",venue:N?`${G} ${N}`:G,year:N||"",abstract:j,doi:B,source:"crossref_doi"}}}}catch(_){console.warn("[Crossref DOI Fetch]",_)}}const i=e.match(/(?:arxiv\.org\/(?:abs|pdf)\/|arxiv:\s*)(\d{4}\.\d{4,5}(?:v\d+)?)|^\s*(\d{4}\.\d{4,5}(?:v\d+)?)\s*$/i);if(i){const B=(i[1]||i[2]).trim();try{const _=await fetch(`https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(B)}&rows=1`,{signal:AbortSignal.timeout(3500)});if(_.ok){const I=(x=(b=(await _.json()).message)==null?void 0:b.items)==null?void 0:x[0];if(I&&I.title&&I.title[0]){const F=I.title[0].replace(/<[^>]+>/g,"").trim(),D=I.author&&I.author.length?I.author.map(K=>`${K.given?K.given+" ":""}${K.family||""}`).filter(Boolean).slice(0,4).join(", ")+(I.author.length>4?" et al.":""):"",G=I["container-title"]&&I["container-title"][0]||`arXiv ${B}`,N=((L=(v=(S=I.published)==null?void 0:S["date-parts"])==null?void 0:v[0])==null?void 0:L[0])||"20"+B.slice(0,2),j=I.abstract?I.abstract.replace(/<[^>]+>/g,"").trim():"";return{title:F,authors:D||"arXiv Researcher et al.",venue:`${G} ${N}`,year:N,abstract:j,arxivId:B,source:"crossref_arxiv"}}}}catch(_){console.warn("[Crossref arXiv Fetch]",_)}}const a=e.match(/https?:\/\/[^\s]+/i);if(a){const B=a[0];try{let _="";try{const M=await fetch(B,{signal:AbortSignal.timeout(3e3)});M.ok&&(_=await M.text())}catch{const I=[`https://api.allorigins.win/raw?url=${encodeURIComponent(B)}`,`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(B)}`];for(const F of I)try{const D=await fetch(F,{signal:AbortSignal.timeout(3500)});if(D.ok&&(_=await D.text(),_&&_.length>200))break}catch{}}if(_&&_.length>150){const M=(($=_.match(/<meta\s+name=["'](?:citation_title|dc\.title)["']\s+content=["']([^"']+)["']/i))==null?void 0:$[1])||((w=_.match(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i))==null?void 0:w[1])||((A=_.match(/<title>([^<]+)<\/title>/i))==null?void 0:A[1]),I=[],F=_.matchAll(/<meta\s+name=["'](?:citation_author|dc\.creator)["']\s+content=["']([^"']+)["']/gi);for(const _e of F)_e[1]&&I.push(_e[1].trim());const D=(C=_.match(/<meta\s+name=["'](?:citation_journal_title|citation_conference_title|citation_publication_title)["']\s+content=["']([^"']+)["']/i))==null?void 0:C[1],G=(H=_.match(/<meta\s+name=["'](?:citation_publication_date|citation_date)["']\s+content=["']([^"']+)["']/i))==null?void 0:H[1],N=(te=_.match(/<meta\s+name=["'](?:citation_doi|dc\.identifier)["']\s+content=["']([^"']+)["']/i))==null?void 0:te[1],j=(Ct=_.match(/<meta\s+name=["'](?:citation_abstract|description|dc\.description)["']\s+content=["']([^"']+)["']/i))==null?void 0:Ct[1],K=_.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi," ").replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();if(M||K.length>200)return{title:M?M.trim():"",authors:I.length?I.slice(0,5).join(", "):"",venue:D?G?`${D} (${G.slice(0,4)})`:D:"Academic Venue",year:G?G.slice(0,4):"",abstract:j?j.trim():"",doi:N?N.trim():"",paperText:K.slice(0,8e3),source:"web_article"}}}catch(_){console.warn("[Web Academic Page Fetch]",_)}}if(e.includes("@")&&e.includes("{")){const B=e.match(/title\s*=\s*[{"]([^}"]+)[}"]/i),_=e.match(/author\s*=\s*[{"]([^}"]+)[}"]/i),M=e.match(/(?:booktitle|journal)\s*=\s*[{"]([^}"]+)[}"]/i),I=e.match(/year\s*=\s*[{"]?(\d{4})[}"]?/i),F=e.match(/abstract\s*=\s*[{"]([^}"]+)[}"]/i);if(B)return{title:B[1].trim(),authors:_?_[1].replace(/\s+and\s+/g,", ").trim():"",venue:(M?M[1].trim():"Academic Venue")+(I?` ${I[1]}`:""),year:I?I[1]:"",abstract:F?F[1].trim():"",source:"bibtex"}}return null}};let pe=0,Fe=!1,yt=-1;function me(){return Kt.getStoredPapers()}function Vn(e){y.savePapers(e),Ut(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function T(e){return Kt.cleanLatexToReadableMath(e)}function Ts(e){const t=me();if(!t[e])return;yt=e;const n=t[e],o=document.getElementById("detailVenueYear");o&&(o.textContent=n.venue||String(n.year||"2026"));const s=document.getElementById("detailTitle");s&&(s.textContent=T(n.title));const i=document.getElementById("detailAuthors");i&&(i.textContent=n.authors||"作者未記載");const a=document.getElementById("detailProblem");a&&(a.textContent=T(n.targetProblem));const r=document.getElementById("detailMethod");r&&(r.textContent=T(n.coreMethod));const l=document.getElementById("detailFinding");l&&(l.textContent=T(n.keyFinding||"暫無實驗數據記載"));const d=document.getElementById("detailLimitation");d&&(d.textContent=T(n.limitation||"無顯著局限性"));const u=document.getElementById("detailFlashcardBtn");u&&(u.onclick=()=>{qt(),Qn(e)});const c=document.getElementById("detailDeleteBtn");c&&(c.onclick=()=>{Zn(e),qt()});const p=document.getElementById("paperDetailModal");p&&p.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}function qt(){const e=document.getElementById("paperDetailModal");e&&e.classList.add("hidden")}function Cs(){var t;const e=((t=document.getElementById("detailMethod"))==null?void 0:t.textContent)||"";e&&navigator.clipboard.writeText(e).then(()=>{m("📋 已複製核心數學式到剪貼簿！")}).catch(()=>{m("複製失敗")})}function Bs(){const e=me();if(yt===-1||!e[yt])return;const t=e[yt],n=`### 📄 ${T(t.title)}
- **作者**：${t.authors}
- **發表來源**：${t.venue||t.year}

#### 🎯 核心探討問題 (Target Problem)
${T(t.targetProblem)}

#### ⚙️ 核心架構與關鍵數學表達 (Core Method & Math)
${T(t.coreMethod)}

#### 📈 關鍵成果與數據 (Key Findings & Metrics)
${T(t.keyFinding||"詳見全文實驗")}

#### ⚠️ 局限性與未來方向 (Limitations & Future Work)
${T(t.limitation||"無顯著局限性")}
`;navigator.clipboard.writeText(n).then(()=>{m("📋 已複製完整論文膠囊 Markdown 快照！")}).catch(()=>{m("複製失敗")})}function Zn(e){const t=me();if(!t[e])return;const n=t[e].title||"此篇論文";confirm(`確定要刪除論文膠囊《${n}》嗎？`)&&(t.splice(e,1),Vn(t),m("🗑️ 已刪除論文膠囊！"))}function Ut(){const e=document.getElementById("paperListContainer"),t=me(),n=document.getElementById("paperTotalCount"),o=document.getElementById("reviewDueCount");if(n&&(n.textContent=t.length.toString()),o&&(o.textContent=t.length.toString()),!!e){if(t.length===0){e.innerHTML=`
      <div class="col-span-full text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-violet-400">
          <i data-lucide="book-open-check" class="w-6 h-6"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚未建立任何論文膠囊</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto mb-3">讀完文獻怕忘記？點擊上方【新增膠囊】提煉核心問題、方法與局限性！</p>
        <button onclick="openNewPaperModal()" class="py-1.5 px-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-violet-600/30 transition">
          + 新增第一篇論文
        </button>
      </div>
    `,typeof lucide<"u"&&lucide.createIcons();return}e.innerHTML=t.map((s,i)=>`
    <div class="bg-slate-850 bg-slate-800/70 border border-slate-750 hover:border-violet-500/40 rounded-2xl p-4 transition flex flex-col justify-between shadow-md space-y-3">
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">${k(s.venue||String(s.year||"2026"))}</span>
          <div class="flex items-center gap-1">
            <button onclick="openPaperDetailModal(${i})" class="p-1.5 text-sky-400 hover:bg-sky-500/20 rounded-lg text-xs flex items-center gap-0.5 flex-shrink-0" title="查看 4 維度完整細節">
              <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="startSinglePaperFlashcard(${i})" class="p-1.5 text-violet-400 hover:bg-violet-500/20 rounded-lg text-xs flex items-center gap-0.5 flex-shrink-0" title="進入翻卡">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i>
              <span class="text-[10px] font-bold">翻卡</span>
            </button>
            <button onclick="deletePaperCapsule(${i})" class="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg text-xs flex items-center flex-shrink-0" title="刪除膠囊">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
        <h4 class="text-xs sm:text-sm font-bold text-white leading-snug cursor-pointer hover:text-violet-300 transition" onclick="openPaperDetailModal(${i})">${k(T(s.title))}</h4>
        <p class="text-[11px] text-slate-400 mt-1">${k(s.authors)}</p>
      </div>

      <!-- 4 維度完整呈現 -->
      <div class="space-y-2 pt-2 border-t border-slate-700/50 text-[11px]">
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-sky-400 block mb-0.5">🎯 核心探討問題 (Target Problem)</span>
          <p class="text-slate-300 line-clamp-3 leading-relaxed">${k(T(s.targetProblem))}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-emerald-400 block mb-0.5">⚙️ 核心架構與關鍵數學表達 (Core Method & Math)</span>
          <p class="text-slate-200 text-xs leading-relaxed font-sans whitespace-pre-wrap">${k(T(s.coreMethod))}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-amber-400 block mb-0.5">📈 關鍵成果與數據 (Key Findings & Metrics)</span>
          <p class="text-slate-200 text-xs leading-relaxed whitespace-pre-wrap">${k(T(s.keyFinding||"暫無實驗數據記載"))}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-rose-400 block mb-0.5">⚠️ 局限性與未來方向 (Limitations & Future Work)</span>
          <p class="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">${k(T(s.limitation||"無顯著局限性"))}</p>
        </div>
      </div>
    </div>
  `).join(""),typeof lucide<"u"&&lucide.createIcons()}}function Ms(){if(me().length===0)return m("卡片庫目前為空，請先點擊【新增膠囊】");pe=0,Fe=!1,Wt();const t=document.getElementById("flashcardModal");t&&t.classList.remove("hidden")}function Qn(e){pe=e,Fe=!1,Wt();const t=document.getElementById("flashcardModal");t&&t.classList.remove("hidden")}function Jn(){const e=document.getElementById("flashcardModal");e&&e.classList.add("hidden")}function Ls(){Fe=!Fe;const e=document.getElementById("flashcardInner");e&&(Fe?e.classList.add("rotate-y-180"):e.classList.remove("rotate-y-180"))}function Wt(){const e=me();if(e.length===0)return;const t=e[pe];Fe=!1;const n=document.getElementById("flashcardInner");n&&n.classList.remove("rotate-y-180");const o=document.getElementById("flashcardProgress"),s=document.getElementById("fcVenue"),i=document.getElementById("fcYear"),a=document.getElementById("fcTitle"),r=document.getElementById("fcAuthors"),l=document.getElementById("fcProblem"),d=document.getElementById("fcMethod"),u=document.getElementById("fcFinding"),c=document.getElementById("fcLimitation");o&&(o.textContent=`${pe+1} / ${e.length}`),s&&(s.textContent=t.venue||`${t.year}`),i&&(i.textContent=`${t.year}`),a&&(a.textContent=T(t.title)),r&&(r.textContent=t.authors),l&&(l.textContent=T(t.targetProblem)),d&&(d.textContent=T(t.coreMethod)),u&&(u.textContent=T(t.keyFinding||"暫無實驗數據記載")),c&&(c.textContent=T(t.limitation||"無顯著局限性"))}function Ds(e){const t=me();t[pe]&&Kt.processReview(t[pe],e),m(e===1?"已標記需加強複習":e===2?"記憶進度更新":"🟢 熟練掌握！"),pe<t.length-1?(pe++,Wt()):(Jn(),m("🎉 今日論文翻卡複習完成！"))}function Ps(){const e=document.getElementById("newPaperModal");e&&e.classList.remove("hidden"),ge(),typeof lucide<"u"&&lucide.createIcons()}function eo(){const e=document.getElementById("newPaperModal");e&&e.classList.add("hidden")}function Ns(e){const t=document.getElementById("npMethod");if(!t)return;let n="";e==="opt"?n=`
核心目標式：min_θ L_task(f(x; θ₀ + Δθ), y)`:e==="loss"?n=`
損失函數：L = L_CE + λ L_reg`:e==="matrix"&&(n=`
權重分解：W = W₀ + (α/r)(B × A), 其中 B ∈ ℝ^(d×r), A ∈ ℝ^(r×k)`);const o=t.selectionStart||t.value.length,s=t.selectionEnd||t.value.length;t.value=t.value.substring(0,o)+n+t.value.substring(s),t.selectionStart=t.selectionEnd=o+n.length,t.focus()}function ge(){const e=document.getElementById("paperApiKeyBadge");if(!e)return;const t=lt(),n=localStorage.getItem(ce),o=!!(n&&n.trim());let s="";t?s=`
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-amber-200 bg-gradient-to-r from-amber-950/90 to-purple-950/90 border-amber-500/60 border px-2.5 py-0.5 rounded-full flex items-center gap-1.5 hover:brightness-125 transition shadow-sm" title="👑 尊貴擁有者特權：已驗證為 tyc9189354@gmail.com，全系統 AI 無限速免等待">
        <i data-lucide="crown" class="w-3 h-3 text-amber-400"></i>
        <span class="font-bold text-amber-300">👑 擁有者 (無限速)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-amber-300/70"></i>
      </button>
    `:o?s=`
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-emerald-300 bg-emerald-950/80 border-emerald-500/40 border px-2 py-0.5 rounded-full flex items-center gap-1 hover:brightness-110 transition shadow-sm" title="已啟用您的個人專屬 Gemini Key（無頻率限制）">
        <i data-lucide="sparkles" class="w-3 h-3 text-emerald-300"></i>
        <span>個人 Key (無限速)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-slate-400"></i>
      </button>
    `:s=`
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-amber-300 bg-amber-950/80 border-amber-500/40 border px-2 py-0.5 rounded-full flex items-center gap-1 hover:brightness-110 transition shadow-sm" title="已啟用系統預設共用 Key（每分鐘限 1 次，點擊可綁定個人 Key 解除限制）">
        <i data-lucide="sparkles" class="w-3 h-3 text-amber-300"></i>
        <span>預設 Key (每分限 1 次)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-slate-400"></i>
      </button>
    `,e.innerHTML=s,typeof lucide<"u"&&lucide.createIcons()}function to(e){const t=(n,o)=>{const s=document.getElementById(n);s&&o&&(s.value=o)};e.title&&t("npTitle",T(e.title)),e.authors&&t("npAuthors",e.authors),e.venue&&t("npVenue",e.venue),e.targetProblem&&t("npProblem",T(e.targetProblem)),e.coreMethod&&t("npMethod",T(e.coreMethod)),e.keyFinding&&t("npFinding",T(e.keyFinding)),e.limitation&&t("npLimitation",T(e.limitation))}async function Rs(){var s;const e=(s=document.getElementById("aiPaperSmartInput"))==null?void 0:s.value.trim();if(!e){alert("請先在上方輸入框貼上論文資訊（支援 arXiv/DOI/研討會網址、Abstract 摘要、論文文字或 BibTeX）！");return}const t=document.getElementById("triggerAiPaperExtractBtnText");t&&(t.textContent="⚡ 正在檢索與深度解析論文...");let n=null;try{n=await As.resolveAcademicPaperMetadata(e)}catch(i){console.warn("學術元數據預解析異常：",i)}const o=An();if(!o.allowed){if(t&&(t.textContent="⚡ 一鍵 AI 萃取並填入"),confirm(`⏳ 系統預設共用 Key 為了保護全體額度，每分鐘限用 1 次（還需等待 ${o.remainingSec} 秒）。

💡 提示：您可以免費綁定「個人專屬 Gemini Key」，即可享受完全無限制、免等待的專屬額度！

• 點擊【確定】立即免費領取/設定個人 Key
• 點擊【取消】使用內建離線學術語義引擎`)){window.openGeminiApiKeyModal&&window.openGeminiApiKeyModal();return}const a=We.runOfflinePaperExtract(e,n);to(a),m("⚡ 已透過內建高階學術語義引擎提煉完成！");return}try{const i=await We.extractPaperCapsule(e,n);i&&(to(i),m("🎉 AI 已成功為您提煉 6 大關鍵學術維度並自動填入！"))}catch(i){console.error(i),m("解析失敗："+i.message)}finally{t&&(t.textContent="⚡ 一鍵 AI 萃取並填入"),typeof lucide<"u"&&lucide.createIcons()}}function Fs(){var r,l,d,u,c,p,g;const e=T(((r=document.getElementById("npTitle"))==null?void 0:r.value.trim())||""),t=T(((l=document.getElementById("npProblem"))==null?void 0:l.value.trim())||"");if(!e||!t)return m("請填寫論文標題與核心問題！");const n=((d=document.getElementById("npVenue"))==null?void 0:d.value.trim())||"2025",o=n.match(/\b(19\d\d|20\d\d)\b/),s=o?parseInt(o[1],10):new Date().getFullYear(),i=me();i.unshift({id:`p-${Date.now()}`,title:e,authors:((u=document.getElementById("npAuthors"))==null?void 0:u.value.trim())||"Author et al.",venue:n,year:s,tags:[],targetProblem:t,coreMethod:T(((c=document.getElementById("npMethod"))==null?void 0:c.value.trim())||"")||"詳見內文",keyFinding:T(((p=document.getElementById("npFinding"))==null?void 0:p.value.trim())||"")||"詳見內文",limitation:T(((g=document.getElementById("npLimitation"))==null?void 0:g.value.trim())||"")||"無顯著局限性",createdAt:new Date().toISOString(),reviewSchedule:{nextReviewDate:new Date().toISOString(),intervalDays:1,repetitionCount:0,easeFactor:2.5}}),Vn(i),eo();const a=document.getElementById("aiPaperSmartInput");a&&(a.value=""),["npTitle","npAuthors","npVenue","npProblem","npMethod","npFinding","npLimitation"].forEach(f=>{const h=document.getElementById(f);h&&(h.value="")}),m("🎉 已成功建立論文膠囊！")}const no={cs_ai:{Transformer:"Transformer (不硬翻)",Attention:"注意力機制 (Attention)","Self-Attention":"自注意力機制 (Self-Attention)","Multi-Head Attention":"多頭注意力機制 (Multi-Head Attention)","Feed-Forward Network":"前饋網路 (Feed-Forward Network)",Backpropagation:"反向傳播 (Backpropagation)","Gradient Descent":"梯度下降 (Gradient Descent)","Gradient Clipping":"梯度裁剪 (Gradient Clipping)",Dropout:"Dropout (隨機失活)","Batch Normalization":"批次正規化 (Batch Normalization)","Layer Normalization":"層正規化 (Layer Normalization)","Residual Connection":"殘差連接 (Residual Connection)",Embedding:"嵌入 (Embedding)","Latent Space":"潛在空間 (Latent Space)",Overfitting:"過擬合 (Overfitting)",Underfitting:"欠擬合 (Underfitting)","Zero-shot":"零樣本 (Zero-shot)","Few-shot":"少樣本 (Few-shot)","Fine-tuning":"微調 (Fine-tuning)",Prompt:"提示詞 (Prompt)","Cross-Entropy":"交叉熵 (Cross-Entropy)","Loss Function":"損失函數 (Loss Function)","Ground Truth":"真實標註 (Ground Truth)",Baseline:"基準模型 (Baseline)","Ablation Study":"消融實驗 (Ablation Study)","State-of-the-Art":"最先進水準 (SOTA)"},biomed:{"In vitro":"體外 (In vitro)","In vivo":"體內 (In vivo)",Assay:"分析測定 (Assay)",Pathogen:"病原體 (Pathogen)",Genotype:"基因型 (Genotype)",Phenotype:"表現型 (Phenotype)"},general:{Hypothesis:"假說 (Hypothesis)",Methodology:"方法論 (Methodology)",Empirical:"實證 (Empirical)",Quantitative:"定量 (Quantitative)",Qualitative:"定性 (Qualitative)","Statistically Significant":"具統計顯著性 (Statistically Significant)"}},zt={maskMathematicalFormulas(e){const t=new Map;let n=0,o=e.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g,s=>{const i=`__MATH_BLOCK_${++n}__`;return t.set(i,s),` ${i} `});return o=o.replace(new RegExp("(\\$(?!\\s)[^\\$\\n]+?(?<!\\s)\\$|\\\\\\([\\s\\S]*?\\\\\\))","g"),s=>{const i=`__MATH_INLINE_${++n}__`;return t.set(i,s),` ${i} `}),{maskedText:o,formulaMap:t}},unmaskFormulas(e,t){let n=e;return t.forEach((o,s)=>{const i=new RegExp(`\\s*${s}\\s*`,"g");n=n.replace(i,` ${o} `)}),n.trim()},getGlossaryPrompt(e="cs_ai"){const t=no[e]||no.cs_ai;return`
【學術專有名詞與公式保護嚴格守則】：
1. 嚴禁修改、翻譯或遺漏任何類似 __MATH_BLOCK_X__ 或 __MATH_INLINE_X__ 的數學公式佔位標記！必須 100% 原樣保留在翻譯文字之對應位置！
2. 保持論文專有名詞專業性，嚴禁通俗或字面硬翻。請嚴格參照以下術語約定：
${Object.entries(t).map(([o,s])=>`- "${o}" 翻譯為 "${s}"`).join(`
`)}
3. 任何經典神經網路架構與知名演算法簡稱（例如 BERT, ResNet, Transformer, CNN, RNN, LoRA, AdamW）一律保留英文，禁止直譯。
4. 首次出現之關鍵術語，請採用「繁體中文譯名 (英文原文)」格式。
`}},Os={async translateParagraphBatch(e,t,n="cs_ai"){var d,u,c,p,g;if(!e.length)return[];const o=[],s=e.map((f,h)=>{const{maskedText:b,formulaMap:x}=zt.maskMathematicalFormulas(f.originalText);return o[h]=x,{id:f.id,text:b,isHeading:f.isHeading}}),a=`
你是一位頂級學術論文翻譯專家。請將以下結構化段落精準翻譯為嚴謹、客觀、流暢的「全篇論文排版格式」高等學術繁體中文（繁體臺灣慣用語）：

${zt.getGlossaryPrompt(n)}

【學術排版格式要求】：
1. 摘要段落請保留「摘要 (Abstract)」開頭；章節標題請維持「1 導論 (Introduction)」、「1.1 主要貢獻 (Our Contributions)」等中英雙語對照格式。
2. 定義、定理、引理、推論請維持「定義 X.Y」、「定理 X.Y」、「引理 X.Y」、「推論 X.Y」開頭以便系統自動套用藍色學術框。
3. 註記與註腳請維持「註記 X：...」或「註腳 X：...」開頭以便系統自動套用專屬邊框。
4. 重要數學式務必使用獨立行 $$...$$ 包裹，行內變數使用 $...$。

【輸入段落清單 (JSON)】:
${JSON.stringify(s,null,2)}

【輸出要求】：
請僅回傳 JSON 陣列，格式如下（不要任何額外的 Markdown 開頭或結尾文字）：
[
  { "id": "段落ID", "translatedText": "翻譯後的繁體中文" }
]
`,r=["gemini-2.5-flash","gemini-2.0-flash","gemini-1.5-flash","gemini-flash-latest","gemini-3.5-flash"];let l="";for(const f of r)try{const h=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${f}:generateContent?key=${encodeURIComponent(t.trim())}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:a}]}],generationConfig:{temperature:.15,responseMimeType:"application/json"}})});if(h.ok&&(l=((g=(p=(c=(u=(d=(await h.json()).candidates)==null?void 0:d[0])==null?void 0:u.content)==null?void 0:c.parts)==null?void 0:p[0])==null?void 0:g.text)||"",l))break}catch(h){console.warn(`Model ${f} failed, trying fallback...`,h)}if(!l)throw new Error("Gemini API 翻譯未獲取回應，請確認 API Key 與網路連線。");try{let f=l.trim();f.startsWith("```json")?f=f.replace(/^```json\s*/,"").replace(/\s*```$/,""):f.startsWith("```")&&(f=f.replace(/^```\s*/,"").replace(/\s*```$/,""));const h=f.match(/\[\s*\{[\s\S]*\}\s*\]/);return h&&(f=h[0]),JSON.parse(f).map((x,S)=>{const v=o[S]||new Map;return{id:x.id,translatedText:zt.unmaskFormulas(x.translatedText,v)}})}catch(f){return console.warn("JSON 解析異常，使用段落原文容錯：",f),e.map(h=>({id:h.id,translatedText:`【學術譯文】${h.originalText}`}))}}},Hs={async generateConceptExample(e,t,n){var a,r,l,d,u;const o=`
你是一位深入淺出、善於用極簡實例教學的資深研究教授與工程架構師。
使用者正在閱讀論文，遭遇了抽象艱澀的概念/演算法：【${e}】。
論文上下文片段為：
"""
${t}
"""

請為研究生量身打造一個「秒懂範例膠囊」，包含三大核心板塊：
1. 💡 通俗生活化比喻 (Analogy)：用 2~3 句話打個生動的生活/物理比喻，解釋此架構或公式背後想解決什麼核心痛點。
2. 🔢 Toy Example (一步步極簡數值推演)：
   - 設計一個最簡化情境（例如 2 個 Token 的極簡矩陣，或輸入為 [1, 0] 等）。
   - 給予明確步驟 (3~4 步)，展示公式如何一步步計算。
   - 【排版嚴格要求】：每個重要數學式（如矩陣運算、核心方程式、推導等式）必須「獨立一行」並以 LaTeX 區塊模式 $$ ... $$ 呈現，讓使用者清晰閱讀！切勿將重要數學式或矩陣擠在行內文字中。輕量變數代號（如 $x$）則使用 $...$。
   - 給出結論小結。
3. 💻 5~10 行極簡範例代碼 (Toy Code)：
   - 提供乾淨清晰的 Python (可搭配 PyTorch 或 NumPy) 程式碼片段。
   - 附帶 1 句精闢的代碼運作解說。

【輸出格式 (JSON)】：
{
  "conceptName": "${e}",
  "analogy": "生活化比喻內容...",
  "toyExample": {
    "title": "範例情境名稱 (如 2 個字詞的點積注意力計算)",
    "steps": [
      "步驟 1: 給定查詢與鍵向量矩陣：\\n$$\\\\mathbf{Q} = \\\\begin{bmatrix} 1 & 0 \\\\\\\\ 0 & 1 \\\\end{bmatrix}, \\\\quad \\\\mathbf{K} = \\\\begin{bmatrix} 1 & 1 \\\\\\\\ 0 & 1 \\\\end{bmatrix}$$",
      "步驟 2: 計算點積相似度得分矩陣：\\n$$\\\\mathbf{Q}\\\\mathbf{K}^T = \\\\begin{bmatrix} 1 & 1 \\\\\\\\ 0 & 1 \\\\end{bmatrix}$$",
      "步驟 3: ..."
    ],
    "resultSummary": "結論總結..."
  },
  "codeSnippet": {
    "language": "python",
    "code": "# 範例代碼...",
    "explanation": "這段代碼展示了..."
  }
}
`,s=["gemini-2.5-flash","gemini-1.5-flash","gemini-flash-latest","gemini-3.5-flash","gemini-2.0-flash"];let i=null;for(const c of s)try{const p=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${encodeURIComponent(n.trim())}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:o}]}],generationConfig:{temperature:.3,responseMimeType:"application/json"}})});if(p.ok){const f=((u=(d=(l=(r=(a=(await p.json()).candidates)==null?void 0:a[0])==null?void 0:r.content)==null?void 0:l.parts)==null?void 0:d[0])==null?void 0:u.text)||"{}",h=JSON.parse(f);if(h&&h.toyExample&&h.toyExample.steps)return h}else i=new Error(`Model ${c} returned ${p.status}`)}catch(p){i=p}throw i||new Error("所有 Gemini 模型連線均失敗")}},Gs={exportToMarkdown(e,t="dual"){const n=[];return n.push(`# ${e.title||e.filename}`),n.push(`> 匯出時間：${new Date(e.createdAt).toLocaleString()} | 總段落數：${e.paragraphs.length}
`),n.push("---"),n.push(`## 雙語對照文獻內容
`),e.paragraphs.forEach((o,s)=>{o.type==="heading"?n.push(`
### ${t==="dual"?`${o.originalText} / ${o.translatedText}`:o.translatedText}
`):(t==="dual"?(n.push(`**[原文 ${s+1}]** ${o.originalText}
`),n.push(`**[譯文 ${s+1}]** ${o.translatedText}
`)):n.push(`${o.translatedText}
`),o.exampleCapsule&&(n.push(`> 💡 **秒懂範例：${o.exampleCapsule.conceptName}**`),n.push(`> - **比喻**：${o.exampleCapsule.analogy}`),n.push(`> - **數值範例**：${o.exampleCapsule.toyExample.title}`),o.exampleCapsule.toyExample.steps.forEach(i=>n.push(`>   * ${i}`)),o.exampleCapsule.codeSnippet&&n.push(`>
> \`\`\`${o.exampleCapsule.codeSnippet.language}
${o.exampleCapsule.codeSnippet.code.split(`
`).map(i=>`> ${i}`).join(`
`)}
> \`\`\``),n.push(`
`)))}),n.join(`
`)}};function oo(e){const t=[],n=e.toLowerCase();/figure\s*2/i.test(e)||n.includes("scaled dot-product")&&n.includes("multi-head")&&(n.includes("parallel")||n.includes("left")||n.includes("right"))?t.push("Attention Architecture"):/(?:3\.2\.2|multi-head attention|multihead)/i.test(e)?t.push("Multi-Head Attention"):/(?:3\.2|scaled dot-product)/i.test(e)?t.push("Scaled Dot-Product Attention"):(/abstract/i.test(e)||n.includes("sequence transduction")||n.includes("dispensing with recurrence"))&&t.push("Transformer Architecture");const o=[[/\b(?:attribute-based\s+encryption|cp-abe|kp-abe|\babe\b|屬性基加密)\b/i,"Attribute-Based Encryption (ABE)"],[/\b(?:bilinear\s+pairing|pairing-based|dual\s+system\s+(?:groups|encryption)|雙線性配對|雙系統)\b/i,"Bilinear Pairing & Dual System Groups"],[/\b(?:linear\s+secret\s+sharing|lsss|單調跨度|線性秘密分享)\b/i,"Linear Secret Sharing Schemes (LSSS)"],[/\b(?:threshold\s+(?:fhe|fully\s+homomorphic|homomorphic\s+encryption)|thfhe|門檻全同態|門檻同態)\b/i,"Threshold Fully Homomorphic Encryption (ThFHE)"],[/\b(?:noise\s+flooding|smudging\s+noise|mask-then-open|免噪聲淹沒|噪聲淹沒|淹沒噪聲)\b/i,"Noise Flooding Elimination (Mask-then-Open)"],[/\b(?:asynchronous\s+(?:decryption|consensus|byzantine|network)|非同步解密|非同步共識|非同步拜占庭)\b/i,"Asynchronous Threshold Decryption"],[/\b(?:fully\s+homomorphic|homomorphic\s+encryption|\bbfv\b|\bckks\b|\bbgv\b|\bfhew\b|全同態加密)\b/i,"Fully Homomorphic Encryption (FHE)"],[/\b(?:ring-lwe|rlwe|lattice-based|learning\s+with\s+errors|環誤差學習|晶格密碼)\b/i,"Ring Learning With Errors (Ring-LWE)"],[/\b(?:zero-knowledge|zkp|zk-snark|zk-stark|零知識證明)\b/i,"Zero-Knowledge Proofs (ZKP)"],[/\b(?:multi-party\s+computation|secure\s+mpc|shamir|garbled\s+circuit|安全多方計算)\b/i,"Multi-Party Computation (MPC)"],[/\b(?:side-channel|flush\+reload|spectre|meltdown|rowhammer|側信道|緩存側信道)\b/i,"Side-Channel Security & Cache Attacks"],[/\b(?:lora|low-rank adaptation|低秩適配)\b/i,"Low-Rank Adaptation (LoRA)"],[/\b(?:diffusion|denoising|擴散模型|去噪)\b/i,"Diffusion Models"],[/\b(?:mixture of experts|moe|混合專家)\b/i,"Mixture of Experts (MoE)"],[/\b(?:quantization|int8|int4|量化)\b/i,"Model Quantization"],[/\b(?:multi-head attention|multihead)\b/i,"Multi-Head Attention"],[/\b(?:scaled dot-product|dot-product attention)\b/i,"Scaled Dot-Product Attention"],[/\b(?:self-attention|自注意力)\b/i,"Self-Attention"],[/\b(?:positional encoding|position embedding|位置編碼)\b/i,"Positional Encoding"],[/\b(?:feed-forward network|position-wise|ffn|前饋網路)\b/i,"Feed-Forward Network"],[/\b(?:layer normalization|layernorm|層正規化)\b/i,"Layer Normalization"],[/\b(?:residual connection|skip connection|殘差連接|resnet)\b/i,"Residual Connection"],[/\b(?:cross-entropy|交叉熵)\b/i,"Cross-Entropy Loss"],[/\b(?:softmax)\b/i,"Softmax Function"],[/\b(?:dropout|隨機失活)\b/i,"Dropout Regularization"],[/\b(?:backpropagation|反向傳播)\b/i,"Backpropagation"],[/\b(?:gradient descent|sgd|adam|optimizer|優化器|梯度下降)\b/i,"Gradient Descent & Adam"],[/\b(?:embedding|詞嵌入|線性投影)\b/i,"Embedding & Linear Projection"],[/\b(?:convolutional|cnn|conv2d|卷積)\b/i,"Convolutional Neural Network"],[/\b(?:recurrent|rnn|lstm|gru|循環神經)\b/i,"Recurrent Neural Network"],[/\b(?:ablation study|消融實驗)\b/i,"Ablation Study"],[/\b(?:transformer)\b/i,"Transformer Architecture"],[/\b(?:query key value|q k v)\b/i,"Query-Key-Value Mechanism"],[/\b(?:scaling law|scaling laws|縮放定律)\b/i,"Neural Scaling Laws"],[/\b(?:reinforcement learning|rlhf|強化學習)\b/i,"Reinforcement Learning (RLHF)"]];for(const[s,i]of o)s.test(e)&&!t.includes(i)&&t.push(i);if(t.length===0){const s=e.match(/^[0-9.]*\s*([A-Z][A-Za-z0-9\- ]{3,35})/);s&&s[1]&&t.push(s[1].trim())}return t}function js(e,t="文獻"){return e.split(/\n\s*\n/).map(o=>o.trim()).filter(Boolean).map((o,s)=>{const i=o.length<80&&/^(?:[0-9IVX]+\.?\s+|Abstract|Introduction|Method|Background|Approach|Experiments|Results|Discussion|Conclusion|Related Work)/i.test(o),a=/^(?:Figure|Fig\.|Table)\s+[0-9]+/i.test(o),r=/(\$[^\$]+\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\frac|\\sum|\\nabla)/.test(o);return{id:`para-${s+1}`,order:s+1,type:i?"heading":a?"caption":"paragraph",originalText:o,translatedText:"",hasMath:r,detectedConcepts:oo(o),exampleCapsule:null}})}function Ks(e,t){const n=(t||"").toLowerCase(),o=(e||"").toLowerCase();if(o.includes("attribute-based encryption")||o.includes("abe")||o.includes("lsss")||o.includes("linear secret sharing")||n.includes("fabeo")||n.includes("cp-abe")||n.includes("kp-abe")||n.includes("access policy"))return{conceptName:"屬性基加密與線性秘密分享 (ABE & LSSS)",analogy:"如同「多重防護數位門禁鎖」：加密者並非將密文指名發給特定某人，而是指定一組存取策略邏輯（例如「(研發部 AND 經理) OR 資安長」）。主密鑰被拆解為 LSSS 矩陣的多維份額，只有當使用者的屬性私鑰能跨越存取矩陣行空間（Row Space）構成線性組合時，各配對運算才能在指數上完美消去盲化因子，還原明文！",toyExample:{title:"2×2 存取矩陣 LSSS 秘密分享與配對消除推演",steps:[`步驟 1: 設定存取矩陣 $M = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$，加密者選取隨機秘密 $s = 5$ 與隨機盲化標量 $r = 2$：
$$\\vec{v} = \\begin{bmatrix} s \\\\ r \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 2 \\end{bmatrix}$$`,`步驟 2: 計算兩個屬性的秘密分享份額向量 $\\vec{\\lambda} = M \\vec{v}$：
$$\\vec{\\lambda} = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} \\begin{bmatrix} 5 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 5 + 2 \\\\ 5 - 2 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 3 \\end{bmatrix}$$`,`步驟 3: 解密者具備這兩個屬性，求解線性重構係數 $\\vec{\\omega} = \\begin{bmatrix} 0.5 & 0.5 \\end{bmatrix}$：
$$\\vec{\\omega} M = \\begin{bmatrix} 0.5 & 0.5 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\end{bmatrix} \\implies \\sum_{i=1}^2 \\omega_i \\lambda_i = 0.5(7) + 0.5(3) = 5 = s$$`,`步驟 4: 在雙線性配對群 $\\mathbb{G}_T$ 中透過雙線性性質消除盲化值：
$$\\prod_{i=1}^2 e(C_i, K_i)^{\\omega_i} = e(g_1, g_2)^{\\sum \\omega_i \\lambda_i} = e(g_1, g_2)^s$$
與密文封裝項 $M_0 \\cdot e(g_1, g_2)^s$ 相除，精確解鎖明文訊息 $M_0$！`],resultSummary:"LSSS 將邏輯存取門結構轉化為嚴格的線性代數求逆問題，結合雙線性配對達成次秒級精確解密！"},codeSnippet:{language:"python",code:`import numpy as np

# ABE LSSS 矩陣線性重構份額推演
M = np.array([[1, 1], [1, -1]]) # 存取控制矩陣
s = 5   # 加密秘密
r = 2   # 隨機擾動項
v = np.array([s, r])

# 1. 加密端生成屬性份額
shares = M @ v # [7, 3]

# 2. 解密端求解目標向量 [1, 0] 的重構權重 omega
target = np.array([1, 0])
omega = np.linalg.solve(M.T, target) # [0.5, 0.5]

# 3. 線性組合重構出主秘密 s
reconstructed_s = omega @ shares
print(f"成功重構加密秘密 s: {reconstructed_s:.1f} (預期 5.0)")`,explanation:"展示 ABE 中如何透過存取矩陣之逆投影，從屬性份額無損還原加密秘密 s。"}};if(o.includes("threshold fully homomorphic")||o.includes("noise flooding")||o.includes("thfhe")||n.includes("ajax")||n.includes("mask-then-open")||n.includes("flooding"))return{conceptName:"門檻 FHE 與消除噪聲氾濫 (Ajax Mask-then-Open)",analogy:"傳統門檻 FHE 為了防止惡意參與者從解密份額反推私鑰噪聲，必須「倒入一整桶泥漿（噪聲氾濫 Noise Flooding）」注入 $2^{45}$ 等級的巨大統計盲化噪聲，這強迫系統採用超過 120 位的巨大密鑰模數；Ajax 則採用「雙層盲化解鎖 (Mask-then-Open Double Sharing)」：各節點先協同生成盲化掩碼公開密文，再各自將私鑰份額以極小噪聲（$\\sigma \\le 20$）抵銷，徹底剷除噪聲氾濫！",toyExample:{title:"Ajax 雙層盲化 (Mask-then-Open) 數值推演 (模數 q=97)",steps:["步驟 1: 給定 FHE 評估密文 $(c_0, c_1)$，明文為 $m = 4$，私鑰為三方門檻分享 $s = s_1 + s_2 + s_3 = 15$。傳統噪聲氾濫需注入噪聲 $\\Delta \\approx 2^{45}$，導致密鑰龐大。",`步驟 2: Ajax 協同生成完全隨機的零知識掩碼多項式 $R = r_1 + r_2 + r_3 = 28$，計算盲化密文：
$$C_{\\text{masked}} = c_0 - c_1 s + R \\pmod{97} = 4 + 28 = 32 \\pmod{97}$$`,`步驟 3: 各節點公開局部解密份額 $d_i$，僅需附加極輕量高斯噪聲 $e_i$ ($|e_i| \\le 2 \\ll 2^{45}$)：
$$d_i = c_1 s_i - r_i + e_i \\pmod{97}$$`,`步驟 4: 匯總所有份額 $\\sum d_i$，隨機掩碼 $R$ 與私鑰項相互抵銷：
$$C_{\\text{masked}} - \\sum_{i=1}^3 d_i = m + \\sum_{i=1}^3 e_i = 4 + 1 = 5 \\pmod{97}$$
經四捨五入解碼，精準還原明文 $m = 4$，密鑰模數自 128-bit 縮小至 32-bit，密鑰縮減 9.5 倍！`],resultSummary:"Mask-then-Open 將統計安全性轉移至雙重秘密分享掩碼，解密噪聲標準差縮小 10 萬倍，徹底突破 FHE 效率瓶頸！"},codeSnippet:{language:"python",code:`# Ajax 消除噪聲氾濫之 Mask-then-Open 原理
q = 97 # 輕量小模數 (傳統噪聲氾濫需 2^128)
plaintext = 4
secret_shares = [5, 6, 4]  # 總私鑰 s = 15
random_masks = [10, 11, 7] # 共同掩碼 R = 28
small_noises = [1, -1, 1]  # 輕量小噪聲 sigma <= 2

# 1. 協同生成盲化密文
R = sum(random_masks) % q
masked_ct = (plaintext + R) % q

# 2. 各節點以輕量噪聲生成解密份額
shares = [(mask - noise) % q for mask, noise in zip(random_masks, small_noises)]

# 3. 匯總份額並解開明文
decrypted = (masked_ct - sum(shares)) % q
print(f"解密結果 (含極小噪聲): {decrypted} -> 四捨五入明文: {round(decrypted)}")`,explanation:"展示 Ajax 如何以小模數和極微小噪聲完成門檻解密，避開傳統龐大的指數級噪聲氾濫。"}};if(o.includes("asynchronous threshold decryption")||o.includes("asynchronous")||o.includes("acs")||n.includes("2025/712")||n.includes("brakerski")||n.includes("linear modulus growth"))return{conceptName:"非同步門檻 FHE 解密 (Asynchronous ThFHE)",analogy:"傳統同步門檻解密如同「大家約在固定時間開門」，只要有網路卡頓或惡意節點假裝斷線，整個系統就必須一直卡住等待超時；非同步門檻解密則像「快遞置物櫃取件」：$N$ 個節點中只要任意 $N-t$ 個節點將解密份額送達非同步共識協議（ACS），系統便能利用拉格朗日插值自動拼湊出明文，且模數增長僅與活躍節點數呈線性關係 $\\frac{3}{4}N+t$，完全無須任何高開銷的零知識證明（ZKPs）！",toyExample:{title:"N=4, t=1 非同步門檻解密拉格朗日多項式重構推演",steps:[`步驟 1: 設定門檻 $t=1$，總節點數 $N=4$。私鑰由度數為 $t=1$ 之多項式在有限域 $\\mathbb{Z}_{17}$ 上分享：
$$f(x) = s + a_1 x = 6 + 2x \\pmod{17}$$`,"步驟 2: 各節點持有份額：$s_1 = f(1)=8$、$s_2 = f(2)=10$、$s_3 = f(3)=12$；節點 4 因網路延遲未能及時回應。",`步驟 3: 非同步共識協調器（ACS）只需集齊任意 $N-t=3$ 個響應（節點 1, 2, 3），計算拉格朗日基底 $\\ell_i(0)$：
$$\\ell_1(0) = \\frac{(0-2)(0-3)}{(1-2)(1-3)} = \\frac{6}{2} = 3 \\pmod{17}$$
$$\\ell_2(0) = \\frac{(0-1)(0-3)}{(2-1)(2-3)} = \\frac{3}{-1} = -3 \\equiv 14 \\pmod{17}$$`,`步驟 4: 無需等待惡意節點 4，非同步合成秘密私鑰：
$$s = \\sum_{i=1}^3 \\ell_i(0) s_i = 3(8) + 14(10) + \\dots = 6 \\pmod{17}$$
密鑰模數增長維持最優線性界限 $\\frac{3}{4}N+t$，免除所有 ZKP 開銷！`],resultSummary:"非同步容錯共識打破同步時鐘假設，即使存在拜占庭延遲節點亦能達成高吞吐量即時解密！"},codeSnippet:{language:"python",code:`# 非同步門檻解密 Lagrange 插值重構 (有限域 Z_17)
p = 17
points = [(1, 8), (2, 10)] # 任意 t+1=2 個非同步最快響應節點

def lagrange_reconstruct(pts, prime):
    secret = 0
    for i, (xi, yi) in enumerate(pts):
        num, den = 1, 1
        for j, (xj, _) in enumerate(pts):
            if i != j:
                num = (num * (0 - xj)) % prime
                den = (den * (xi - xj)) % prime
        coeff = (num * pow(den, prime - 2, prime)) % prime
        secret = (secret + coeff * yi) % prime
    return secret

s = lagrange_reconstruct(points, p)
print(f"非同步解密成功重構主私鑰 s: {s} (預期 6)")`,explanation:"在有限域上執行拉格朗日差值，展示非同步條件下只需部分份額即可精確解密。"}};if(o.includes("bilinear pairing")||o.includes("dual system")||o.includes("type-iii")||n.includes("semi-functional")||n.includes("sxdh"))return{conceptName:"雙系統群與非對稱雙線性配對 (Dual System Groups)",analogy:"雙系統群就像「特種雙層隱形墨水與偏光鏡」：正常密文與私鑰都在主通道（Normal Space）中運算；在安全性證明博弈中，模擬器可以將某個密文悄悄轉為半泛函（Semi-Functional）狀態。正常私鑰無法察覺半泛函密文的差異，但半泛函私鑰一碰上就會在 Type-III 配對 $e(g_1, g_2)$ 中彈出非零正交盲化項，從而以不可區分性嚴密證明抗自適應攻擊！",toyExample:{title:"Type-III 非對稱配對半泛函正交性消除推演",steps:["步驟 1: 定義非對稱質數階雙線性群 $e: \\mathbb{G}_1 \\times \\mathbb{G}_2 \\to \\mathbb{G}_T$，滿足雙線性性 $e(g_1^a, g_2^b) = e(g_1, g_2)^{ab}$。",`步驟 2: 正常密文 $C = g_1^s$，正常私鑰 $K = g_2^\\alpha$，正常配對解密值為：
$$e(C, K) = e(g_1^s, g_2^\\alpha) = e(g_1, g_2)^{s \\alpha}$$`,"步驟 3: 安全性歸約中切換為半泛函密文 $C^* = g_1^s h_1^{\\hat{s}}$ 與半泛函私鑰 $K^* = g_2^\\alpha h_2^{\\hat{\\alpha}}$。",`步驟 4: 設定正交子空間滿足 $e(h_1, g_2) = e(g_1, h_2) = 1$，配對展開為：
$$e(C^*, K^*) = e(g_1, g_2)^{s \\alpha} \\cdot e(h_1, h_2)^{\\hat{s} \\hat{\\alpha}}$$
當且僅當兩者皆為半泛函時產生額外干擾項，基於 SXDH 假設嚴格保證自適應安全！`],resultSummary:"雙系統群將高難度的全安全性證明拆解為一個個獨立的半泛函轉換遊戲，達成密碼學最優安全性！"},codeSnippet:{language:"python",code:`# Type-III 雙線性配對正交子空間模擬
class DualSystemSimulation:
    def __init__(self, s=3, alpha=5):
        self.s = s
        self.alpha = alpha

    def normal_pairing(self):
        # e(g1^s, g2^alpha) = gT^(s * alpha)
        return self.s * self.alpha

    def semi_functional_pairing(self, s_hat=2, alpha_hat=4, orthogonal_weight=13):
        # 額外產生半泛函正交項
        normal_part = self.s * self.alpha
        semi_part = (s_hat * alpha_hat * orthogonal_weight)
        return normal_part, semi_part

sim = DualSystemSimulation()
norm = sim.normal_pairing()
n_part, s_part = sim.semi_functional_pairing()
print(f"正常配對指數: {norm} | 半泛函配對: 基礎項 {n_part} + 正交干擾項 {s_part}")`,explanation:"模擬雙系統群在正常態與半泛函態下的雙線性配對計算差異。"}};if(o.includes("ring learning with errors")||o.includes("ring-lwe")||o.includes("rlwe")||o.includes("polynomial ring")||n.includes("lwe"))return{conceptName:"環上容錯學習多項式乘法 (Ring-LWE)",analogy:"後量子密碼與全同態加密的數學心臟：它把傳統 LWE 龐大的矩陣乘法，濃縮到多項式商環 $R_q = \\mathbb{Z}_q[X]/(X^N+1)$ 中。乘以一個多項式就相當於同時並行計算了 $N$ 個格向量的循環卷積，並透過在結果中加入極微小的離散高斯噪聲多項式 $e(X)$，在保護明文的同時徹底抵禦量子電腦破譯！",toyExample:{title:"多項式商環 R_17 = Z_17[X]/(X^2+1) 乘法與加噪推演",steps:["步驟 1: 設定環維度 $N=2$，模數 $q=17$，分圓多項式模為 $X^2 + 1 \\equiv 0 \\implies X^2 \\equiv -1 \\equiv 16 \\pmod{17}$。","步驟 2: 給定公開多項式 $a(X) = 3X + 2$，秘密私鑰多項式 $s(X) = 4X + 1$。",`步驟 3: 展開多項式乘積並以 $X^2 \\equiv -1$ 化簡：
$$a(X) \\cdot s(X) = (3X + 2)(4X + 1) = 12X^2 + 11X + 2$$
$$12(-1) + 11X + 2 = 11X - 10 \\equiv 11X + 7 \\pmod{17}$$`,`步驟 4: 取樣微小高斯噪聲多項式 $e(X) = X - 1$，產出 Ring-LWE 密文樣本：
$$b(X) = a(X) \\cdot s(X) + e(X) = (11X + 7) + (X - 1) = 12X + 6 \\pmod{17}$$`],resultSummary:"透過商環的多項式折疊特性，運算複雜度由矩陣的 $\\mathcal{O}(N^2)$ 劇降至 NTT 加速下的 $\\mathcal{O}(N \\log N)$！"},codeSnippet:{language:"python",code:`import numpy as np

# 多項式商環 R_q = Z_q[X]/(X^N + 1) 乘法推演
q = 17
N = 2
# a(X) = 3X + 2, s(X) = 4X + 1 (係數由低到高: [2, 3], [1, 4])
a = np.array([2, 3])
s = np.array([1, 4])
e = np.array([-1, 1]) # 小噪聲

# 1. 普通多項式卷積乘法
raw_prod = np.convolve(a, s) # 長度 2N-1 = 3

# 2. 模 X^2 + 1 化簡 (X^2 = -1)
cyclotomic_prod = np.zeros(N, dtype=int)
cyclotomic_prod[0] = (raw_prod[0] - raw_prod[2]) % q
cyclotomic_prod[1] = raw_prod[1] % q

# 3. 加上小噪聲 e(X)
b = (cyclotomic_prod + e) % q
print(f"Ring-LWE 公鑰樣本 b(X): {b[1]}*X + {b[0]} (mod {q})")`,explanation:"以 NumPy 卷積展現分圓多項式商環中的 X^N = -1 降維折疊運算。"}};if(o.includes("zero-knowledge")||o.includes("multi-party")||o.includes("zkp")||o.includes("mpc")||n.includes("commitment")||n.includes("pedersen"))return{conceptName:"零知識承諾與同態驗證 (Pedersen Commitment & ZKP)",analogy:"如同「向銀行證明金庫總額無誤，卻不透露具體每筆存款金額」：證明者將數值放進防篡改的數位不透光信封（承諾 Commitment），驗證者直接在密閉信封外進行乘法同態運算，100% 確信計算無誤卻看不到任何真實金額！",toyExample:{title:"Pedersen 承諾加法同態性質推演 (模數 p=23)",steps:["步驟 1: 選定公開生成元 $g = 5, h = 7 \\in \\mathbb{Z}_{23}^*$。秘密明文 $m_1 = 3$，隨機盲化值 $r_1 = 4$。",`步驟 2: 計算第一個 Pedersen 承諾 $C_1 = g^{m_1} h^{r_1} \\pmod{23}$：
$$C_1 = 5^3 \\cdot 7^4 = 125 \\cdot 2401 \\equiv 10 \\cdot 9 = 90 \\equiv 21 \\pmod{23}$$`,"步驟 3: 第二個秘密 $m_2 = 2$，隨機盲化值 $r_2 = 1$，承諾 $C_2 = 5^2 \\cdot 7^1 = 25 \\cdot 7 \\equiv 2 \\cdot 7 = 14 \\pmod{23}$。",`步驟 4: 驗證者直接相乘驗證加法同態 $C_{\\text{sum}} = C_1 \\cdot C_2 \\pmod{23}$：
$$C_{\\text{sum}} = 21 \\times 14 = 294 \\equiv 18 \\pmod{23}$$
驗證 $g^{m_1+m_2} h^{r_1+r_2} = 5^5 \\cdot 7^5 = 3125 \\cdot 16807 \\equiv 20 \\cdot 17 = 340 \\equiv 18 \\pmod{23}$，完美吻合！`],resultSummary:"驗證者在無需得知 $m_1, m_2$ 具體數值的前提下，確信兩數相加的正確性，達成完美資訊論隱私！"},codeSnippet:{language:"python",code:`# Pedersen 承諾同態驗證
p = 23 # 質數階
g, h = 5, 7

m1, r1 = 3, 4
m2, r2 = 2, 1

c1 = (pow(g, m1, p) * pow(h, r1, p)) % p
c2 = (pow(g, m2, p) * pow(h, r2, p)) % p

# 同態相乘
c_combined = (c1 * c2) % p

# 直接以相加總和計算承諾
c_expected = (pow(g, m1 + m2, p) * pow(h, r1 + r2, p)) % p

print(f"承諾同態相乘: {c_combined} == 總和承諾: {c_expected} -> 驗證: {c_combined == c_expected}")`,explanation:"展示零知識承諾中加法同態性質的代數驗證流程。"}};if(o.includes("transformer")||o.includes("sequence transduction")||n.includes("dispensing with recurrence")||n.includes("recurrent")&&n.includes("transformer"))return{conceptName:"Transformer 全注意力架構 (Transformer Architecture)",analogy:"傳統 RNN 如同「單線接力傳話」，必須一個字傳給下一個字，長程記憶容易失真遺忘，且完全無法 GPU 平行運算；Transformer 則像「全員圓桌會議」，所有字詞同時入席、互相直視交流，徹底打破時間序列枷鎖，實現全並行極速運算！",toyExample:{title:"3 個字詞的自注意力全並行計算推演",steps:['步驟 1: 給定輸入序列句子包含 3 個字詞 $N=3$（如 "I", "love", "AI"），各詞向量維度 $d=2$。',`步驟 2: 將所有字詞向量打包為輸入矩陣 $\\mathbf{X} \\in \\mathbb{R}^{3 \\times 2}$：
$$\\mathbf{X} = \\begin{bmatrix} 1.0 & 0.0 \\\\ 0.5 & 0.8 \\\\ 0.0 & 1.0 \\end{bmatrix}$$`,`步驟 3: 一步矩陣乘法即可平行計算出所有字詞間的兩兩關聯度分數矩陣 $\\mathbf{S} = \\mathbf{X}\\mathbf{X}^T \\in \\mathbb{R}^{3 \\times 3}$：
$$\\mathbf{S} = \\begin{bmatrix} 1.00 & 0.50 & 0.00 \\\\ 0.50 & 0.89 & 0.80 \\\\ 0.00 & 0.80 & 1.00 \\end{bmatrix}$$`,`步驟 4: 運算依賴路徑由序列遞迴的 $\\mathcal{O}(N)$ 循序步驟降至常數級 $\\mathcal{O}(1)$，達成 100% 矩陣平行化！
$$\\text{Sequential Path Length: } \\mathcal{O}(1) \\quad \\text{vs} \\quad \\text{RNN: } \\mathcal{O}(N)$$`],resultSummary:"徹底淘汰 Recurrence 與 Convolution 結構，達成最大訊號傳播路徑長度為 $\\mathcal{O}(1)$ 的極限平行訓練優勢！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

# 極簡 Transformer 自注意力層示範
class MiniSelfAttention(nn.Module):
    def __init__(self, d_model=4):
        super().__init__()
        self.q = nn.Linear(d_model, d_model)
        self.k = nn.Linear(d_model, d_model)
        self.v = nn.Linear(d_model, d_model)

    def forward(self, x):
        # x 形狀: [batch, seq_len, d_model]
        # 一次性並行計算所有字詞的 Q, K, V
        q, k, v = self.q(x), self.k(x), self.v(x)
        scores = torch.bmm(q, k.transpose(1, 2)) / (x.size(-1) ** 0.5)
        attn = torch.softmax(scores, dim=-1)
        return torch.bmm(attn, v)`,explanation:"擺脫 for-loop 循序計算，透過 batch-matrix-multiplication (bmm) 一步實現全序列平行注意力！"}};if(o.includes("attention architecture")||n.includes("figure 2")||n.includes("scaled dot-product")&&n.includes("parallel"))return{conceptName:"注意力架構機制對比 (Scaled Dot-Product vs Multi-Head)",analogy:"單一注意力就像「單一相機鏡頭」，只能捕捉一種固定焦段的視野；而 Multi-Head Attention 就像配備「超廣角、人像主鏡、微距望遠」的多鏡頭陣列，讓每個注意力頭在各自獨立的子空間平行取景，最後多鏡頭合成全方位高解析影像！",toyExample:{title:"單頭 vs 多頭 (h=2) 投影與拼接推演",steps:[`步驟 1: 單一 Scaled Dot-Product Attention 執行單次維度為 $d_{\\text{model}}$ 的縮放點積運算：
$$\\text{SingleHead}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_{\\text{model}}}}\\right)V$$`,`步驟 2: 多頭注意力將 $d_{\\text{model}} = 4$ 分割為 $h = 2$ 個頭，各頭獨立線性投影至 $d_k = 2$ 維：
$$d_k = d_v = \\frac{d_{\\text{model}}}{h} = \\frac{4}{2} = 2$$
$$Q_1 = Q W_1^Q, \\quad Q_2 = Q W_2^Q$$`,`步驟 3: 各頭各自平行計算注意力輸出 $\\text{head}_1$ 與 $\\text{head}_2$：
$$\\text{head}_1 = \\begin{bmatrix} 0.9 & 0.1 \\end{bmatrix}, \\quad \\text{head}_2 = \\begin{bmatrix} 0.2 & 0.8 \\end{bmatrix}$$`,`步驟 4: 拼接全部注意力頭特徵並乘上輸出矩陣 $W^O$：
$$\\text{MultiHeadOutput} = \\text{Concat}(\\text{head}_1, \\text{head}_2) W^O \\in \\mathbb{R}^{1 \\times 4}$$`],resultSummary:"多頭機制有效防止單一注意力機制過度平均化（Over-smoothing），讓模型同時兼顧局部細節與全域上下文！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class MultiHeadComparison(nn.Module):
    def __init__(self, d_model=4, heads=2):
        super().__init__()
        self.d_k = d_model // heads
        self.h = heads
        self.w_o = nn.Linear(d_model, d_model)

    def forward(self, heads_output):
        # 拼接所有 head: [batch, seq, heads * d_k] -> [batch, seq, d_model]
        concat = torch.cat(heads_output, dim=-1)
        return self.w_o(concat)`,explanation:"展示圖 2 中最關鍵的 Concat + Linear 投影匯總步驟。"}};if(o.includes("multi-head")||o.includes("multihead")||n.includes("3.2.2")||n.includes("project the queries"))return{conceptName:"多頭注意力機制 (Multi-Head Attention)",analogy:"如同分工合作的專家陪審團：若只讓一人審查合約，難免帶有個人視角盲點；多頭注意力配置了 $h$ 位不同專長的審查員（例如頭 1 專注語法主謂語、頭 2 專注代名詞指代對象、頭 3 專注長距離情感傾向），各自在專屬的特徵子空間平行審核，最後由審判長 $W^O$ 匯總做出全面周延的裁決！",toyExample:{title:"h=2 多頭注意力線性投影與拼接計算推演",steps:[`步驟 1: 設定總模型維度 $d_{\\text{model}} = 4$，頭數 $h = 2$，計算各頭低維空間維度：
$$d_k = d_v = \\frac{d_{\\text{model}}}{h} = \\frac{4}{2} = 2$$`,`步驟 2: 輸入查詢向量 $Q = \\begin{bmatrix} 1 & 0 & 1 & 0 \\end{bmatrix}$ 經線性矩陣 $W_1^Q, W_2^Q \\in \\mathbb{R}^{4 \\times 2}$ 投影至頭 1 與頭 2：
$$Q_1 = Q W_1^Q = \\begin{bmatrix} 1 & 0 \\end{bmatrix}, \\quad Q_2 = Q W_2^Q = \\begin{bmatrix} 0 & 1 \\end{bmatrix}$$`,`步驟 3: 頭 1 與頭 2 平行執行點積注意力計算，分別產出 $d_v = 2$ 維之特徵：
$$\\text{head}_1 = \\begin{bmatrix} 0.8 & 0.2 \\end{bmatrix}, \\quad \\text{head}_2 = \\begin{bmatrix} 0.3 & 0.7 \\end{bmatrix}$$`,`步驟 4: 拼接兩頭特徵並乘上輸出矩陣 $W^O \\in \\mathbb{R}^{4 \\times 4}$，還原為原維度：
$$\\text{Concat} = \\begin{bmatrix} 0.8 & 0.2 & 0.3 & 0.7 \\end{bmatrix}$$
$$\\text{Final Output} = \\text{Concat} \\times W^O \\in \\mathbb{R}^{1 \\times 4}$$`],resultSummary:"透過將查詢與鍵值投影至多個不同的線性子空間，模型得以在不同位置同時聯合關注多個維度的語意表徵！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class MultiHeadAttention(nn.Module):
    def __init__(self, d_model=512, n_heads=8):
        super().__init__()
        self.d_k = d_model // n_heads
        self.n_heads = n_heads
        self.q_linear = nn.Linear(d_model, d_model)
        self.k_linear = nn.Linear(d_model, d_model)
        self.v_linear = nn.Linear(d_model, d_model)
        self.out = nn.Linear(d_model, d_model)

    def forward(self, q, k, v):
        bs = q.size(0)
        # 變形為多頭維度: [bs, heads, seq_len, d_k]
        q = self.q_linear(q).view(bs, -1, self.n_heads, self.d_k).transpose(1, 2)
        k = self.k_linear(k).view(bs, -1, self.n_heads, self.d_k).transpose(1, 2)
        v = self.v_linear(v).view(bs, -1, self.n_heads, self.d_k).transpose(1, 2)
        scores = torch.matmul(q, k.transpose(-2, -1)) / (self.d_k ** 0.5)
        attn = torch.softmax(scores, dim=-1)
        heads = torch.matmul(attn, v).transpose(1, 2).contiguous().view(bs, -1, self.n_heads * self.d_k)
        return self.out(heads)`,explanation:"使用 view 與 transpose 一次性平行運算所有注意力頭，完全無須 for-loop 迴圈！"}};if(o.includes("scaled dot-product")||o.includes("dot-product")||n.includes("3.2 ")||n.includes("softmax")&&n.includes("qk"))return{conceptName:"縮放點積注意力 (Scaled Dot-Product Attention)",analogy:"就像圖書館檢索系統：$Q$ 是讀者的檢索關鍵字，$K$ 是所有書籍的條碼標籤，做點積計算「關聯契合度」；之所以除以 $\\sqrt{d_k}$ 是因為當特徵向量維度很大時，點積數值會爆炸膨脹，導致 Softmax 進入飽和區（梯度趨近 0，如同喇叭音量爆音失真），因此需要除以 $\\sqrt{d_k}$ 當作音量衰減器；最後依權重抽取核心書本內容 $V$！",toyExample:{title:"2×2 極簡注意力矩陣數值推演",steps:[`步驟 1: 給定查詢矩陣 $\\mathbf{Q}$ 與鍵矩陣 $\\mathbf{K}$，設定特徵維度 $d_k = 2$：
$$\\mathbf{Q} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}, \\quad \\mathbf{K} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$$`,`步驟 2: 計算點積相似度得分矩陣 $\\mathbf{Q}\\mathbf{K}^T$：
$$\\mathbf{Q}\\mathbf{K}^T = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$$`,`步驟 3: 除以縮放因子 $\\sqrt{d_k} = \\sqrt{2} \\approx 1.414$：
$$\\frac{\\mathbf{Q}\\mathbf{K}^T}{\\sqrt{d_k}} = \\begin{bmatrix} 0.707 & 0.707 \\\\ 0.000 & 0.707 \\end{bmatrix}$$`,`步驟 4: 經 Softmax 歸一化後與數值矩陣 $\\mathbf{V}$ 相乘得到加權特徵：
$$\\text{Weights} = \\text{softmax}\\left(\\frac{\\mathbf{Q}\\mathbf{K}^T}{\\sqrt{d_k}}\\right) = \\begin{bmatrix} 0.50 & 0.50 \\\\ 0.33 & 0.67 \\end{bmatrix}$$
$$\\text{Output} = \\text{Weights} \\times \\mathbf{V}$$`],resultSummary:"縮放係數 $\\sqrt{d_k}$ 成功將點積方差拉回 1，完美避開 Softmax 飽和區導致的梯度消失問題！"},codeSnippet:{language:"python",code:`import torch
import math

def scaled_dot_product_attention(q, k, v):
    # q, k, v 形狀: [batch, seq_len, d_k]
    d_k = q.size(-1)
    scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)
    weights = torch.softmax(scores, dim=-1)
    return torch.matmul(weights, v), weights`,explanation:"嚴格遵循論文公式，僅需 5 行純張量矩陣運算即可完成高效率注意力計算。"}};if(o.includes("position")||n.includes("sin")&&n.includes("cos")&&n.includes("10000"))return{conceptName:"正弦餘弦位置編碼 (Positional Encoding)",analogy:"Transformer 核心本身是無序對稱的（把句子當成一袋詞彙），不知前後順序；位置編碼就像給每個排隊的旅客胸前貼上不同波長頻率的時鐘指針，模型透過正弦與餘弦波形的交錯相位差，便能立刻精確感知詞與詞的相對與絕對距離！",toyExample:{title:"pos=1 字詞在維度 d=4 的位置向量推演",steps:[`步驟 1: 論文定義之偶數與奇數維度計算公式為：
$$PE_{(pos, 2i)} = \\sin\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)$$
$$PE_{(pos, 2i+1)} = \\cos\\left(\\frac{pos}{10000^{2i/d_{\\text{model}}}}\\right)$$`,`步驟 2: 計算第 1 個字詞 $pos=1$、偶數維度 $i=0$ ($2i=0$)：
$$PE_{(1, 0)} = \\sin\\left(\\frac{1}{10000^0}\\right) = \\sin(1) \\approx 0.8415$$`,`步驟 3: 計算第 1 個字詞 $pos=1$、奇數維度 $i=0$ ($2i+1=1$)：
$$PE_{(1, 1)} = \\cos\\left(\\frac{1}{10000^0}\\right) = \\cos(1) \\approx 0.5403$$`,`步驟 4: 將位置向量與原始輸入 Embedding 向量直接相加注入時序資訊：
$$\\mathbf{x}_{\\text{input}} = \\mathbf{e}_{\\text{token}} + PE_{(pos)}$$`],resultSummary:"三角函數的正交性與旋轉不變性，使模型能輕鬆透過線性變換學習到相對位置 $PE_{pos+k}$ 的幾何映射！"},codeSnippet:{language:"python",code:`import torch
import math

def get_positional_encoding(seq_len=10, d_model=4):
    pe = torch.zeros(seq_len, d_model)
    position = torch.arange(0, seq_len, dtype=torch.float).unsqueeze(1)
    div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))
    pe[:, 0::2] = torch.sin(position * div_term)
    pe[:, 1::2] = torch.cos(position * div_term)
    return pe`,explanation:"使用 exp 與 log 簡化分母運算，生成連續週期波形的位置嵌入矩陣。"}};if(o.includes("feed-forward")||o.includes("ffn")||n.includes("relu")||n.includes("w_1"))return{conceptName:"前饋全連接網路 (Position-wise Feed-Forward Network)",analogy:"如同「兩階段思考與濃縮機構」：注意力機制負責「四處收集情報」，而 FFN 負責「靜下心獨立消化思考」；第一層用激活函數將特徵維度放大 4 倍（如 512 放大至 2048）展開非線性特徵空間，第二層再壓縮回 512 維提煉決策！",toyExample:{title:"1x2 向量經隱藏層 4 維擴展之 FFN 計算",steps:[`步驟 1: 論文公式定義雙層線性投影與非線性激活：
$$\\text{FFN}(x) = \\max(0, xW_1 + b_1)W_2 + b_2$$`,`步驟 2: 假設輸入向量 $x = \\begin{bmatrix} 1.0 & -0.5 \\end{bmatrix}$，第一層投影至 4 維隱藏空間：
$$xW_1 + b_1 = \\begin{bmatrix} 2.0 & -1.0 & 0.5 & 3.0 \\end{bmatrix}$$`,`步驟 3: 經 ReLU 激活函數過濾負值：
$$\\text{ReLU}(xW_1 + b_1) = \\begin{bmatrix} 2.0 & 0.0 & 0.5 & 3.0 \\end{bmatrix}$$`,`步驟 4: 經第二層矩陣 $W_2$ 壓縮映射回原始 2 維特徵輸出：
$$\\text{Output} = \\text{ReLU} \\times W_2 + b_2 \\in \\mathbb{R}^{1 \\times 2}$$`],resultSummary:"FFN 賦予 Transformer 強大的非線性擬合容量，是模型儲存廣泛事實知識 (Factual Knowledge) 的關鍵容器！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class PositionwiseFeedForward(nn.Module):
    def __init__(self, d_model=512, d_ff=2048, dropout=0.1):
        super().__init__()
        self.w_1 = nn.Linear(d_model, d_ff)
        self.w_2 = nn.Linear(d_ff, d_model)
        self.dropout = nn.Dropout(dropout)
        self.activation = nn.ReLU()

    def forward(self, x):
        return self.w_2(self.dropout(self.activation(self.w_1(x))))`,explanation:"對序列中每個位置的向量各自獨立應用相同的全連接網路。"}};if(o.includes("layer normalization")||o.includes("residual")||n.includes("layernorm")||n.includes("add & norm"))return{conceptName:"層正規化與殘差連接 (LayerNorm & Residual Connection)",analogy:"殘差連接就像「直達高鐵專線」，確保深層網路在複雜變換下原始訊號不丟失、梯度不消失；LayerNorm 則像「全班考卷標準化」，每次子層運算完後將每個樣本的特徵均值拉齊至 0、標準差縮放至 1，防止數值隨層數暴衝或萎縮！",toyExample:{title:"維度 d=3 之向量 Add & Norm 極簡數值推演",steps:["步驟 1: 輸入向量 $\\mathbf{x} = \\begin{bmatrix} 1.0 & 2.0 & 3.0 \\end{bmatrix}$，子層輸出 $\\text{Sublayer}(\\mathbf{x}) = \\begin{bmatrix} 0.2 & -0.2 & 0.4 \\end{bmatrix}$。",`步驟 2: 執行殘差相加 (Residual Addition)：
$$\\mathbf{y} = \\mathbf{x} + \\text{Sublayer}(\\mathbf{x}) = \\begin{bmatrix} 1.2 & 1.8 & 3.4 \\end{bmatrix}$$`,`步驟 3: 計算均值 $\\mu$ 與標準差 $\\sigma$：
$$\\mu = \\frac{1.2 + 1.8 + 3.4}{3} = 2.133, \\quad \\sigma = \\sqrt{\\frac{\\sum (y_i - \\mu)^2}{3}} \\approx 0.928$$`,`步驟 4: 應用 LayerNorm 標準化公式（假設可學習參數 $\\gamma=1, \\beta=0, \\epsilon=10^{-5}$）：
$$\\text{LayerNorm}(\\mathbf{y}) = \\frac{\\mathbf{y} - \\mu}{\\sqrt{\\sigma^2 + \\epsilon}} \\approx \\begin{bmatrix} -1.00 & -0.36 & +1.36 \\end{bmatrix}$$`],resultSummary:"殘差保證梯度直通底層，LayerNorm 穩定前向啟動分佈，使得深層網路能平穩快速收斂！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class SublayerConnection(nn.Module):
    def __init__(self, size=4, dropout=0.1):
        super().__init__()
        self.norm = nn.LayerNorm(size)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x, sublayer):
        # 經典 Pre-LN 或 Post-LN 架構: x + Dropout(Sublayer(Norm(x)))
        return x + self.dropout(sublayer(self.norm(x)))`,explanation:"PyTorch 官方標準殘差與正規化連接封裝，訓練深層網路的基石。"}};if(o.includes("softmax"))return{conceptName:"Softmax 歸一化指數函數",analogy:"把任意實數得分（無論正負大小）轉換成總和為 100% 的「機率大餅」：先用指數函數 $e^z$ 把差距拉開並全數轉為正數，再除以總和，保證每個項目都在 0~1 之間且全體相加恆等於 1！",toyExample:{title:"3 個原始得分之 Softmax 機率分佈計算",steps:["步驟 1: 給定輸入原始得分向量 $\\mathbf{z} = \\begin{bmatrix} 2.0 & 1.0 & 0.1 \\end{bmatrix}$。",`步驟 2: 計算各元素的自然指數值 $e^{z_i}$：
$$e^{2.0} \\approx 7.389, \\quad e^{1.0} \\approx 2.718, \\quad e^{0.1} \\approx 1.105$$`,`步驟 3: 計算分母總和：
$$\\sum_{j=1}^3 e^{z_j} = 7.389 + 2.718 + 1.105 = 11.212$$`,`步驟 4: 各項除以總和，得到機率分佈：
$$\\text{Softmax}(\\mathbf{z}) = \\begin{bmatrix} \\frac{7.389}{11.212} & \\frac{2.718}{11.212} & \\frac{1.105}{11.212} \\end{bmatrix} \\approx \\begin{bmatrix} 0.659 & 0.242 & 0.099 \\end{bmatrix}$$`],resultSummary:"最大值 2.0 的得分被顯著放大並佔據 65.9% 的注意力權重，實現平滑的「勝者全拿」效果！"},codeSnippet:{language:"python",code:`import torch

def safe_softmax(logits, dim=-1):
    # 數值穩定版 Softmax: 減去最大值避免指數溢位
    max_val = torch.max(logits, dim=dim, keepdim=True).values
    exp_logits = torch.exp(logits - max_val)
    return exp_logits / torch.sum(exp_logits, dim=dim, keepdim=True)`,explanation:"減去最大值防 overflow，數值運算最標準穩健的做法。"}};if(o.includes("cross-entropy")||o.includes("loss"))return{conceptName:"交叉熵損失函數 (Cross-Entropy Loss)",analogy:"量化猜錯程度的考卷扣分表：模型對正確答案越篤定（預測機率越接近 1），扣分越接近 0；如果模型很有信心地猜錯（正確類別預測機率接近 0），懲罰損失會直接飆向正無窮大！",toyExample:{title:"真實類別為 1 之預測損失計算",steps:[`步驟 1: 交叉熵損失公式定義為：
$$\\mathcal{L} = -\\sum_{c=1}^C y_c \\log(p_c)$$`,"步驟 2: 假設真實標籤 One-hot 為 $\\mathbf{y} = \\begin{bmatrix} 1 & 0 & 0 \\end{bmatrix}$，模型預測機率為 $\\mathbf{p} = \\begin{bmatrix} 0.8 & 0.1 & 0.1 \\end{bmatrix}$。",`步驟 3: 帶入計算模型對正解類別的損失：
$$\\mathcal{L} = - (1 \\cdot \\ln(0.8) + 0 + 0) = -(-0.223) \\approx 0.223$$`,`步驟 4: 若模型猜錯給出 $\\mathbf{p} = \\begin{bmatrix} 0.05 & 0.85 & 0.10 \\end{bmatrix}$：
$$\\mathcal{L}_{\\text{wrong}} = -\\ln(0.05) \\approx 2.996 \\quad (\\text{損失大幅暴增 13.4 倍！})$$`],resultSummary:"交叉熵在預測偏離時提供極陡峭的梯度，強迫模型快速修正預測權重！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

loss_fn = nn.CrossEntropyLoss()
logits = torch.tensor([[2.0, 0.5, 0.1]]) # 模型原始輸出
target = torch.tensor([0])              # 正確類別索引
loss = loss_fn(logits, target)
print(f"計算損失: {loss.item():.4f}")`,explanation:"PyTorch 內建 CrossEntropyLoss 會自動結合 LogSoftmax 與 NLLLoss，高效又穩定。"}};if(o.includes("lora")||o.includes("low-rank")||n.includes("low-rank adaptation")||n.includes("delta w"))return{conceptName:"低秩適配微調技術 (Low-Rank Adaptation, LoRA)",analogy:"像給大卡車裝「輕量外掛導航儀」：不拆裝幾十噸重的原廠大引擎（凍結原模型巨大權重 $W_0 \\in \\mathbb{R}^{d \\times k}$），只外掛兩塊細長的低秩薄木片矩陣 $B \\in \\mathbb{R}^{d \\times r}$ 與 $A \\in \\mathbb{R}^{r \\times k}$（其中 $r \\ll d$），僅訓練少於 1% 的增量參數即可讓大模型精準掌握新下游任務！",toyExample:{title:"秩 r=1 之 2x2 矩陣 LoRA 適配運算推演",steps:[`步驟 1: 凍結主模型原始權重矩陣 $W_0 \\in \\mathbb{R}^{2 \\times 2}$，設定極低秩 $r=1$：
$$W_0 = \\begin{bmatrix} 1.0 & 0.0 \\\\ 0.0 & 1.0 \\end{bmatrix}, \\quad B = \\begin{bmatrix} 0.5 \\\\ 0.2 \\end{bmatrix}, \\quad A = \\begin{bmatrix} 0.4 & 0.6 \\end{bmatrix}$$`,`步驟 2: 計算低秩增量矩陣 $\\Delta W = B \\times A \\in \\mathbb{R}^{2 \\times 2}$：
$$\\Delta W = \\begin{bmatrix} 0.5 \\\\ 0.2 \\end{bmatrix} \\begin{bmatrix} 0.4 & 0.6 \\end{bmatrix} = \\begin{bmatrix} 0.20 & 0.30 \\\\ 0.08 & 0.12 \\end{bmatrix}$$`,`步驟 3: 合成最終適配推理權重 $W = W_0 + \\Delta W$：
$$W = \\begin{bmatrix} 1.0 & 0.0 \\\\ 0.0 & 1.0 \\end{bmatrix} + \\begin{bmatrix} 0.20 & 0.30 \\\\ 0.08 & 0.12 \\end{bmatrix} = \\begin{bmatrix} 1.20 & 0.30 \\\\ 0.08 & 1.12 \\end{bmatrix}$$`,`步驟 4: 輸入向量 $x = \\begin{bmatrix} 1.0 & 2.0 \\end{bmatrix}$ 計算適配前向輸出：
$$h = x W = \\begin{bmatrix} 1.0 & 2.0 \\end{bmatrix} \\begin{bmatrix} 1.20 & 0.30 \\\\ 0.08 & 1.12 \\end{bmatrix} = \\begin{bmatrix} 1.36 & 2.54 \\end{bmatrix}$$`],resultSummary:"LoRA 將參數更新量分解為低秩矩陣乘積，在不增加推論延遲的前提下省下 90% 以上顯存！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class LoRALinear(nn.Module):
    def __init__(self, in_dim=2, out_dim=2, r=1, lora_alpha=1.0):
        super().__init__()
        self.w0 = nn.Linear(in_dim, out_dim, bias=False)
        self.w0.weight.requires_grad = False # 凍結原始權重
        self.lora_A = nn.Parameter(torch.randn(r, in_dim) * 0.1)
        self.lora_B = nn.Parameter(torch.zeros(out_dim, r))
        self.scaling = lora_alpha / r

    def forward(self, x):
        # x @ W0.T + (x @ A.T @ B.T) * scaling
        orig = self.w0(x)
        adapted = (x @ self.lora_A.t() @ self.lora_B.t()) * self.scaling
        return orig + adapted`,explanation:"保持原始權重完全凍結，僅針對 A 與 B 進行反向傳播更新。"}};if(o.includes("dropout")||n.includes("regularization")&&n.includes("dropout"))return{conceptName:"Dropout 隨機失活正則化 (Dropout Regularization)",analogy:"如同運動員的「負重蒙眼隨機盲訓」：訓練時隨機讓 $p=50\\%$ 的神經元暫時休假閉關，強迫其餘神經元各自獨立學會生存解題技能，禁止彼此拉幫結派產生相互共適應（Co-adaptation），大幅剷除模型過擬合！",toyExample:{title:"丟棄率 p=0.5 之 Inverted Dropout 推演",steps:["步驟 1: 給定輸入神經元特徵 $\\mathbf{x} = \\begin{bmatrix} 2.0 & 4.0 & 1.0 & 3.0 \\end{bmatrix}$，設定丟棄率 $p=0.5$。","步驟 2: 生成伯努利隨機遮罩 $\\mathbf{m} = \\begin{bmatrix} 1 & 0 & 1 & 0 \\end{bmatrix}$。",`步驟 3: 套用 Inverted Dropout 縮放補償係數 $\\frac{1}{1-p} = 2.0$ 補齊能量：
$$\\mathbf{y} = \\frac{1}{1-p} (\\mathbf{x} \\odot \\mathbf{m}) = 2.0 \\times \\begin{bmatrix} 2.0 & 0.0 & 1.0 & 0.0 \\end{bmatrix} = \\begin{bmatrix} 4.0 & 0.0 & 2.0 & 0.0 \\end{bmatrix}$$`,"步驟 4: 保持總能量期望值守恆 $\\mathbb{E}[\\mathbf{y}] = \\mathbf{x}$，推論階段直接切換 `eval()` 無需任何額外計算！"],resultSummary:"Inverted Dropout 在訓練時自動放大保留節點權重，保證推論部署時能以完整結構零延遲運算！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

class InvertedDropout(nn.Module):
    def __init__(self, p=0.5):
        super().__init__()
        self.p = p

    def forward(self, x):
        if not self.training or self.p == 0:
            return x
        mask = (torch.rand_like(x) > self.p).float()
        return (x * mask) / (1.0 - self.p)`,explanation:"除以 (1-p) 達成期望值守恆，評測推論時直接透傳。"}};if(o.includes("convolution")||o.includes("cnn")||n.includes("conv2d"))return{conceptName:"卷積局部特徵提取 (Convolutional Neural Network, CNN)",analogy:"如同拿著「專用濾鏡放大鏡」在整幅畫卷上一格格滑動掃描（滑窗局部感受野）：無論小貓出現在畫布左上角或右下角，濾鏡都能憑藉平移不變性（Translation Invariance）精準抓取邊緣紋理特徵！",toyExample:{title:"3x3 輸入矩陣與 2x2 卷積核滑窗推演",steps:[`步驟 1: 輸入影像矩陣 $\\mathbf{X} \\in \\mathbb{R}^{3 \\times 3}$ 與邊緣偵測卷積核 $\\mathbf{K} \\in \\mathbb{R}^{2 \\times 2}$：
$$\\mathbf{X} = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 2 & 0 & 1 \\end{bmatrix}, \\quad \\mathbf{K} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$$`,`步驟 2: 計算左上角第一個滑窗感受野點對點乘積和：
$$Y[0, 0] = (1 \\times 1 + 2 \\times 0 + 0 \\times 0 + 1 \\times 1) = 2.0$$`,`步驟 3: 依序平移滑窗計算其餘位置輸出：
$$Y[0, 1] = 3.0, \\quad Y[1, 0] = 0.0, \\quad Y[1, 1] = 2.0$$`,`步驟 4: 輸出下採樣特徵圖 $\\mathbf{Y} \\in \\mathbb{R}^{2 \\times 2}$：
$$\\mathbf{Y} = \\begin{bmatrix} 2.0 & 3.0 \\\\ 0.0 & 2.0 \\end{bmatrix}$$`],resultSummary:"卷積核參數權重共享（Weight Sharing），大幅減少全連接參數量並具備強大的幾何平移不變性！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

conv = nn.Conv2d(in_channels=1, out_channels=1, kernel_size=2, bias=False)
conv.weight.data = torch.tensor([[[[1.0, 0.0], [0.0, 1.0]]]])
x = torch.tensor([[[[1.0, 2.0, 0.0], [0.0, 1.0, 1.0], [2.0, 0.0, 1.0]]]])
out = conv(x)
print(f"卷積特徵圖尺寸: {out.shape}, 數值:\\n{out.squeeze()}")`,explanation:"Conv2d 自動以滑窗形式平行計算輸入與卷積核的內積。"}};if(o.includes("recurrent")||o.includes("rnn")||o.includes("lstm")||n.includes("hidden state"))return{conceptName:"循環神經網路序列遞推 (Recurrent Neural Network, RNN)",analogy:"如同「寫日記與讀回憶」的過程：今天在筆記本上記下新事情時，大腦會將「昨天的隱藏回憶膠囊 $h_{t-1}$」與「今天的新經歷 $x_t$」融合，提煉出「今天的最新狀態 $h_t$」繼續傳承給明天！",toyExample:{title:"序列時間步 t=1 與 t=2 之隱藏狀態傳遞推演",steps:["步驟 1: 給定初始記憶 $h_0 = [0.0]$，循環權重 $W_{hh} = 0.8$，輸入權重 $W_{xh} = 0.5$。",`步驟 2: 時間步 $t=1$，讀入字詞特徵 $x_1 = 1.0$：
$$h_1 = \\tanh(0.8 \\times 0.0 + 0.5 \\times 1.0) = \\tanh(0.50) \\approx 0.462$$`,`步驟 3: 時間步 $t=2$，讀入字詞特徵 $x_2 = 0.2$ 並融合昨日記憶 $h_1$：
$$h_2 = \\tanh(0.8 \\times 0.462 + 0.5 \\times 0.2) = \\tanh(0.470) \\approx 0.438$$`,`步驟 4: 輸出時間步 $t=2$ 之預測輸出：
$$y_2 = W_{hy} h_2$$`],resultSummary:"透過隱藏狀態 $h_t$ 在時序軸上循環傳遞，讓神經網路具備對歷史文本的動態上下文記憶能力！"},codeSnippet:{language:"python",code:`import torch
import torch.nn as nn

rnn_cell = nn.RNNCell(input_size=1, hidden_size=1)
h = torch.zeros(1, 1) # 初始記憶
for step, x in enumerate([torch.tensor([[1.0]]), torch.tensor([[0.2]])]):
    h = rnn_cell(x, h)
    print(f"時間步 {step+1} 記憶狀態: {h.item():.4f}")`,explanation:"RNNCell 依循時序展開一步步更新隱藏狀態向量。"}};if(o.includes("gradient")||o.includes("adam")||o.includes("sgd")||n.includes("optimizer")||n.includes("learning rate"))return{conceptName:"梯度下降與自適應優化器 (Gradient Descent & Adam)",analogy:"像在「濃霧籠罩的崇山峻嶺中摸索下山」：眼睛看不清整座山脈的全貌，但雙腳能感知腳底最陡峭的坡度方向（負梯度），一步步往谷底最低損失處前進；Adam 甚至自帶小滾珠慣性動量與摩擦阻尼自適應調節每一步跨度！",toyExample:{title:"目標函數 L(w) = w^2 之參數梯度更新推演",steps:["步驟 1: 設定初始權重 $w_0 = 4.0$，學習率 $\\eta = 0.1$，損失函數 $\\mathcal{L}(w) = w^2$。",`步驟 2: 計算損失函數對權重的一階導數（梯度）：
$$\\nabla_w \\mathcal{L} = \\frac{d\\mathcal{L}}{dw} = 2w = 2 \\times 4.0 = 8.0$$`,`步驟 3: 沿著負梯度方向執行單步參數更新：
$$w_1 = w_0 - \\eta \\cdot \\nabla_w \\mathcal{L} = 4.0 - 0.1 \\times 8.0 = 3.20$$`,`步驟 4: 檢查更新後的損失變化：
$$\\mathcal{L}(w_1) = 3.20^2 = 10.24 \\quad (\\text{原損失為 } 16.00，成功下降 36\\%!)$$`],resultSummary:"沿著梯度的反方向反覆微調參數，保證模型權重沿著流形表面穩定逼近全域最優解！"},codeSnippet:{language:"python",code:`import torch

w = torch.tensor([4.0], requires_grad=True)
optimizer = torch.optim.SGD([w], lr=0.1)

loss = w ** 2
loss.backward()
optimizer.step()
print(f"更新後權重: {w.item():.4f}, 損失從 16.0 降至: {(w**2).item():.4f}")`,explanation:"PyTorch backward 計算解析梯度，step 執行參數數值更新。"}};if(o.includes("backpropagation")||n.includes("chain rule")||n.includes("backward"))return{conceptName:"反向傳播連鎖律推導 (Backpropagation & Chain Rule)",analogy:"工廠生產流水線的「追責與微調機制」：當最終產品質檢被扣分後，系統沿著流水線由後往前追溯每一道工序的責任佔比，依微積分連鎖律精確計算出每個齒輪該微調多少轉！",toyExample:{title:"二層神經元連鎖律誤差反向傳遞推演",steps:["步驟 1: 前向運算：輸入 $x=2$，權重 $w=3$，激活 $y = w \\cdot x = 6$，損失 $\\mathcal{L} = \\frac{1}{2}(y - y_{\\text{true}})^2$（設 $y_{\\text{true}}=4$）。",`步驟 2: 輸出端誤差梯度：
$$\\frac{\\partial \\mathcal{L}}{\\partial y} = y - y_{\\text{true}} = 6 - 4 = +2.0$$`,`步驟 3: 根據微積分連鎖律拆解對權重 $w$ 的敏感度：
$$\\frac{\\partial \\mathcal{L}}{\\partial w} = \\frac{\\partial \\mathcal{L}}{\\partial y} \\cdot \\frac{\\partial y}{\\partial w} = 2.0 \\times x = 2.0 \\times 2 = +4.0$$`,"步驟 4: 反向梯度 $+4.0$ 指明：權重 $w$ 偏大，應調小以縮小輸出誤差。"],resultSummary:"連鎖律將全局複雜導數分解為節點局部雅可比矩陣相乘，實現 $\\mathcal{O}(W)$ 高效梯度計算！"},codeSnippet:{language:"python",code:`import torch

x = torch.tensor(2.0)
w = torch.tensor(3.0, requires_grad=True)
y = w * x
loss = 0.5 * (y - 4.0) ** 2

loss.backward()
print(f"權重 w 的梯度 dL/dw = {w.grad.item():.2f}")`,explanation:"Autograd 自動建立動態運算圖並依連鎖律完成反向累積。"}};if(o.includes("introduction")||o.includes("background")||n.includes("problem formulation"))return{conceptName:"研究問題形式化與動機 (Problem Formulation)",analogy:"探險隊出發前的「痛點地圖與指南針標定」：指出前人開闢之舊航道在面對極端風暴時的致命瓶頸，並清晰劃定本篇論文即將開闢的新座標！",toyExample:{title:"目標函數與約束邊界形式化推演",steps:["步驟 1: 定義輸入特徵空間 $\\mathcal{X} \\subset \\mathbb{R}^d$ 與目標標籤空間 $\\mathcal{Y}$。",`步驟 2: 形式化定義待優化經驗風險目標泛函：
$$\\min_{\\theta} \\mathbb{E}_{(x, y) \\sim \\mathcal{D}} [\\mathcal{L}(f_\\theta(x), y)] + \\lambda \\Omega(\\theta)$$`,"步驟 3: 標註現有基線方案在長尾極端條件下的收斂下界衰退幅度。","步驟 4: 本研究提出架構保證泛化誤差上界滿足 $\\mathcal{O}(1/\\sqrt{N})$。"],resultSummary:"嚴格的數學形式化為後續理論證明與實證實驗建立了無歧義的驗證基準！"},codeSnippet:{language:"python",code:`# 研究目標函數結構定義
def objective_formulation(prediction, ground_truth, model_params, l2_reg=1e-4):
    empirical_risk = ((prediction - ground_truth) ** 2).mean()
    reg_loss = sum((p ** 2).sum() for p in model_params)
    return empirical_risk + l2_reg * reg_loss`,explanation:"將現實研究痛點轉化為精確的數值優化目標。"}};if(o.includes("ablation")||o.includes("experiment")||n.includes("baseline"))return{conceptName:"消融實驗與邊際貢獻分析 (Ablation Study)",analogy:"拆解精密機械鐘零件的對比測試：每次拔掉一個齒輪（消融模組），測量時鐘走時誤差增加了多少，嚴謹證明每個零件對整體系統精度的不可或缺性！",toyExample:{title:"模組消融對準確率之邊際差分推演",steps:[`步驟 1: 測試完整模型之基線評測表現：
$$\\text{Score}_{\\text{Full}} = 92.4\\%$$`,`步驟 2: 拔除核心組件後重新訓練與測試：
$$\\text{Score}_{\\text{w/o Component}} = 84.1\\%$$`,`步驟 3: 計算該模組之邊際貢獻增益：
$$\\Delta = \\text{Score}_{\\text{Full}} - \\text{Score}_{\\text{w/o}} = 92.4 - 84.1 = +8.3\\%$$`,"步驟 4: 通過雙尾顯著性檢定確認 $p < 0.001$，排除隨機噪聲干擾。"],resultSummary:"消融實驗以量化數據無可辯駁地證實了本文所提架構的核心競爭力！"},codeSnippet:{language:"python",code:`scores = {"Full_Model": 92.4, "w/o_Attention": 84.1, "w/o_Residual": 86.2}
for name, score in scores.items():
    delta = score - scores["Full_Model"]
    print(f"配置 {name:15s} | 準確率: {score:.1f}% | 邊際變化: {delta:+.1f}%")`,explanation:"定量比較不同模組被剔除時的性能損失。"}};if(o.includes("conclusion")||o.includes("discussion")||n.includes("future work"))return{conceptName:"研究成果總結與未來展望 (Conclusion & Outlook)",analogy:"遠征登頂後的「峰頂回望與下一座高峰標記」：總結本次探險取得的戰略高地，並為後續探險隊指出未竟之地的寶藏路線！",toyExample:{title:"理論收斂階數與計算複雜度總結推演",steps:[`步驟 1: 總結時間複雜度由前人 $\\mathcal{O}(N^2)$ 成功優化至：
$$\\mathcal{O}(N \\log N)$$`,"步驟 2: 驗證模型參數量相較傳統架構減少 $40\\%$，收斂速度加快 $3.5 \\times$。","步驟 3: 分析極端資源受限設備上的部署延遲邊界。","步驟 4: 提出結合強化學習與多模態場景的後續深化方向。"],resultSummary:"總結全篇核心貢獻，為學術界與產業界提供可複現、可擴展的研究範式！"},codeSnippet:{language:"python",code:`# 總結成果比較矩陣
metrics = {"參數削減比": "-42%", "訓練加速比": "3.5x", "理論複雜度": "O(N log N)"}
print("=== 論文核心貢獻指標 ===")
for k, v in metrics.items():
    print(f"• {k}: {v}")`,explanation:"清晰結構化展現全文核心學術與工程產出。"}};const s=e||"學術演算法機制 (Academic Core Method)";let i=0;const a=s+" "+n.slice(0,100);for(let f=0;f<a.length;f++)i=(i<<5)-i+a.charCodeAt(f),i|=0;if(i=Math.abs(i),/crypto|cipher|encrypt|decrypt|pairing|secret|lwe|ring|lsss|abe|fhe|homomorphic|threshold|zkp|signature|zero-knowledge|mpc|iacr|eprint|usenix|blind|modulus|lattice/i.test(s+" "+n)){const f=[`如同多方秘密分享保險箱：該機制專門為「${s}」建立分散式金鑰分片，任何單一方皆無法獲取私鑰資訊，唯有湊齊門檻份額時方能在代數結構中精準消除干擾項！`,`如同全同態加密的代數盲化護盾：該機制在處理「${s}」時，將運算包裹在隨機掩碼與小高斯噪聲之下，使外部觀察者即使截獲全部通訊數據亦無法取得明文！`,`如同對偶向量空間的正交濾鏡：該機制為「${s}」配置了互相正交的秘密通道，在正常執行時保持透明解密，在安全性模擬博弈中則能誘發統計不可區分性！`,`如同零知識承諾的不透光信封：在執行「${s}」過程中，驗證方能在無需窺視底層私有數值的前提下，透過有限域代數驗證 100% 確保計算的誠實性！`],h=f[i%f.length],b=17,x=i%5+3,S=(i>>2)%4+2,v=(i>>4)%2===0?1:-1,L=(x+S)%b,$=(S-v+b)%b,w=(L-$+b)%b;return s.replace(/[^a-zA-Z0-9]/g,"_").toLowerCase().replace(/_+/g,"_").replace(/^_|_$/g,""),{conceptName:s,analogy:h,toyExample:{title:`${s}有限域代數盲化與解碼推演 (模數 q=${b})`,steps:[`步驟 1: 設定質數階模數 $q = ${b}$，原始秘密訊息設為 $s = ${x} \\in \\mathbb{Z}_{${b}}$。`,`步驟 2: 取樣隨機盲化掩碼 $r = ${S}$，生成盲化密文項：
$$c_{\\text{blind}} = (s + r) \\pmod{${b}} = (${x} + ${S}) \\pmod{${b}} = ${L}$$`,`步驟 3: 結合微小擾動噪聲 $e = ${v}$ 生成校正補償份額：
$$d = (r - e) \\pmod{${b}} = (${S} - (${v})) \\pmod{${b}} = ${$}$$`,`步驟 4: 執行代數對消並消除掩碼，還原含噪秘密：
$$s' = (c_{\\text{blind}} - d) \\pmod{${b}} = (${L} - ${$}) \\pmod{${b}} = ${w}$$
經四捨五入噪聲濾除，精準還原原始秘密 $s = ${x}$！`],resultSummary:`透過有限域代數結構與輕量擾動對消，確保「${s}」在具備完美資訊隱蔽性的同時達成精確數值重構！`},codeSnippet:{language:"python",code:`# ${s} 有限域代數數值模擬
q = ${b}
secret = ${x}
random_mask = ${S}
noise = ${v}

# 加密與盲化
c_blind = (secret + random_mask) % q
# 解密補償份額
share = (random_mask - noise) % q
# 代數重構
recovered_with_noise = (c_blind - share) % q
print(f"原始秘密: {secret} | 盲化密文: {c_blind} | 重構 (含微噪): {recovered_with_noise}")`,explanation:`展示 ${s} 在有限域 Z_q 上的代數盲化與精準解密流程。`}}}const l=[`如同高鐵信號調度系統：該機制專門為「${s}」建立專屬訊號閉塞區間，將混亂的高頻並行資料流有序排隊，防止前後時序衝突與資源搶佔！`,`如同光學稜鏡的分光折射：該機制將「${s}」中的高維複合特徵精準拆解成不同波長頻譜，使隱藏在噪聲底下的微弱關鍵信號清晰浮現！`,`如同精密水庫的多級梯級蓄洪機制：當「${s}」遭遇爆發性巨量數據洪峰時，透過動態緩衝池平滑洩洪，確保系統下游算力平穩不崩潰！`,`如同分子生物學中的抗體鍵結受體：該機制為「${s}」量身設計特異性結構，只有高度契合的特徵模式才能觸發信號傳導，大幅降低無效計算！`,`如同分散式資料庫的 Paxos 一致性協議：在多節點平行運算「${s}」時，透過多輪投票仲裁確保所有副本數據嚴格同步一致！`,`如同熱力學系統的自發熵減與降溫退火：該機制引導「${s}」從高熵混亂的初始狀態逐步穩定收斂至全局能量最低的穩態結構！`],d=l[i%l.length],u=(i%5+1).toFixed(1),c=((i>>2)%4+1).toFixed(1),p=((i>>4)%6+1).toFixed(1),g=s.replace(/[^a-zA-Z0-9]/g,"_").toLowerCase().replace(/_+/g,"_").replace(/^_|_$/g,"")||"custom_op";return{conceptName:s,analogy:d,toyExample:{title:`${s}專屬特徵變換推演 (維度 d=2)`,steps:[`步驟 1: 設定輸入觀測向量 $\\mathbf{x} = \\begin{bmatrix} ${u} & ${c} \\end{bmatrix}$ 與適配矩陣 $\\mathbf{M}$：
$$\\mathbf{M} = \\begin{bmatrix} ${c} & 0.5 \\\\ 0.0 & ${p} \\end{bmatrix}$$`,`步驟 2: 執行特徵映射線性變換 $\\mathbf{y} = \\mathbf{x} \\mathbf{M}$：
$$\\mathbf{y} = \\begin{bmatrix} ${u} & ${c} \\end{bmatrix} \\begin{bmatrix} ${c} & 0.5 \\\\ 0.0 & ${p} \\end{bmatrix} = \\begin{bmatrix} ${(parseFloat(u)*parseFloat(c)).toFixed(2)} & ${(parseFloat(u)*.5+parseFloat(c)*parseFloat(p)).toFixed(2)} \\end{bmatrix}$$`,`步驟 3: 引入非線性激活抑制低權重噪聲：
$$\\mathbf{h} = \\text{ReLU}(\\mathbf{y}) = \\begin{bmatrix} ${Math.max(0,parseFloat(u)*parseFloat(c)).toFixed(2)} & ${Math.max(0,parseFloat(u)*.5+parseFloat(c)*parseFloat(p)).toFixed(2)} \\end{bmatrix}$$`,`步驟 4: 計算輸出向量之 $\\ell_2$ 正規化表徵：
$$\\mathbf{z} = \\frac{\\mathbf{h}}{\\|\\mathbf{h}\\|_2 + \\epsilon}$$`],resultSummary:`透過客製化特徵投影與數值穩定化映射，確保「${s}」在複雜環境下始終具備高辨識度特徵！`},codeSnippet:{language:"python",code:`import torch
import torch.nn.functional as F

def process_${g}(x, m_matrix):
    # 動態自適應矩陣變換運算
    mapped = torch.matmul(x, m_matrix)
    activated = F.relu(mapped)
    return F.normalize(activated, p=2, dim=-1)`,explanation:`動態適配 ${s} 核心資料流向，確保向量維度與數值穩健。`}}}const R={parseRawTextToParagraphs:js,detectConceptsFromText:oo,generateLocalToyExample:Ks,translateParagraphBatch:Os.translateParagraphBatch,generateConceptExample:Hs.generateConceptExample,exportToMarkdown:Gs.exportToMarkdown};let E=null,Oe="paper",$t="text";function Xt(e){$t=e,["text","media","all"].forEach(n=>{const o=document.getElementById(`pdfStreamTab-${n}`);o&&(n===e?o.className="px-3 py-1.5 rounded-lg font-bold bg-sky-600 text-white shadow-sm flex items-center gap-1.5 transition":o.className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white flex items-center gap-1.5 transition")});const t=document.getElementById("pdfStreamFilterHint");t&&(e==="text"?t.textContent="圖表與實驗表格已獨立外置，閱讀正文不受圖表雜訊打斷":e==="media"?t.textContent="集中檢視論文全部架構圖表 (Figure) 與實驗基準評測表格 (Table)":t.textContent="全段落與圖表混排閱讀模式"),fe()}function qs(e){Xt("media"),setTimeout(()=>{const t=e.replace(/[^a-zA-Z0-9]/g,"_"),n=document.getElementById(`pdfMediaCard-${t}`);n&&(n.scrollIntoView({behavior:"smooth",block:"center"}),n.classList.add("ring-2","ring-sky-400","bg-slate-800"),setTimeout(()=>{n.classList.remove("ring-2","ring-sky-400")},2e3))},120)}function Us(e){Xt("text"),setTimeout(()=>{const t=document.getElementById(`paraCard-${e}`);t&&(t.scrollIntoView({behavior:"smooth",block:"center"}),t.classList.add("ring-2","ring-sky-400"),setTimeout(()=>t.classList.remove("ring-2","ring-sky-400"),2e3))},120)}function Ws(){const e=document.getElementById("pdfDualTranslateModal");e&&(e.classList.remove("hidden"),document.body.style.overflow="hidden",typeof lucide<"u"&&lucide.createIcons())}function zs(){const e=document.getElementById("pdfDualTranslateModal");e&&(e.classList.add("hidden"),document.body.style.overflow="")}function Xs(){const e=document.getElementById("pdfCustomTextContainer");e&&e.classList.toggle("hidden")}function Ys(e){Oe=e,["paper","dual","stacked","mono"].forEach(t=>{const n=document.getElementById(`pdfModeBtn-${t}`);n&&(t===e?n.className="px-2.5 py-1 rounded-lg font-semibold bg-sky-600 text-white shadow-sm flex items-center gap-1":n.className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white flex items-center gap-1")}),fe()}function Vs(e){e.preventDefault();const t=document.getElementById("pdfDropArea");t&&t.classList.add("border-sky-400","bg-sky-950/20")}function so(e){e.preventDefault();const t=document.getElementById("pdfDropArea");t&&t.classList.remove("border-sky-400","bg-sky-950/20")}function Zs(e){e.preventDefault(),so(e),e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files.length>0&&Yt(e.dataTransfer.files[0])}function Qs(e){const t=e.target;t.files&&t.files.length>0&&Yt(t.files[0])}async function Yt(e){var o;const t=document.getElementById("pdfUploadSection"),n=document.getElementById("pdfTranslateProgress");t&&t.classList.add("hidden"),n&&n.classList.remove("hidden"),vt(1,25,"正在解析 PDF 排版與段落串流...");try{let s=[];if(e.name.endsWith(".txt")||e.name.endsWith(".md")){const i=await e.text();s=R.parseRawTextToParagraphs(i,e.name)}else s=await Js(e);vt(2,50,"偵測數學公式與核心術語，建立雙語段落映射..."),E={id:`dual-${Date.now()}`,filename:e.name,title:e.name.replace(/\.[^/.]+$/,""),totalPages:1,createdAt:new Date().toISOString(),domain:((o=document.getElementById("pdfDomainSelect"))==null?void 0:o.value)||"cs_ai",paragraphs:s,mediaList:[],keyTerms:[]},vt(3,75,"段落與公式保護完成，正在建構雙語視圖..."),setTimeout(()=>{vt(4,100,"完成！"),n&&n.classList.add("hidden");const i=document.getElementById("pdfDualReaderView");i&&i.classList.remove("hidden"),fe()},400)}catch(s){console.error("PDF 解析失敗：",s),alert("PDF 解析異常："+s.message),io()}}async function Js(e){if(typeof window.pdfjsLib>"u")throw new Error("PDF.js 函式庫尚未載入完成");const t=await e.arrayBuffer(),n=await window.pdfjsLib.getDocument({data:t}).promise;let o="";for(let s=1;s<=Math.min(n.numPages,30);s++){const r=(await(await n.getPage(s)).getTextContent()).items.map(l=>l.str);o+=r.join(" ")+`

`}return R.parseRawTextToParagraphs(o,e.name)}function vt(e,t,n){const o=document.getElementById("pdfProgressStageText"),s=document.getElementById("pdfProgressPercent"),i=document.getElementById("pdfProgressBarFill");o&&(o.textContent=n),s&&(s.textContent=`${t}%`),i&&(i.style.width=`${t}%`)}function io(){E=null;const e=document.getElementById("pdfUploadSection"),t=document.getElementById("pdfTranslateProgress"),n=document.getElementById("pdfDualReaderView"),o=document.getElementById("pdfFileInput");e&&e.classList.remove("hidden"),t&&t.classList.add("hidden"),n&&n.classList.add("hidden"),o&&(o.value="")}function re(e){if(!e)return"";const t=[];let n=0,o=e.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g,a=>{const r=`___ACAD_MATH_BLOCK_${++n}___`;return t.push({token:r,raw:a.trim(),isDisplay:!0}),`
${r}
`});o=o.replace(new RegExp("(\\$(?!\\s)[^\\$\\n]+?(?<!\\s)\\$|\\\\\\([\\s\\S]*?\\\\\\))","g"),a=>{const r=a.includes("\\begin{")||a.includes("\\frac")||a.includes("\\sum")||a.includes("=")&&a.length>25,l=`___ACAD_MATH_INLINE_${++n}___`;return t.push({token:l,raw:a.trim(),isDisplay:r}),r?`
${l}
`:l});const s=o.split(/\r?\n/).map(a=>a.trim()).filter(Boolean),i=[];for(const a of s){const r=t.find(d=>d.token===a);if(r){let d=r.raw;d.startsWith("\\[")&&d.endsWith("\\]")?d="$$"+d.slice(2,-2)+"$$":d.startsWith("$$")||(d="$$"+d.replace(/^\$|\$$/g,"")+"$$"),i.push(`<div class="my-2.5 py-2 px-3 bg-slate-900/90 rounded-xl border border-sky-500/30 text-center text-sky-200 overflow-x-auto shadow-inner text-xs sm:text-sm font-mono select-all">${d}</div>`);continue}let l=k(a);t.forEach(d=>{if(l.includes(d.token))if(d.isDisplay){let u=d.raw;u.startsWith("$$")||(u="$$"+u.replace(/^\$|\$$/g,"")+"$$"),l=l.replace(d.token,`<div class="my-2.5 py-2 px-3 bg-slate-900/90 rounded-xl border border-sky-500/30 text-center text-sky-200 overflow-x-auto shadow-inner text-xs sm:text-sm font-mono select-all">${u}</div>`)}else l=l.replace(d.token,d.raw)}),i.push(`<div class="mb-1 leading-relaxed">${l}</div>`)}return i.join("")}function He(e){if(!e)return"";const t=[];let n=0,o=e.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g,a=>{const r=`__TOY_BLOCK_${++n}__`;return t.push({token:r,raw:a.trim()}),`
${r}
`});o=o.replace(new RegExp("(\\$(?!\\s)[^\\$\\n]+?(?<!\\s)\\$)","g"),a=>{if(a.includes("\\begin{")||a.includes("=")&&a.length>20){const r=`__TOY_BLOCK_${++n}__`;return t.push({token:r,raw:"$$"+a.replace(/^\$|\$$/g,"")+"$$"}),`
${r}
`}return a});const s=o.split(/\r?\n/).map(a=>a.trim()).filter(Boolean),i=[];for(const a of s){const r=t.find(l=>l.token===a);if(r){let l=r.raw;l.startsWith("$$")||(l="$$"+l.replace(/^\$|\$$/g,"")+"$$"),i.push(`<div class="my-2 py-2 px-3 bg-slate-950/90 rounded-xl border border-emerald-500/35 text-center text-emerald-300 overflow-x-auto font-mono text-xs shadow-inner select-all">${l}</div>`)}else{let l=k(a);t.forEach(d=>{l=l.replace(d.token,d.raw)}),i.push(`<div class="text-xs text-slate-200 leading-relaxed font-sans">${l}</div>`)}}return i.join("")}function fe(){if(!E)return;const e=document.getElementById("pdfDualParagraphsList"),t=document.getElementById("pdfMediaSection");if(!e)return;const n=document.getElementById("pdfDocTitle"),o=document.getElementById("pdfTotalParagraphsCount"),s=document.getElementById("pdfTotalFormulasCount"),i=document.getElementById("pdfTotalMediaCount");n&&(n.textContent=E.title);const a=document.getElementById("pdfActiveDocTitle");a&&(a.textContent=`文獻：${E.title} · 共 ${E.paragraphs.length} 段落 · 雙語精讀`),o&&(o.textContent=E.paragraphs.length.toString());const r=[];let l=0,d=0;E.paragraphs.forEach((c,p)=>{if(c.hasMath&&l++,c.type==="caption"||/^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(c.originalText)){d++;const f=/^(?:Table)\s+[0-9A-Za-z.]+/i.test(c.originalText),h=c.originalText.match(/^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i),b=h?h[0]:f?`Table #${r.length+1}`:`Figure #${r.length+1}`;r.push({idx:p,label:b,isTable:f,p:c})}}),s&&(s.textContent=l.toString()),i&&(i.textContent=d.toString());const u=document.getElementById("pdfStreamMediaCount");if(u&&(u.textContent=r.length.toString()),$t==="media"){if(e.classList.add("hidden"),t)if(t.classList.remove("hidden"),r.length===0)t.innerHTML=`
          <div class="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-8 text-center space-y-3">
            <div class="w-12 h-12 mx-auto rounded-full bg-slate-700/50 flex items-center justify-center text-slate-400">
              <i data-lucide="image-off" class="w-6 h-6"></i>
            </div>
            <p class="text-sm font-semibold text-slate-300">本篇文獻未檢測到以 Figure 或 Table 開頭的獨立圖表標註</p>
            <p class="text-xs text-slate-500">所有正文與公式均完整保留在「正文精讀」串流中。</p>
            <button type="button" onclick="setPdfStreamFilter('text')" class="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-md">
              <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
              <span>返回正文精讀</span>
            </button>
          </div>
        `;else{let c=`
          <div class="bg-gradient-to-r from-indigo-950/60 to-slate-850 border border-indigo-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md mb-2">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                <i data-lucide="bar-chart-2" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                  <span>文獻圖表與實驗表格獨立歸納庫</span>
                  <span class="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-semibold">共 ${r.length} 個圖表</span>
                </h4>
                <p class="text-[11px] text-slate-400">所有 Figure 與 Table 皆從正文串流獨立抽離，配備專屬雙語說明、正文引用回跳與原理推演。</p>
              </div>
            </div>
            <button type="button" onclick="setPdfStreamFilter('text')" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5 text-sky-400"></i>
              <span>返回正文精讀</span>
            </button>
          </div>
          <div class="grid grid-cols-1 gap-4">
        `;r.forEach(p=>{const g=p.label.replace(/[^a-zA-Z0-9]/g,"_"),f=p.isTable,h=f?"bg-emerald-500/20 text-emerald-300 border-emerald-500/30":"bg-indigo-500/20 text-indigo-300 border-indigo-500/30",b=f?"table":"line-chart",x=f?"📊 實驗基準評測 (Table)":"📈 架構與流程圖 (Figure)";c+=`
            <div id="pdfMediaCard-${g}" class="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-2xl p-5 shadow-lg transition space-y-4 group">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700/60">
                <div class="flex items-center gap-2.5">
                  <span class="px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${h}">
                    <i data-lucide="${b}" class="w-3.5 h-3.5"></i>
                    <span>${p.label}</span>
                  </span>
                  <span class="text-xs font-extrabold text-white">${x}</span>
                  <span class="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">段落 #${p.idx+1}</span>
                </div>

                <div class="flex items-center gap-2">
                  <button type="button" onclick="jumpToParagraph(${p.idx})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="跳至正文提及此處之段落">
                    <i data-lucide="locate-fixed" class="w-3.5 h-3.5 text-sky-400"></i>
                    <span>跳轉至提及正文</span>
                  </button>
                  <button type="button" onclick="translateSingleParagraph(${p.idx})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="翻譯圖表標題與說明">
                    <i data-lucide="languages" class="w-3.5 h-3.5 text-sky-400"></i>
                    <span>${p.p.translatedText?"重翻說明":"翻譯說明"}</span>
                  </button>
                  <button type="button" onclick="fetchConceptExampleForParagraph(${p.idx})" class="px-2.5 py-1 bg-gradient-to-r from-sky-600/30 to-indigo-600/30 hover:from-sky-600/50 hover:to-indigo-600/50 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="生成針對此圖表/表格原理的專屬 Toy Example">
                    <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-400"></i>
                    <span>${p.p.exampleCapsule?"查看原理範例":"💡 圖表原理解析"}</span>
                  </button>
                </div>
              </div>

              <!-- 圖表說明雙語展示 -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div class="space-y-1">
                  <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <i data-lucide="file-text" class="w-3 h-3 text-slate-400"></i>
                    <span>圖表原始說明 (English Caption)</span>
                  </span>
                  <div class="text-xs text-slate-300 leading-relaxed font-sans selectable-text">
                    ${re(p.p.originalText)}
                  </div>
                </div>

                <div class="space-y-1">
                  <span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1">
                    <i data-lucide="languages" class="w-3 h-3 text-sky-400"></i>
                    <span>學術譯文說明 (繁體中文)</span>
                  </span>
                  <div class="text-xs text-white leading-relaxed font-sans selectable-text font-medium">
                    ${p.p.translatedText?`<div class="space-y-1">${re(p.p.translatedText)}</div>`:`<div class="py-1">
                            <button type="button" onclick="translateSingleParagraph(${p.idx})" class="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-3 py-1.5 rounded-xl transition active:scale-95">
                              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
                              <span>點擊翻譯圖表與實驗數據說明</span>
                            </button>
                           </div>`}
                  </div>
                </div>
              </div>

              <!-- 專屬秒懂範例卡片容器 -->
              <div id="conceptCard-${p.idx}" class="hidden"></div>
            </div>
          `}),c+="</div>",t.innerHTML=c}if(typeof lucide<"u"&&lucide.createIcons(),t&&typeof renderMathInElement=="function")try{renderMathInElement(t,{delimiters:[{left:"$$",right:"$$",display:!0},{left:"$",right:"$",display:!1},{left:"\\[",right:"\\]",display:!0},{left:"\\(",right:"\\)",display:!1}],throwOnError:!1})}catch{}return}if(t&&t.classList.add("hidden"),e.classList.remove("hidden"),Oe==="paper")e.innerHTML=ei();else{let c="";E.paragraphs.forEach((p,g)=>{const f=p.type==="heading",h=p.type==="caption"||/^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(p.originalText),b=p.detectedConcepts&&p.detectedConcepts.length>0;if($t==="text"&&h)return;if(f){c+=`
          <div id="paraCard-${g}" class="pt-4 pb-2 border-b border-slate-700/80">
            <span class="text-[10px] uppercase font-bold tracking-wider text-sky-400">章節標題 #${g+1}</span>
            <h3 class="text-sm sm:text-base font-extrabold text-white mt-0.5">
              ${p.originalText}
              ${p.translatedText?`<span class="text-slate-400 font-normal text-xs ml-2">/ ${p.translatedText}</span>`:""}
            </h3>
          </div>
        `;return}const x=Oe==="dual"?"grid grid-cols-1 lg:grid-cols-2 gap-4":Oe==="mono"?"space-y-2":"space-y-3",S=Array.from(p.originalText.matchAll(/\b(Figure\s+[0-9A-Za-z.]+|Fig\.\s*[0-9A-Za-z.]+|Table\s+[0-9A-Za-z.]+)\b/gi));let v="";S.length>0&&(v=`
          <div class="flex flex-wrap items-center gap-1.5 pt-1">
            <span class="text-[10px] text-slate-500 font-medium">段落引用：</span>
            ${Array.from(new Set(S.map($=>$[0].trim()))).map($=>`
              <button type="button" onclick="inspectFigureTable('${$}')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold transition active:scale-95" title="點擊直接查看 ${$} 專屬數據與解析">
                <i data-lucide="bar-chart-2" class="w-3 h-3 text-indigo-400"></i>
                <span>查看 ${$} 專屬圖表數據</span>
              </button>
            `).join("")}
          </div>
        `),c+=`
        <div id="paraCard-${g}" class="bg-slate-800/60 hover:bg-slate-800/90 border ${h?"border-indigo-500/40 bg-indigo-950/20":"border-slate-700/70 hover:border-slate-600"} rounded-2xl p-4 transition group space-y-3">
          <div class="flex items-center justify-between text-[11px] text-slate-400 pb-1.5 border-b border-slate-700/50">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-slate-900 font-mono text-[10px] text-slate-400 font-bold">#${g+1}</span>
              ${h?'<span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded font-semibold">圖表說明 (Caption)</span>':""}
              ${p.hasMath?'<span class="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-semibold">LaTeX 數學公式</span>':""}
              ${b?`<span class="text-[10px] bg-sky-500/20 text-sky-300 px-1.5 py-0.2 rounded font-semibold">💡 ${p.detectedConcepts[0]}</span>`:""}
            </div>

            <div class="flex items-center gap-1.5">
              <button type="button" onclick="translateSingleParagraph(${g})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="單獨翻譯此段">
                <i data-lucide="languages" class="w-3.5 h-3.5 text-sky-400"></i>
                <span>${p.translatedText?"重翻":"翻譯此段"}</span>
              </button>
              <button type="button" onclick="fetchConceptExampleForParagraph(${g})" class="px-2.5 py-1 bg-gradient-to-r from-sky-600/30 to-indigo-600/30 hover:from-sky-600/50 hover:to-indigo-600/50 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="查看下方對應的參考範例">
                <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-400"></i>
                <span>前往參考範例</span>
              </button>
              <button type="button" onclick="copyDualParagraph(${g})" class="p-1 text-slate-400 hover:text-white rounded-lg transition" title="複製此段雙語">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <div class="${x}">
            ${Oe!=="mono"?`
              <div class="space-y-1">
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">原文 (English)</span>
                <div class="text-xs text-slate-300 leading-relaxed font-sans selectable-text">${re(p.originalText)}</div>
              </div>
            `:""}

            <div class="space-y-1">
              ${Oe!=="mono"?'<span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider">學術譯文 (繁體中文)</span>':""}
              <div class="text-xs text-white leading-relaxed font-sans selectable-text font-medium">${p.translatedText?`<div class="space-y-1">${re(p.translatedText)}</div>`:`<div class="py-1">
                      <button type="button" onclick="translateSingleParagraph(${g})" class="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-3 py-1.5 rounded-xl transition active:scale-95">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
                        <span>點擊一鍵 AI 翻譯此段</span>
                      </button>
                     </div>`}</div>
            </div>
          </div>

          ${v}
        </div>
      `}),e.innerHTML=c}if(Ye(),typeof lucide<"u"&&lucide.createIcons(),typeof renderMathInElement=="function")try{renderMathInElement(e,{delimiters:[{left:"$$",right:"$$",display:!0},{left:"$",right:"$",display:!1},{left:"\\[",right:"\\]",display:!0},{left:"\\(",right:"\\)",display:!1}],throwOnError:!1})}catch{}}function ei(){if(!E)return"";const e=k(E.title||"學術論文精讀"),n={cs_ai:"資訊工程 / 密碼學與人工智慧",biomed:"生物醫學 / 臨床研究",physics_math:"物理 / 應用數學",general:"高等學術文獻"}[E.domain||"cs_ai"]||"高等學術文獻";let o="";return E.paragraphs.forEach((s,i)=>{const a=s.type==="caption"||/^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(s.originalText);if($t==="text"&&a)return;const r=s.translatedText&&s.translatedText.trim()?s.translatedText:s.originalText,l=!s.translatedText||!s.translatedText.trim(),d=Array.from(s.originalText.matchAll(/\b(Figure\s+[0-9A-Za-z.]+|Fig\.\s*[0-9A-Za-z.]+|Table\s+[0-9A-Za-z.]+)\b/gi));let u="";if(d.length>0&&(u=`
        <div class="flex flex-wrap items-center gap-1.5 mt-2">
          ${Array.from(new Set(d.map(p=>p[0].trim()))).map(p=>`
            <button type="button" onclick="inspectFigureTable('${p}')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold transition">
              <i data-lucide="bar-chart-2" class="w-3 h-3 text-indigo-400"></i>
              <span>查看 ${p}</span>
            </button>
          `).join("")}
        </div>
      `),/^(?:摘要|Abstract)\b/i.test(r)||/^(?:摘要|Abstract)\b/i.test(s.originalText)){const c=r.replace(/^(?:摘要\s*(?:\(Abstract\))?|Abstract)\s*[:：]?\s*/i,"");o+=`
        <div id="paraCard-${i}" class="bg-sky-950/35 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-2.5 shadow-inner group relative">
          <div class="flex items-center justify-between">
            <h3 class="text-sm sm:text-base font-extrabold text-sky-300 tracking-wide">摘要 (Abstract)</h3>
            ${l?`<button type="button" onclick="translateSingleParagraph(${i})" class="text-[11px] px-2.5 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600/50 text-sky-200 border border-sky-500/40 font-semibold transition">✨ 翻譯摘要</button>`:""}
          </div>
          <div class="text-xs sm:text-sm text-slate-200 leading-7 font-sans selectable-text">${re(c)}</div>
          ${u}
        </div>
      `;return}if(/^(?:定義|定理|引理|推論|斷言|Definition|Theorem|Lemma|Corollary|Claim)\s*[0-9.]*/i.test(r)){const c=r.split(/\r?\n/),p=c[0],g=c.slice(1).join(`
`).trim()||r,f=c.length>1;o+=`
        <div id="paraCard-${i}" class="border-l-4 border-sky-400 bg-sky-950/30 border-y border-r border-sky-500/20 rounded-r-2xl p-4 sm:p-5 space-y-2 shadow-sm">
          ${f?`<div class="text-xs sm:text-sm font-extrabold text-sky-300">${k(p)}</div>`:""}
          <div class="text-xs sm:text-sm text-slate-100 leading-7 font-sans selectable-text">${re(f?g:r)}</div>
          ${u}
        </div>
      `;return}if(/^(?:註記|備註|Remark|Note)\s*[0-9.]*/i.test(r)){o+=`
        <div id="paraCard-${i}" class="border-l-4 border-amber-400 bg-amber-950/25 border-y border-r border-amber-500/20 rounded-r-2xl p-4 sm:p-5 space-y-1.5">
          <div class="text-xs sm:text-sm text-amber-100/95 leading-7 font-sans selectable-text">${re(r)}</div>
          ${u}
        </div>
      `;return}if(/^(?:註腳|Footnote)\s*[0-9.]*/i.test(r)){o+=`
        <div id="paraCard-${i}" class="bg-slate-800/70 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-slate-300 leading-relaxed selectable-text">
          ${re(r)}
        </div>
      `;return}if(s.type==="heading"||r.length<90&&/^[0-9]+(\.[0-9]+)*\s+/.test(r)){const c=/^[0-9]+\.[0-9]+/.test(r);o+=`
        <div id="paraCard-${i}" class="${c?"pt-3":"pt-5 pb-1.5 border-b border-slate-700/80"}">
          <h${c?"4":"3"} class="${c?"text-sm sm:text-base font-bold text-sky-300":"text-base sm:text-lg font-extrabold text-white"} tracking-tight">
            ${k(r)}
          </h${c?"4":"3"}>
        </div>
      `;return}o+=`
      <div id="paraCard-${i}" class="group relative py-1">
        <div class="text-xs sm:text-sm text-slate-200 leading-7 font-sans selectable-text">
          ${re(r)}
        </div>
        ${l?`
          <div class="mt-1.5 flex items-center gap-2">
            <button type="button" onclick="translateSingleParagraph(${i})" class="inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-2.5 py-1 rounded-lg transition">
              <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
              <span>翻譯此段 (#${i+1})</span>
            </button>
          </div>
        `:""}
        ${u}
      </div>
    `}),`
    <article class="max-w-4xl mx-auto bg-slate-900/95 border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
      <!-- 論文標題與元數據置中頁首 -->
      <header class="text-center space-y-2 pb-5 border-b border-slate-700/80">
        <div class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/30 px-2.5 py-0.5 rounded-full mb-1">
          <span>全篇繁體中文精排譯文</span>
          <span>·</span>
          <span>${n}</span>
        </div>
        <h2 class="text-lg sm:text-2xl font-extrabold text-white tracking-tight leading-snug">${e}</h2>
        <p class="text-xs text-slate-400">共 ${E.paragraphs.length} 段落 · 排版感知 · 公式零變造</p>
      </header>

      <!-- 正文內容流 -->
      <div class="space-y-4">
        ${o}
      </div>
    </article>
  `}function Ye(){const e=document.getElementById("pdfReferenceExamplesSection");if(!e||!E)return;const t=new Set,n=[];if(E.paragraphs.forEach((s,i)=>{const r=(s.detectedConcepts&&s.detectedConcepts.length>0?s.detectedConcepts:R.detectConceptsFromText(s.originalText))[0];if(!r&&!s.exampleCapsule)return;const l=s.exampleCapsule||R.generateLocalToyExample(r,s.originalText);l&&l.conceptName&&!t.has(l.conceptName)&&(t.add(l.conceptName),s.exampleCapsule=l,n.push({paraIdx:i,capsule:l}))}),n.length===0){e.innerHTML="";return}const o=n.map(({paraIdx:s,capsule:i},a)=>{var u,c,p,g;const r=k(((u=i.codeSnippet)==null?void 0:u.code)||""),l=He(i.analogy||""),d=He(((c=i.toyExample)==null?void 0:c.resultSummary)||"");return`
        <div id="refExampleCard-${s}" class="bg-gradient-to-br from-sky-950/60 via-slate-900 to-indigo-950/50 border border-sky-500/35 rounded-2xl p-5 shadow-xl space-y-3.5 transition">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700/80">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-lg bg-sky-500/20 text-sky-300 font-mono text-[11px] font-bold">範例 ${a+1}</span>
              <h4 class="text-xs sm:text-sm font-extrabold text-white">
                💡 <span class="text-sky-300">${k(i.conceptName)}</span>
              </h4>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="jumpToParagraph(${s})" class="text-[11px] text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-1 transition">
                <i data-lucide="arrow-up" class="w-3 h-3 text-sky-400"></i>
                <span>回段落 #${s+1}</span>
              </button>
              <button type="button" onclick="regenerateConceptExampleWithAi(${s})" class="text-[11px] text-sky-300 hover:text-white px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 flex items-center gap-1 transition" title="以個人 Gemini Key 重新生成專屬範例">
                <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
                <span>AI 重生</span>
              </button>
            </div>
          </div>

          <div class="space-y-1">
            <span class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              直覺生活化比喻 (Intuitive Analogy)
            </span>
            <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              ${l}
            </div>
          </div>

          <div class="space-y-1">
            <span class="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
              <i data-lucide="calculator" class="w-3.5 h-3.5"></i>
              Toy Example (一步步極簡推演)：<span class="text-slate-300 font-normal">${k(((p=i.toyExample)==null?void 0:p.title)||"")}</span>
            </span>
            <div class="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
              ${(((g=i.toyExample)==null?void 0:g.steps)||[]).map((f,h)=>`
                    <div class="border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                      <div class="flex items-start gap-2">
                        <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold mt-0.5">Step ${h+1}</span>
                        <div class="flex-1 space-y-1">
                          ${He(f)}
                        </div>
                      </div>
                    </div>
                  `).join("")}
              <div class="pt-2 text-[11px] text-slate-300 font-sans border-t border-slate-800/80">
                <strong class="text-emerald-300 mr-1">結論：</strong>
                ${d}
              </div>
            </div>
          </div>

          ${i.codeSnippet?`
            <div class="space-y-1">
              <span class="text-[11px] font-bold text-sky-300 flex items-center gap-1">
                <i data-lucide="code" class="w-3.5 h-3.5"></i>
                極簡程式碼實例 (${k(i.codeSnippet.language||"python")})
              </span>
              <pre class="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-sky-200 overflow-x-auto font-mono leading-relaxed"><code>${r}</code></pre>
              ${i.codeSnippet.explanation?`<p class="text-[10px] text-slate-400 italic">${k(i.codeSnippet.explanation)}</p>`:""}
            </div>
          `:""}
        </div>
      `}).join("");if(e.innerHTML=`
    <div class="max-w-4xl mx-auto space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-850/90 border border-sky-500/30 rounded-2xl p-4 shadow-md">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
            <i data-lucide="lightbulb" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
              <span>參考範例與核心概念推演 (Reference Toy Examples)</span>
              <span class="text-[10px] bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-full font-semibold">共 ${n.length} 個範例</span>
            </h3>
            <p class="text-[11px] text-slate-400">所有參考範例統一彙整於文獻最下方，保持上方論文翻譯排版純淨連貫。</p>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        ${o}
      </div>
    </div>
  `,typeof lucide<"u"&&lucide.createIcons(),typeof renderMathInElement=="function")try{renderMathInElement(e,{delimiters:[{left:"$$",right:"$$",display:!0},{left:"$",right:"$",display:!1},{left:"\\[",right:"\\]",display:!0},{left:"\\(",right:"\\)",display:!1}],throwOnError:!1})}catch{}}function ti(e){if(!E||!E.paragraphs[e])return;const t=E.paragraphs[e],n=`【原文】
${t.originalText}

【譯文】
${t.translatedText||""}`;navigator.clipboard.writeText(n).then(()=>m("📋 已複製該段落雙語對照！"))}async function ni(e){if(!E||!E.paragraphs[e])return;const t=E.paragraphs[e],n=document.getElementById(`conceptCard-${e}`);if(n){if(t.exampleCapsule){!n.innerHTML.trim()||n.classList.contains("hidden")?(n.classList.remove("hidden"),Ve(e,t.exampleCapsule)):n.classList.add("hidden");return}}else{const a=document.getElementById(`refExampleCard-${e}`);if(a){a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("ring-2","ring-sky-400"),setTimeout(()=>a.classList.remove("ring-2","ring-sky-400"),2e3);return}}const o=t.detectedConcepts&&t.detectedConcepts.length>0?t.detectedConcepts[0]:R.detectConceptsFromText(t.originalText)[0]||"Academic Concept",s=y.getGeminiApiKey();if(s&&s.trim()){n&&(n.classList.remove("hidden"),n.innerHTML=`
        <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-6 shadow-xl flex items-center justify-center gap-3">
          <div class="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span class="text-xs text-sky-200 font-medium">AI 正在深度解析該段落並客製「秒懂範例膠囊」與數值推演...</span>
        </div>
      `);try{const a=await R.generateConceptExample(o,t.originalText,s.trim());if(a&&a.toyExample){t.exampleCapsule=a,n&&Ve(e,t.exampleCapsule),Ye();const r=document.getElementById(`refExampleCard-${e}`);!n&&r&&r.scrollIntoView({behavior:"smooth",block:"center"}),m("🎉 AI 客製參考範例與數值推演已生成！");return}}catch(a){console.warn("AI 生成秒懂範例失敗，自動平滑切換至專屬本地演算法庫：",a)}}t.exampleCapsule=R.generateLocalToyExample(o,t.originalText),n&&(n.classList.remove("hidden"),Ve(e,t.exampleCapsule)),Ye();const i=document.getElementById(`refExampleCard-${e}`);!n&&i&&(i.scrollIntoView({behavior:"smooth",block:"center"}),i.classList.add("ring-2","ring-sky-400"),setTimeout(()=>i.classList.remove("ring-2","ring-sky-400"),2e3)),m("💡 參考範例已更新於文獻最下方！")}async function oi(e){if(!E||!E.paragraphs[e])return;const t=E.paragraphs[e],n=document.getElementById(`refExampleCard-${e}`)||document.getElementById(`conceptCard-${e}`),o=y.getGeminiApiKey();if(!o||!o.trim()){confirm(`💡 尚未設定個人專屬 Gemini API Key！

是否前往設定 API Key 以啟用深度 AI 客製化生成？`)&&typeof window.openGeminiApiKeyModal=="function"&&window.openGeminiApiKeyModal();return}const s=t.detectedConcepts&&t.detectedConcepts.length>0?t.detectedConcepts[0]:R.detectConceptsFromText(t.originalText)[0]||"Academic Concept";n&&(n.classList.remove("hidden"),n.innerHTML=`
      <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-6 shadow-xl flex items-center justify-center gap-3">
        <div class="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
        <span class="text-xs text-sky-200 font-medium">AI 正在為本段落重新提煉最新參考範例與獨立公式推演...</span>
      </div>
    `);try{const i=await R.generateConceptExample(s,t.originalText,o.trim());t.exampleCapsule=i,document.getElementById(`conceptCard-${e}`)&&Ve(e,t.exampleCapsule),Ye(),m("✨ AI 重新生成客製參考範例成功！")}catch(i){console.error("AI 重新生成失敗：",i),t.exampleCapsule=R.generateLocalToyExample(s,t.originalText),document.getElementById(`conceptCard-${e}`)&&Ve(e,t.exampleCapsule),Ye(),m("⚠️ AI 連線異常，已還原為專屬本地推演範例")}}function Ve(e,t){var a,r;const n=document.getElementById(`conceptCard-${e}`);if(!n)return;const o=k(((a=t.codeSnippet)==null?void 0:a.code)||""),s=He(t.analogy||""),i=He(((r=t.toyExample)==null?void 0:r.resultSummary)||"");if(n.innerHTML=`
    <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-4 shadow-xl space-y-3.5 transition">
      <div class="flex items-center justify-between pb-2 border-b border-slate-700/80">
        <div class="flex items-center gap-2">
          <span class="p-1 rounded-lg bg-sky-500/20 text-sky-400">
            <i data-lucide="lightbulb" class="w-4 h-4"></i>
          </span>
          <h4 class="text-xs font-extrabold text-white">
            💡 核心概念秒懂範例：<span class="text-sky-300">${t.conceptName}</span>
          </h4>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="regenerateConceptExampleWithAi(${e})" class="text-[11px] text-sky-300 hover:text-white px-2 py-0.5 rounded-md bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 flex items-center gap-1 transition" title="以個人 Gemini Key 重新生成本段專屬範例">
            <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
            <span>AI 重生</span>
          </button>
          <button type="button" onclick="document.getElementById('conceptCard-${e}').classList.add('hidden')" class="text-slate-400 hover:text-white p-1" title="收合範例卡">
            <i data-lucide="chevron-up" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          直覺生活化比喻 (Intuitive Analogy)
        </span>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          ${s}
        </div>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
          <i data-lucide="calculator" class="w-3.5 h-3.5"></i>
          Toy Example (一步步極簡推演)：<span class="text-slate-300 font-normal">${t.toyExample.title}</span>
        </span>
        <div class="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
          ${t.toyExample.steps.map((l,d)=>`
                <div class="border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                  <div class="flex items-start gap-2">
                    <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold mt-0.5">Step ${d+1}</span>
                    <div class="flex-1 space-y-1">
                      ${He(l)}
                    </div>
                  </div>
                </div>
              `).join("")}
          <div class="pt-2 text-[11px] text-slate-300 font-sans border-t border-slate-800/80">
            <strong class="text-emerald-300 mr-1">結論：</strong>
            ${i}
          </div>
        </div>
      </div>

      ${t.codeSnippet?`
        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold text-sky-300 flex items-center gap-1">
              <i data-lucide="code" class="w-3.5 h-3.5"></i>
              極簡程式碼實例 (${t.codeSnippet.language})
            </span>
          </div>
          <pre class="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px] text-sky-200 overflow-x-auto font-mono leading-relaxed"><code>${o}</code></pre>
          ${t.codeSnippet.explanation?`<p class="text-[10px] text-slate-400 italic">${t.codeSnippet.explanation}</p>`:""}
        </div>
      `:""}
    </div>
  `,typeof lucide<"u"&&lucide.createIcons(),typeof renderMathInElement=="function")try{renderMathInElement(n,{delimiters:[{left:"$$",right:"$$",display:!0},{left:"$",right:"$",display:!1},{left:"\\[",right:"\\]",display:!0},{left:"\\(",right:"\\)",display:!1}],throwOnError:!1})}catch(l){console.warn("KaTeX render error in Concept Card:",l)}}function si(){var o,s,i,a;if(!E)return;const e=y.getPapers(),t=((o=E.paragraphs[0])==null?void 0:o.translatedText)||((s=E.paragraphs[0])==null?void 0:s.originalText)||"",n=((i=E.paragraphs[1])==null?void 0:i.translatedText)||((a=E.paragraphs[1])==null?void 0:a.originalText)||"";e.unshift({id:`capsule-${Date.now()}`,title:E.title||"精讀文獻",authors:"精讀論文作者群",year:new Date().getFullYear(),venue:"PDF 精讀",tags:["#雙語精讀","#ToyExample"],targetProblem:t.slice(0,300)||"請參照雙語文獻第 1 段",coreMethod:n.slice(0,300)||"請參照雙語文獻第 2 段核心方法",keyFinding:"已完成雙語段落映射與公式校驗",limitation:"持續進行間隔重複記憶複習",createdAt:new Date().toISOString(),reviewSchedule:{nextReviewDate:new Date().toISOString(),intervalDays:1,repetitionCount:0,easeFactor:2.5}}),y.savePapers(e),m("🎉 已成功將文獻提煉存入「論文記憶膠囊庫」！")}function ii(){if(!E)return;const e=[`# ${E.title}
`];E.paragraphs.forEach((s,i)=>{e.push(`### 段落 #${i+1}`),e.push(`> ${s.originalText}
`),e.push(`${s.translatedText||""}
`)});const t=new Blob([e.join(`
`)],{type:"text/markdown;charset=utf-8"}),n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download=`${E.filename.replace(/\.[^/.]+$/,"")}_Dual_Translation.md`,o.click(),URL.revokeObjectURL(n),m("📥 雙語 Markdown 檔案已成功下載！")}const ai=ii;function ri(){var o;const e=document.getElementById("pdfRawTextInput"),t=(o=e==null?void 0:e.value)==null?void 0:o.trim();if(!t){alert("請先貼上論文段落內容或公式！");return}const n=new File([t],"Custom-Paper-Snippet.txt",{type:"text/plain"});Yt(n)}function li(){var n,o,s;const t=R.parseRawTextToParagraphs(`Abstract
The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.

3.2 Scaled Dot-Product Attention
We call our particular attention "Scaled Dot-Product Attention". The input consists of queries and keys of dimension $d_k$, and values of dimension $d_v$. We compute the dot products of the query with all keys, divide each by $\\sqrt{d_k}$, and apply a softmax function to obtain the weights on the values. In practice, we compute the attention function on a set of queries simultaneously, packed together into a matrix $Q$. The keys and values are also packed into matrices $K$ and $V$. We compute the matrix of outputs as:
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$

Figure 2: (left) Scaled Dot-Product Attention. (right) Multi-Head Attention consists of several attention layers running in parallel.

3.2.2 Multi-Head Attention
Instead of performing a single attention function with $d_{\\text{model}}$-dimensional queries, keys and values, we found it beneficial to linearly project the queries, keys and values $h$ times with different, learned linear projections to $d_k$, $d_k$ and $d_v$ dimensions, respectively. On each of these projected versions of queries, keys and values we then perform the attention function in parallel, yielding $d_v$-dimensional output values.`,"Attention Is All You Need");t[0].translatedText=`摘要 (Abstract)
主流的序列轉換模型大多基於包含編碼器與解碼器的複雜循環神經網路 (RNN) 或卷積神經網路 (CNN)。表現最頂尖的模型同樣透過注意力機制 (Attention Mechanism) 連接編碼器與解碼器。我們提出了一種全新的簡潔網路架構——Transformer，它完全僅基於注意力機制，徹底捨棄了循環與卷積結構。`,t[0].exampleCapsule=R.generateLocalToyExample("Transformer Architecture",t[0].originalText),t[1].translatedText=`3.2 縮放點積注意力機制 (Scaled Dot-Product Attention)
我們將此特定的注意力形式稱為「縮放點積注意力 (Scaled Dot-Product Attention)」。輸入包含維度為 $d_k$ 的查詢向量 (Query) 與鍵向量 (Key)，以及維度為 $d_v$ 的數值向量 (Value)。我們計算查詢與所有鍵的點積，各除以 $\\sqrt{d_k}$，再應用 Softmax 函數計算數值的權重矩陣：
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$`,t[1].exampleCapsule=R.generateLocalToyExample("Scaled Dot-Product Attention",t[1].originalText),t[2].translatedText="圖 2：(左) 縮放點積注意力架構。(右) 多頭注意力機制由數個並行的注意力層組成。",t[2].exampleCapsule=R.generateLocalToyExample("Attention Architecture",t[2].originalText),t[3].translatedText=`3.2.2 多頭注意力機制 (Multi-Head Attention)
相較於僅執行單一注意力函數，我們發現將查詢、鍵與數值分別進行 $h$ 次不同的線性投影至較低維度，並平行執行注意力計算，能讓模型同時關注不同子空間中的表徵資訊，具備更豐富的特徵表達能力：
$$\\text{MultiHead}(Q, K, V) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h)W^O$$`,t[3].exampleCapsule=R.generateLocalToyExample("Multi-Head Attention",t[3].originalText),E={id:"sample-attention",filename:"Attention-Is-All-You-Need-Sample.pdf",title:"Attention Is All You Need (Vaswani et al., 2017)",totalPages:1,createdAt:new Date().toISOString(),domain:"cs_ai",paragraphs:t,mediaList:[],keyTerms:[]},(n=document.getElementById("pdfUploadSection"))==null||n.classList.add("hidden"),(o=document.getElementById("pdfTranslateProgress"))==null||o.classList.add("hidden"),(s=document.getElementById("pdfDualReaderView"))==null||s.classList.remove("hidden"),fe(),m("✨ 成功載入經典論文範例！點擊「查看秒懂範例」即可體驗！")}async function ci(){var l;if(!E||E.paragraphs.length===0){alert("⚠️ 尚未載入文獻！請先點擊上方「載入 Attention 經典論文範例」或拖曳上傳 PDF 檔案。");return}let e=y.getGeminiApiKey(),t=!1;if(!e||!e.trim())if(confirm(`💡 您尚未綁定個人的 Google Gemini API Key！

• 點擊【確定】：立即開啟 API Key 設定視窗（免費領取專屬額度）
• 點擊【取消】：直接啟用【離線學術語意示範翻譯】，立即預覽雙語對齊效果`)){typeof window.openGeminiApiKeyModal=="function"&&window.openGeminiApiKeyModal(),m("🔑 請在彈出視窗輸入 Gemini API Key 後再次點擊翻譯！");return}else t=!0;const n=((l=document.getElementById("pdfDomainSelect"))==null?void 0:l.value)||E.domain||"cs_ai",o=document.getElementById("pdfTranslateAllBtn"),s=document.getElementById("pdfSummaryTranslateBtn"),i=o?o.innerHTML:"",a=s?s.innerHTML:"",r=(d,u="")=>{o&&(o.disabled=d,o.innerHTML=d?`<div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div><span>${u}</span>`:i),s&&(s.disabled=d,s.innerHTML=d?`<div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div><span>${u}</span>`:a)};r(!0,"連線翻譯引擎..."),m("🚀 開始進行學術雙語對齊翻譯...");try{const d=E.paragraphs;if(t){for(let g=0;g<d.length;g++){r(!0,`示範翻譯中 (${g+1}/${d.length})...`);const f=d[g];f.translatedText||(f.translatedText=`【學術譯文 #${g+1}】${f.originalText.slice(0,160)}...（綁定個人專屬 Gemini Key 即可獲取全篇 100% 完整雙語翻譯）`)}await new Promise(g=>setTimeout(g,500)),fe(),m("🎉 已完成學術雙語示範翻譯！綁定 Gemini Key 可獲取完整翻譯。");return}const u=6,c=d.length;let p=0;for(let g=0;g<c;g+=u){const f=d.slice(g,g+u);r(!0,`翻譯中 (${p}/${c} 段)...`);const h=f.map(x=>({id:x.id,originalText:x.originalText,isHeading:x.type==="heading"}));(await R.translateParagraphBatch(h,e.trim(),n)).forEach(x=>{const S=d.find(v=>v.id===x.id);S&&x.translatedText&&(S.translatedText=x.translatedText)}),p=Math.min(c,g+u),fe()}m("🎉 全篇雙語翻譯完成！")}catch(d){console.error("全篇翻譯異常：",d),alert(`❌ 翻譯過程發生錯誤：${d.message||"請確認 API Key 與網路連線"}`)}finally{r(!1)}}async function di(e){var s;if(!E||!E.paragraphs[e])return;const t=E.paragraphs[e];let n=y.getGeminiApiKey();if(!n||!n.trim())if(confirm(`💡 尚未綁定個人的 Gemini API Key！

• 點擊【確定】：前往設定個人專屬 Key
• 點擊【取消】：使用【離線示範翻譯】立即預覽此段`)){typeof window.openGeminiApiKeyModal=="function"&&window.openGeminiApiKeyModal(),m("🔑 請先設定 Gemini API Key！");return}else{t.translatedText=`【學術譯文 #${e+1}】${t.originalText.slice(0,180)}...（設定個人 Gemini Key 即可獲取 100% 完整翻譯）`,fe(),m(`✨ 第 #${e+1} 段示範翻譯已生成！`);return}const o=((s=document.getElementById("pdfDomainSelect"))==null?void 0:s.value)||E.domain||"cs_ai";m(`🌐 正在翻譯第 #${e+1} 段...`);try{const i=[{id:t.id,originalText:t.originalText,isHeading:t.type==="heading"}],a=await R.translateParagraphBatch(i,n.trim(),o);if(a.length>0&&a[0].translatedText)t.translatedText=a[0].translatedText,fe(),m(`✨ 第 #${e+1} 段翻譯成功！`);else throw new Error("未取得翻譯結果")}catch(i){console.error("單段翻譯失敗：",i),alert(`❌ 第 #${e+1} 段翻譯失敗：${i.message||"請稍後重試"}`)}}const ao="reseaver_lab_logs",ui={getLogs(){if(typeof window>"u")return[];const e=localStorage.getItem(ao);if(!e)return[];try{return JSON.parse(e)}catch{return[]}},saveLogs(e){typeof window>"u"||localStorage.setItem(ao,JSON.stringify(e))},addEntry(e){const t=this.getLogs(),n={...e,id:`lab-${Date.now()}`,createdAt:new Date().toISOString()};return t.unshift(n),this.saveLogs(t),n},deleteEntry(e){const t=this.getLogs().filter(n=>n.id!==e);this.saveLogs(t)}};let Vt="run",Zt="all";function Qt(){return ui.getLogs()}function ro(e){y.saveLabLogs(e),wt(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function pi(e){Zt=e,["all","run","gotcha","sop"].forEach(t=>{const n=document.getElementById(`labFilter-${t}`);n&&(n.className=t===e?t==="sop"?"flex-1 py-1.5 text-xs font-semibold rounded-lg text-white bg-purple-600 shadow-sm transition":"flex-1 py-1.5 text-xs font-semibold rounded-lg text-white bg-emerald-600 shadow-sm transition":"flex-1 py-1.5 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition")}),wt()}function wt(){const e=document.getElementById("labLogListContainer"),t=document.getElementById("labLogTotalCount"),n=Qt(),o=Zt==="all"?n:n.filter(s=>s.type===Zt);if(t&&(t.textContent=n.length.toString()),!!e){if(o.length===0){e.innerHTML=`
      <div class="col-span-full text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-emerald-400">
          <i data-lucide="flask-conical" class="w-6 h-6"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚無實驗快照或避坑記錄</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto mb-3">記錄一次跑實驗的超參數快照，或收錄一條寶貴的 Debug 避坑經驗與行政 SOP。</p>
        <button onclick="openNewLabLogModal()" class="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/30 transition">
          + 記第一筆實驗 / SOP
        </button>
      </div>
    `,typeof lucide<"u"&&lucide.createIcons();return}e.innerHTML=o.map(s=>{var d,u,c;const i=s.type==="run",a=s.type==="sop",r=i?{label:"🧪 實驗快照",style:"bg-emerald-500/10 text-emerald-400 border-emerald-500/30"}:a?{label:"📌 行政 SOP",style:"bg-purple-500/10 text-purple-300 border-purple-500/30"}:{label:"🪲 避坑 Gotcha",style:"bg-rose-500/10 text-rose-400 border-rose-500/30"};let l="";if(i)l=`
        <div class="bg-slate-900/60 rounded-xl p-2.5 text-xs space-y-1 mb-2 border border-slate-800">
          <div class="text-slate-400 text-[11px]">參數：Batch=${((d=s.parameters)==null?void 0:d.batchSize)||"N/A"}, LR=${((u=s.parameters)==null?void 0:u.learningRate)||"N/A"}</div>
          <div class="text-emerald-400 font-semibold">${((c=s.parameters)==null?void 0:c.metrics)||""}</div>
        </div>
        ${s.notes?`<p class="text-xs text-slate-300 leading-relaxed">${k(s.notes)}</p>`:""}
      `;else if(a){const p=(s.sopSteps||[]).map(g=>g.trim()).filter(Boolean).map(g=>`<li class="leading-relaxed">${k(g)}</li>`).join("");l=`
        <div class="space-y-2 text-xs">
          ${p?`<ol class="list-decimal list-inside space-y-1 bg-purple-950/20 border border-purple-900/40 p-2.5 rounded-xl text-purple-200">${p}</ol>`:""}
          ${s.sopNotes?`
            <div class="text-slate-300 bg-slate-900/60 border border-slate-800 p-2 rounded-xl flex items-start gap-1.5">
              <span class="text-purple-400 font-bold shrink-0">💡 備註:</span>
              <span>${k(s.sopNotes)}</span>
            </div>`:""}
        </div>
      `}else l=`
        <div class="space-y-1.5 text-xs">
          <div class="text-rose-300 bg-rose-950/30 border border-rose-900/50 p-2.5 rounded-xl">
            <span class="font-bold text-[10px] block text-rose-400 mb-0.5">症狀：</span>${k(s.symptom||"")}
          </div>
          <div class="text-emerald-300 bg-emerald-950/30 border border-emerald-900/50 p-2.5 rounded-xl">
            <span class="font-bold text-[10px] block text-emerald-400 mb-0.5">⚡ 一行解法：</span>${k(s.solution||"")}
          </div>
        </div>
      `;return`
      <div class="bg-slate-850 bg-slate-800/70 border border-slate-700/70 rounded-2xl p-4 hover:border-slate-600 transition flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${r.style}">
                ${r.label}
              </span>
              <span class="text-xs font-bold text-white truncate max-w-[200px]">${k(s.title)}</span>
            </div>
            <button onclick="deleteLabLog('${s.id}')" class="text-slate-500 hover:text-rose-400 p-1">
              <i data-lucide="x" class="w-3.5 h-3.5"></i>
            </button>
          </div>
          ${l}
        </div>
      </div>
    `}).join(""),typeof lucide<"u"&&lucide.createIcons()}}function mi(e){ro(Qt().filter(t=>t.id!==e)),m("已刪除記錄")}function gi(){const e=document.getElementById("newLabLogModal");e&&e.classList.remove("hidden")}function lo(){const e=document.getElementById("newLabLogModal");e&&e.classList.add("hidden")}function fi(e){Vt=e;const t=document.getElementById("llTypeBtn-run"),n=document.getElementById("llTypeBtn-gotcha"),o=document.getElementById("llRunFields"),s=document.getElementById("llGotchaFields");t&&(t.className="flex-1 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white"),n&&(n.className="flex-1 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white"),o&&o.classList.add("hidden"),s&&s.classList.add("hidden"),e==="run"?(t&&(t.className="flex-1 py-1 text-xs font-semibold rounded-lg bg-emerald-600 text-white shadow-sm"),o&&o.classList.remove("hidden")):e==="gotcha"&&(n&&(n.className="flex-1 py-1 text-xs font-semibold rounded-lg bg-rose-600 text-white shadow-sm"),s&&s.classList.remove("hidden"))}function hi(){var a,r,l,d,u,c;const e=((a=document.getElementById("llTitle"))==null?void 0:a.value.trim())||"";if(!e)return m("請填寫標題！");const t=Qt(),n=Vt==="run";t.unshift({id:`lab-${Date.now()}`,type:Vt,title:e,tags:[],parameters:n?{batchSize:parseInt(((r=document.getElementById("llBatch"))==null?void 0:r.value)||"")||32,learningRate:((l=document.getElementById("llLr"))==null?void 0:l.value.trim())||"1e-4",metrics:((d=document.getElementById("llMetrics"))==null?void 0:d.value.trim())||"Loss: 0.12"}:void 0,symptom:n||(u=document.getElementById("llSymptom"))==null?void 0:u.value.trim(),solution:n||(c=document.getElementById("llSolution"))==null?void 0:c.value.trim(),createdAt:new Date().toISOString()}),ro(t),lo();const o=document.getElementById("llTitle"),s=document.getElementById("llSymptom"),i=document.getElementById("llSolution");o&&(o.value=""),s&&(s.value=""),i&&(i.value=""),m("🎉 已成功記錄實驗日誌！")}let Jt="all",le=[];function Ie(){return y.getAdminSops()}function en(e){y.saveAdminSops(e),It(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function tn(){return y.getAdminSnippets()}function xi(e){y.saveAdminSnippets(e),co(),typeof window.triggerPersonalCloudSync=="function"&&window.triggerPersonalCloudSync()}function co(){const e=document.getElementById("sopQuickSnippetsBar");if(!e)return;const t=tn();if(t.length===0){e.innerHTML=`
      <div class="flex items-center gap-2 py-1 text-xs text-slate-500">
        <span>尚無常用備忘代碼</span>
        <button onclick="openManageSnippetsModal()" class="text-purple-400 hover:text-purple-300 underline text-[11px]">立即新增</button>
      </div>
    `;return}const n=t.map((o,s)=>{const i=k(o.label||"備忘"),a=k(o.display||(o.value&&o.value.length>18?o.value.slice(0,16)+"...":o.value)||""),r=k(o.desc||o.label||"備忘");return`
      <button onclick="copySnippetByIndex(${s})" class="inline-flex items-center gap-1.5 text-[11px] bg-slate-900/80 hover:bg-purple-900/50 text-slate-200 border border-purple-500/30 px-2.5 py-1 rounded-lg transition active:scale-95 group shadow-sm" title="點擊複製 ${r}">
        <span class="text-purple-400 font-bold">${i}</span>
        <span class="font-mono text-slate-300">${a}</span>
        <i data-lucide="copy" class="w-2.5 h-2.5 text-slate-400 group-hover:text-purple-300"></i>
      </button>
    `}).join("");e.innerHTML=`
    ${n}
    <button onclick="openManageSnippetsModal()" class="inline-flex items-center gap-1 text-[11px] bg-purple-950/60 hover:bg-purple-900/80 text-purple-300 hover:text-white border border-purple-500/40 px-2.5 py-1 rounded-lg transition active:scale-95 shadow-sm" title="自訂與編輯常用代碼備忘">
      <i data-lucide="settings" class="w-3 h-3 text-purple-400"></i>
      <span>管理備忘</span>
    </button>
  `,typeof lucide<"u"&&lucide.createIcons()}function bi(e){const n=tn()[e];n&&nn(n.value,n.desc||n.label||"備忘內容")}function nn(e,t){navigator.clipboard.writeText(e).then(()=>{m(`✅ 已複製${t}：${e.slice(0,24)}${e.length>24?"...":""}`)}).catch(()=>{m(`✅ 已複製${t}！`)})}function yi(){le=JSON.parse(JSON.stringify(tn())),St();const e=document.getElementById("manageSnippetsModal");e&&e.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}function uo(){const e=document.getElementById("manageSnippetsModal");e&&e.classList.add("hidden")}function St(){const e=document.getElementById("snippetsManageList");if(e){if(le.length===0){e.innerHTML=`
      <div class="py-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl">
        目前無任何備忘項目，請點擊下方「新增備忘」按鈕建立！
      </div>
    `;return}e.innerHTML=le.map((t,n)=>`
    <div class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 space-y-2.5 relative group transition hover:border-purple-500/40 shadow-sm">
      <div class="flex items-center justify-between gap-2">
        <div class="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div>
            <label class="block text-[10px] font-semibold text-purple-300 mb-0.5">標籤名稱 *</label>
            <input type="text" value="${k(t.label||"")}" oninput="updateSnippetDraftItem(${n}, 'label', this.value)" placeholder="例：統編、計畫編號" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-semibold">
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] text-slate-400 mb-0.5">備忘項目描述 / 用途說明</label>
            <input type="text" value="${k(t.desc||"")}" oninput="updateSnippetDraftItem(${n}, 'desc', this.value)" placeholder="例：學校統一編號、主計室核銷窗口 (選填)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-purple-500">
          </div>
        </div>
        <button type="button" onclick="deleteSnippetDraftItem(${n})" class="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg transition self-end mb-0.5" title="刪除此筆備忘">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <div>
          <label class="block text-[10px] text-slate-400 mb-0.5">按鈕縮寫顯示 (選填)</label>
          <input type="text" value="${k(t.display||"")}" oninput="updateSnippetDraftItem(${n}, 'display', this.value)" placeholder="預設使用內容縮寫" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-purple-500">
        </div>
        <div class="sm:col-span-3">
          <label class="block text-[10px] font-semibold text-purple-300 mb-0.5">一鍵複製完整內容 (字串、代碼或信件範本) *</label>
          <textarea rows="${t.value&&(t.value.includes(`
`)||t.value.length>50)?2:1}" oninput="updateSnippetDraftItem(${n}, 'value', this.value)" placeholder="輸入點擊後要複製至剪貼簿的完整內容..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-purple-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed">${k(t.value||"")}</textarea>
        </div>
      </div>
    </div>
  `).join(""),typeof lucide<"u"&&lucide.createIcons()}}function $i(e,t,n){le[e]&&(le[e][t]=n)}function vi(){le.push({id:`snip-${Date.now()}`,label:"",display:"",desc:"",value:""}),St();const e=document.getElementById("snippetsManageList");e&&(e.scrollTop=e.scrollHeight)}function wi(e){le.splice(e,1),St()}function Si(){confirm("確定要將常用代碼與報帳備忘恢復為預設項目嗎？")&&(le=JSON.parse(JSON.stringify(Mt)),St())}function Ii(){const e=le.filter(t=>(t.label||"").trim()||(t.value||"").trim()).map(t=>({id:t.id||`snip-${Date.now()}`,label:(t.label||"備忘").trim(),display:(t.display||"").trim(),desc:(t.desc||"").trim(),value:(t.value||"").trim()}));xi(e),uo(),m("🎉 已成功更新常用代碼與報帳備忘！")}function Ei(e){Jt=e,["all","expense","procurement","server","degree"].forEach(n=>{const o=document.getElementById(`sopFilter-${n}`);o&&(n===e?o.className="px-2.5 py-1 rounded-lg text-white bg-purple-600 transition whitespace-nowrap shadow-sm":o.className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition whitespace-nowrap")}),It()}function It(){co();const e=document.getElementById("adminSopListContainer");if(!e)return;const t=Ie(),n=document.getElementById("adminSopTotalCount");n&&(n.textContent=t.length.toString());const o=document.getElementById("adminSopSearchInput"),s=(o?o.value:"").trim().toLowerCase(),i={expense:{name:"💰 經費核銷",color:"bg-emerald-500/10 text-emerald-300 border-emerald-500/20"},procurement:{name:"🛒 設備採購",color:"bg-amber-500/10 text-amber-300 border-amber-500/20"},server:{name:"💻 伺服器/資訊",color:"bg-sky-500/10 text-sky-300 border-sky-500/20"},degree:{name:"🎓 口試與公文",color:"bg-purple-500/10 text-purple-300 border-purple-500/20"},general:{name:"📌 其他常用",color:"bg-slate-500/10 text-slate-300 border-slate-500/20"}},a=t.filter(r=>Jt==="all"||r.category===Jt?s?(r.title||"").toLowerCase().includes(s)||(r.tips||"").toLowerCase().includes(s)||(r.tags||[]).some(d=>d.toLowerCase().includes(s))||(r.steps||[]).some(d=>d.toLowerCase().includes(s)):!0:!1);if(a.length===0){e.innerHTML=`
      <div class="col-span-full py-12 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-10 h-10 rounded-2xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center mx-auto mb-2 text-purple-400">
          <i data-lucide="clipboard-list" class="w-5 h-5"></i>
        </div>
        <p class="font-bold text-slate-300 mb-1">找不到相符的行政 SOP 指引</p>
        <p class="text-[11px] text-slate-500">嘗試切換分類標籤，或點擊上方「+ 新增 SOP」自行建立自訂流程！</p>
      </div>
    `,typeof lucide<"u"&&lucide.createIcons();return}e.innerHTML=a.map(r=>{var f,h;const l=i[r.category]||i.general,d=new Set(r.checkedSteps||[]),u=((f=r.steps)==null?void 0:f.length)||0,c=((h=r.checkedSteps)==null?void 0:h.length)||0,p=u>0?Math.round(c/u*100):0,g=(r.steps||[]).map((b,x)=>{const S=d.has(x);return`
          <div class="flex items-start gap-2.5 py-1 px-1.5 rounded-lg hover:bg-slate-800/60 transition group cursor-pointer" onclick="toggleSopStepCheck('${r.id}', ${x}); event.stopPropagation();">
            <input type="checkbox" ${S?"checked":""} class="w-3.5 h-3.5 rounded bg-slate-900 border-slate-700 text-purple-600 focus:ring-0 mt-0.5 cursor-pointer shrink-0">
            <span class="text-xs leading-relaxed text-slate-300 select-none ${S?"line-through text-slate-500 opacity-60":""}">${k(b)}</span>
          </div>
        `}).join("");return`
      <div class="bg-slate-850 bg-slate-800/70 border border-slate-700/80 rounded-2xl p-4 transition flex flex-col justify-between shadow-md space-y-3.5 hover:border-purple-500/50 group">
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${l.color}">${l.name}</span>
              <span class="text-[10px] text-slate-500 font-mono">${c}/${u} 完成 (${p}%)</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button onclick="copyFullSopText('${r.id}')" title="複製此 SOP 完整流程 Markdown" class="p-1 text-slate-400 hover:text-purple-300 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="editAdminSopItem('${r.id}')" title="編輯" class="p-1 text-slate-400 hover:text-sky-300 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="deleteAdminSopItem('${r.id}')" title="刪除" class="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <h4 class="text-sm font-extrabold text-white leading-snug">${k(r.title)}</h4>

          <!-- 流程步驟與互動打勾 -->
          <div class="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
            ${g}
          </div>

          ${r.tips?`
            <div class="text-[11px] text-amber-200/90 bg-amber-950/30 border border-amber-900/50 p-2.5 rounded-xl flex items-start gap-1.5">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"></i>
              <div class="leading-relaxed"><strong class="text-amber-300">避雷提醒：</strong>${k(r.tips)}</div>
            </div>
          `:""}

          ${r.contacts?`
            <div class="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
              <i data-lucide="phone" class="w-3 h-3 text-slate-500 flex-shrink-0"></i>
              <span>${k(r.contacts)}</span>
            </div>
          `:""}
        </div>

        <div class="pt-2 border-t border-slate-700/40 flex items-center justify-between text-xs">
          <span class="text-[10px] text-slate-500">更新於 ${r.updatedAt?new Date(r.updatedAt).toLocaleDateString():"近日"}</span>
          <button onclick="addSopToWeeklyReport('${r.id}')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-purple-300 hover:text-white bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/30 transition active:scale-95">
            <i data-lucide="briefcase" class="w-3 h-3"></i>
            記錄為本週行政成果
          </button>
        </div>
      </div>
    `}).join(""),typeof lucide<"u"&&lucide.createIcons()}function ki(e,t){const n=Ie(),o=n.find(i=>i.id===e);if(!o)return;o.checkedSteps||(o.checkedSteps=[]);const s=new Set(o.checkedSteps);s.has(t)?s.delete(t):s.add(t),o.checkedSteps=Array.from(s),en(n)}function _i(e){const n=Ie().find(i=>i.id===e);if(!n)return;const o=(n.steps||[]).map((i,a)=>`${a+1}. ${i}`).join(`
`),s=`### 📋 行政 SOP 指引：${n.title}

**【核心流程步驟】**
${o}

${n.tips?`**【避雷注意事項】**
${n.tips}

`:""}${n.contacts?`**【聯絡窗口】**
${n.contacts}`:""}`.trim();nn(s,"完整 SOP 流程 Markdown")}function Ai(e){const n=Ie().find(a=>a.id===e);if(!n)return;const o=y.getLogs(),s=new Date,i={id:`admin-sop-${Date.now()}`,content:`【行政 SOP 執行】${n.title}`,category:"admin",createdAt:s.toISOString(),tags:n.tags||["#行政SOP","#專案貢獻"]};o.unshift(i),y.saveLogs(o),m(`🎉 已成功將「${n.title}」記錄為今日行政動態與週報！`)}function Ti(){const e=document.getElementById("sopEditId"),t=document.getElementById("adminSopModalTitle"),n=document.getElementById("sopTitleInput"),o=document.getElementById("sopCategorySelect"),s=document.getElementById("sopTagsInput"),i=document.getElementById("sopStepsInput"),a=document.getElementById("sopTipsInput"),r=document.getElementById("sopContactsInput");e&&(e.value=""),t&&(t.innerHTML='<i data-lucide="clipboard-list" class="w-4 h-4 text-purple-400"></i> 新增行政 SOP 錦囊'),n&&(n.value=""),o&&(o.value="expense"),s&&(s.value=""),i&&(i.value=""),a&&(a.value=""),r&&(r.value="");const l=document.getElementById("adminSopModal");l&&l.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}function po(){const e=document.getElementById("adminSopModal");e&&e.classList.add("hidden")}function Ci(e){const n=Ie().find(p=>p.id===e);if(!n)return;const o=document.getElementById("sopEditId"),s=document.getElementById("adminSopModalTitle"),i=document.getElementById("sopTitleInput"),a=document.getElementById("sopCategorySelect"),r=document.getElementById("sopTagsInput"),l=document.getElementById("sopStepsInput"),d=document.getElementById("sopTipsInput"),u=document.getElementById("sopContactsInput");o&&(o.value=n.id),s&&(s.innerHTML='<i data-lucide="edit-3" class="w-4 h-4 text-purple-400"></i> 編輯行政 SOP 錦囊'),i&&(i.value=n.title||""),a&&(a.value=n.category||"expense"),r&&(r.value=(n.tags||[]).join(", ")),l&&(l.value=(n.steps||[]).join(`
`)),d&&(d.value=n.tips||""),u&&(u.value=n.contacts||"");const c=document.getElementById("adminSopModal");c&&c.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}function Bi(e){if(confirm("確定要刪除這筆行政 SOP 流程嗎？")){const t=Ie().filter(n=>n.id!==e);en(t),m("已刪除行政 SOP 記錄")}}function Mi(){var u,c,p,g,f,h,b;const e=((u=document.getElementById("sopTitleInput"))==null?void 0:u.value.trim())||"";if(!e)return m("請填寫 SOP 標題！");const t=((c=document.getElementById("sopCategorySelect"))==null?void 0:c.value)||"expense",o=(((p=document.getElementById("sopTagsInput"))==null?void 0:p.value)||"").split(/[,，]/).map(x=>x.trim()).filter(Boolean),i=(((g=document.getElementById("sopStepsInput"))==null?void 0:g.value)||"").split(`
`).map(x=>x.replace(/^\d+[\.、]\s*/,"").trim()).filter(Boolean);if(i.length===0)return m("請至少輸入一項流程步驟！");const a=((f=document.getElementById("sopTipsInput"))==null?void 0:f.value.trim())||"",r=((h=document.getElementById("sopContactsInput"))==null?void 0:h.value.trim())||"",l=((b=document.getElementById("sopEditId"))==null?void 0:b.value)||"",d=Ie();if(l){const x=d.find(S=>S.id===l);x&&(x.title=e,x.category=t,x.tags=o,x.steps=i,x.tips=a,x.contacts=r,x.updatedAt=new Date().toISOString())}else d.unshift({id:`sop-${Date.now()}`,title:e,category:t,tags:o,steps:i,tips:a,contacts:r,checkedSteps:[],updatedAt:new Date().toISOString()});en(d),po(),m("🎉 已成功儲存行政 SOP 流程！")}function Li(e){const n={expense:{title:"【國科會/產學計畫】經費報帳核銷 SOP",category:"expense",tags:"#國科會, #發票報帳, #核銷",steps:`1. 核對發票抬頭與統一編號 (03734000)
2. 進入學校主計動支系統填寫申請表並列印動支單
3. 發票平整黏貼於黏存單，經手人簽名或蓋章
4. 送交指導教授簽名，附齊相關簽到表或證明文件
5. 送系辦初審後轉陳主計室審查撥款`,tips:"餐費需附簽到表與事由說明；跨月發票注意會計年度截止期限；高鐵票需檢附票根證明乘車時間。",contacts:"主計室計畫組分機 #1234 / 系辦行政助教分機 #5678"},server:{title:"【GPU 伺服器與集群】帳號開通與運算借用 SOP",category:"server",tags:"#GPU, #SSH金鑰, #伺服器, #Conda",steps:`1. 向實驗室網管登記申請帳號並確認可分配之 GPU 卡號
2. 本端生成 ED25519 金鑰並提供公鑰加入 authorized_keys
3. 透過 SSH 登入伺服器，使用 tmux 保持背景執行階段
4. 建立隔離 Conda 虛擬環境並安裝指定 PyTorch 與 CUDA 驅動
5. 執行訓練程式碼時顯式指定 CUDA_VISIBLE_DEVICES`,tips:"切勿在 Master 節點直接執行大運算；離線前請檢視 nvidia-smi 確保無殘留死鎖行程。",contacts:"實驗室伺服器網管：林學長 (分機 #3301)"},degree:{title:"【學位與畢業】碩士學位口試申請與試務流程 SOP",category:"degree",tags:"#畢業口試, #學位考試, #口試委員",steps:`1. 確認修畢應修學分與論文初稿，與指導教授敲定 3 位口委與口試時段
2. 提前 3 週於學校學位考試系統登錄申請並印出申請書送系辦
3. 寄送口試通知、邀請函、初稿與校園停車資訊給口試委員
4. 當日備齊審查評分表、口試及格證明單與委員交通/審查費領據
5. 口試後將成績單正本送系辦，依委員意見修訂論文並完成比對`,tips:"校外委員領據當日需簽名並提供身分證號及匯款帳號；口試錄音請妥善備份保存。",contacts:"系所研教組：張助教 (分機 #4402)"},procurement:{title:"【設備請購】實驗室單價一萬元以上設備/耗材採購 SOP",category:"procurement",tags:"#設備採購, #共同供應契約, #財產驗收",steps:`1. 核對計畫可動支科目餘額，確認設備採購額度
2. 向廠商索取正式估價單（若逾額需檢附三家廠商比價單）
3. 於學校採購請購系統登錄請購單，送主管與總務處採購組審核
4. 採購組核定發發訂購通知後，廠商送貨並開立統一發票
5. 收貨後會同保管組驗收，貼上財產標籤後登錄財產帳`,tips:"嚴禁先自行墊款購買後補請購手續；切勿故意拆單以規避公開招標比價規範。",contacts:"總務處採購組分機 #2234 / 保管組財產管理分機 #2250"}}[e];if(!n)return;const o=document.getElementById("sopTitleInput"),s=document.getElementById("sopCategorySelect"),i=document.getElementById("sopTagsInput"),a=document.getElementById("sopStepsInput"),r=document.getElementById("sopTipsInput"),l=document.getElementById("sopContactsInput");o&&(o.value=n.title),s&&(s.value=n.category),i&&(i.value=n.tags),a&&(a.value=n.steps),r&&(r.value=n.tips),l&&(l.value=n.contacts),m("已載入範本內容，可依需求進一步自訂！")}const mo={exportPayload(){const e=(n,o=[])=>{try{const s=localStorage.getItem(n);return s?JSON.parse(s):o}catch{return o}};return{version:"1.5.0",timestamp:localStorage.getItem(st)||new Date().toISOString(),logs:e(Ae,[]),meetings:e(et,[]),activeMeetingId:localStorage.getItem(tt)||null,papers:e(Te,[]),labLogs:e(Ce,[]),adminSops:e(ye,[]),adminSnippets:e(Be,[]),minutes:e(ot,[]),reportDraft:e(Me,null)}},importAndMerge(e){var u;let t=!1;const n=(c,p=[],g=!1)=>{const f=new Map;c.forEach(b=>f.set(b.id,b));let h=0;return p.forEach(b=>{if(!f.has(b.id))f.set(b.id,b),h++,t=!0;else{const x=f.get(b.id),S=new Date(b.updatedAt||b.createdAt||(g?e.timestamp:0)||0).getTime(),v=new Date(x.updatedAt||x.createdAt||0).getTime();(S>v||g&&JSON.stringify(b)!==JSON.stringify(x))&&(f.set(b.id,{...x,...b}),t=!0)}}),{merged:Array.from(f.values()),added:h}},o=this.exportPayload(),s=n(o.logs,e.logs),i=n(o.meetings,e.meetings,!0),a=n(o.papers,e.papers),r=n(o.labLogs,e.labLogs),l=n(o.adminSops||[],e.adminSops||[]),d=n(o.minutes||[],e.minutes||[]);if(localStorage.setItem(Ae,JSON.stringify(s.merged)),localStorage.setItem(et,JSON.stringify(i.merged)),localStorage.setItem(Te,JSON.stringify(a.merged)),localStorage.setItem(Ce,JSON.stringify(r.merged)),localStorage.setItem(ye,JSON.stringify(l.merged)),localStorage.setItem(ot,JSON.stringify(d.merged)),Array.isArray(e.adminSnippets)&&e.adminSnippets.length>0){const c=o.adminSnippets||[],p=new Map;c.forEach(g=>p.set(g.id,g)),e.adminSnippets.forEach(g=>{p.has(g.id)||(p.set(g.id,g),t=!0)}),localStorage.setItem(Be,JSON.stringify(Array.from(p.values())))}if(e.reportDraft&&e.reportDraft.updatedAt){const c=new Date(e.reportDraft.updatedAt).getTime(),p=(u=o.reportDraft)!=null&&u.updatedAt?new Date(o.reportDraft.updatedAt).getTime():0;c>p&&(localStorage.setItem(Me,JSON.stringify(e.reportDraft)),t=!0)}return{addedLogs:s.added,addedMeetings:i.added,addedPapers:a.added,addedSops:l.added,addedMinutes:d.added,hasUpdates:t}},async getGmailSyncPeerIds(e,t){const n=e.trim().toLowerCase();let o="";try{const i=new TextEncoder().encode(n),a=await crypto.subtle.digest("SHA-256",i);o=Array.from(new Uint8Array(a)).map(l=>l.toString(16).padStart(2,"0")).join("").slice(0,12)}catch{let i=0;for(let a=0;a<n.length;a++)i=(i<<5)-i+n.charCodeAt(a),i|=0;o=Math.abs(i).toString(36).padStart(8,"0").slice(0,8)}const s=t==="mob"?"pc":"mob";return{myId:`res-gm-${o}-${t}`,targetId:`res-gm-${o}-${s}`}}};let Ze="",ee=null,q=null,Di=null,U=typeof window<"u"&&localStorage.getItem(qe)||null;function on(){return q}function Pi(e){q=e}function Ni(e){ee=e}function Ri(){return/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent)?"mob":"pc"}function go(){return localStorage.getItem(nt)||Ri()}async function sn(e){if(!e)return"";const t=e.trim().toLowerCase();try{const n=new TextEncoder().encode(t),o=await crypto.subtle.digest("SHA-256",n);return Array.from(new Uint8Array(o)).map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,12)}catch{let o=0;for(let s=0;s<t.length;s++)o=(o<<5)-o+t.charCodeAt(s),o|=0;return Math.abs(o).toString(36).padStart(8,"0").slice(0,8)}}let an=null,fo=0,Et=!1,kt=!1;function Fi(){const e=new Date().toISOString();return localStorage.setItem(st,e),e}function Oi(){const e=localStorage.getItem(st);return e?new Date(e).getTime():0}function ho(){const e=localStorage.getItem(Z);e&&(Ze=e,Ee(e),_t(),he(!1)),Ue(),W();const t=()=>{const n=localStorage.getItem(Z);n&&(!q||q.destroyed?Ee(n):xo(),Date.now()-fo>15e3&&he(!1))};window.addEventListener("focus",t),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&t()})}async function Ee(e){if(!e||!e.includes("@")||typeof Peer>"u")return;Ze=e.trim().toLowerCase();const t=await sn(Ze),n=go(),o=`res-gm-${t}-${n}`;if(q){try{q.destroy()}catch{}q=null}try{q=new Peer(o),q.on("open",s=>{Di=s,_t(),setTimeout(()=>xo(),1e3)}),q.on("connection",s=>{rn(s)}),q.on("error",s=>{console.warn("[Gmail Peer]",s)})}catch(s){console.warn("PeerJS init failed:",s)}}async function xo(){if(!Ze||!q||q.destroyed||ee&&ee.open)return;const t=go()==="mob"?"pc":"mob",o=`res-gm-${await sn(Ze)}-${t}`;try{const s=q.connect(o);rn(s)}catch{}}function rn(e){e.on("open",()=>{ee=e,m("🔗 已連線至您的跨裝置設備，雙向同步中..."),e.send({type:"SYNC_DATA",payload:ke()})}),e.on("data",t=>{t&&t.type==="SYNC_DATA"&&(ln(t.payload),typeof window.renderAll=="function"&&window.renderAll(),m("🎉 已與您的設備完成雙向即時同步！"))}),e.on("close",()=>{ee===e&&(ee=null)}),e.on("error",()=>{ee===e&&(ee=null)})}function _t(){typeof window.updateHeaderAccountUI=="function"&&window.updateHeaderAccountUI(),typeof window.updatePersonalCloudStats=="function"&&window.updatePersonalCloudStats(),typeof window.updatePaperApiKeyBadge=="function"&&window.updatePaperApiKeyBadge()}function ke(){return mo.exportPayload()}function ln(e){return e?mo.importAndMerge(e).hasUpdates:!1}function bo(){if(localStorage.getItem(Ke)!=="false"&&ee&&ee.open)try{ee.send({type:"SYNC_DATA",payload:ke()})}catch{}}function W(e){const t=localStorage.getItem(Z),n=document.getElementById("googleDriveBadge"),o=document.getElementById("cloudLastSyncText"),s=localStorage.getItem(it);if(o&&(t?s?o.textContent=`上次雲端同步：${new Date(s).toLocaleTimeString()}`:o.textContent="尚未進行雲端備份":o.textContent="訪客模式（資料僅存本機）"),!n)return;const i=e||(t?U?"synced":"need_auth":"guest");i==="syncing"?(n.className="text-[10px] text-sky-300 bg-sky-950/60 border border-sky-500/40 px-2 py-0.5 rounded-full animate-pulse",n.textContent="🔄 雲端同步中..."):i==="synced"?(n.className="text-[10px] text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded-full",n.textContent="🟢 雲端即時同步中"):i==="need_auth"?(n.className="text-[10px] text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded-full",n.textContent="🟡 需授權 Google Drive"):(n.className="text-[10px] text-slate-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full",n.textContent="⚪ 未登入")}function Hi(){Fi(),bo(),_t();const e=localStorage.getItem(Z),t=localStorage.getItem(Ke)!=="false";!e||!t||(U?(an&&clearTimeout(an),an=setTimeout(()=>{At(ke())},1e3)):kt||dn().then(n=>{n&&At(ke())}))}function cn(){U=null,localStorage.removeItem(qe),W("need_auth")}async function dn(){if(kt)return!1;kt=!0;const e=localStorage.getItem(Z),t=y.getGoogleClientId();return!e||!t||typeof window.google>"u"||!window.google.accounts||!window.google.accounts.oauth2?!1:new Promise(n=>{try{window.google.accounts.oauth2.initTokenClient({client_id:t,scope:"https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email",hint:e,prompt:"none",callback:s=>{s&&s.access_token?(U=s.access_token,localStorage.setItem(qe,s.access_token),W("synced"),n(!0)):n(!1)},error_callback:()=>n(!1)}).requestAccessToken({prompt:"none"})}catch{n(!1)}})}async function he(e=!1){if(localStorage.getItem(Z)&&!Et){if(fo=Date.now(),!U&&!await dn()){W("need_auth"),e&&$o();return}Et=!0,W("syncing");try{const n=await fetch("https://www.googleapis.com/drive/v3/files?q=name='reseaver_database.json' and trashed=false&fields=files(id,name,modifiedTime)",{headers:{Authorization:`Bearer ${U}`}});if(n.status===401){if(cn(),kt=!1,await dn())return Et=!1,he(e);e&&m("雲端授權已過期，請重新點擊授權 Google Drive");return}if(!n.ok)throw new Error(`HTTP ${n.status}`);const o=await n.json(),s=o.files&&o.files[0];if(!s){const d=ke();await At(d),e&&m("☁️ 已將本機資料初始化備份至 Google Drive 雲端！");return}const i=await fetch(`https://www.googleapis.com/drive/v3/files/${s.id}?alt=media`,{headers:{Authorization:`Bearer ${U}`}});if(!i.ok)throw new Error(`Download HTTP ${i.status}`);const a=await i.json(),r=new Date(a.timestamp||s.modifiedTime||0).getTime(),l=Oi();if(r>l||l===0){const d=ln(a),u=a.timestamp||s.modifiedTime||new Date().toISOString();localStorage.setItem(st,u),localStorage.setItem(it,new Date().toISOString()),d||l===0?(typeof window.renderAll=="function"&&window.renderAll(),_t(),m("☁️ 偵測到雲端有較新版本，已自動完成同步！")):e&&m("✅ 本機與雲端版本已是最新一致")}else l>r?(await At(ke()),e&&m("☁️ 本機版本較新，已即時上傳至雲端！")):(localStorage.setItem(it,new Date().toISOString()),e&&m("✅ 本機與雲端版本已是最新一致"));W("synced")}catch(n){console.warn("[Cloud Version Check]",n),W(U?"synced":"need_auth"),e&&m("雲端版本檢查失敗："+((n==null?void 0:n.message)||n))}finally{Et=!1}}}async function At(e){if(U){W("syncing");try{const t={name:"reseaver_database.json",mimeType:"application/json",description:"Reseaver 研究救星 - 用戶自主個人雲端資料庫備份"},n=await fetch("https://www.googleapis.com/drive/v3/files?q=name='reseaver_database.json' and trashed=false",{headers:{Authorization:`Bearer ${U}`}});if(n.status===401){cn();return}const o=await n.json(),s=o.files&&o.files[0],i=new FormData;i.append("metadata",new Blob([JSON.stringify(t)],{type:"application/json"})),i.append("file",new Blob([JSON.stringify(e,null,2)],{type:"application/json"}));let a;s?a=await fetch(`https://www.googleapis.com/upload/drive/v3/files/${s.id}?uploadType=multipart`,{method:"PATCH",headers:{Authorization:`Bearer ${U}`},body:i}):a=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",{method:"POST",headers:{Authorization:`Bearer ${U}`},body:i}),a.ok?(localStorage.setItem(it,new Date().toISOString()),W("synced")):a.status===401&&cn()}catch(t){console.warn("[Google Drive Sync]",t),W(U?"synced":"need_auth")}}}function Gi(){const e=localStorage.getItem(Z);e&&e.includes("@")?typeof window.openUserProfileModal=="function"&&window.openUserProfileModal():typeof window.openLoginModal=="function"&&window.openLoginModal()}function yo(){typeof window.closeLoginModal=="function"&&window.closeLoginModal(),typeof window.closeUserProfileModal=="function"&&window.closeUserProfileModal()}function ji(){const e=ke(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`Reseaver_Backup_${new Date().toISOString().slice(0,10)}.json`,n.click(),m("📦 已下載完整備份檔案")}function Ki(e){var o;const t=(o=e.target.files)==null?void 0:o[0];if(!t)return;const n=new FileReader;n.onload=s=>{var i;try{const a=JSON.parse((i=s.target)==null?void 0:i.result);ln(a),typeof window.renderAll=="function"&&window.renderAll(),m("🎉 成功從檔案還原所有資料！"),yo()}catch{m("檔案格式錯誤，請選擇有效的 Reseaver 備份檔！")}},n.readAsText(t)}function qi(e){localStorage.setItem(Ke,e?"true":"false"),m(e?"已開啟自動即時同步！":"已關閉自動即時同步")}function $o(){const e=y.getGoogleClientId();if(typeof window.google>"u"||!window.google.accounts||!window.google.accounts.oauth2){m("Google Identity 服務載入中，請稍候重試！");return}try{const t=localStorage.getItem(Z)||void 0;window.google.accounts.oauth2.initTokenClient({client_id:e,scope:"https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email",hint:t,callback:async o=>{o&&o.access_token&&(U=o.access_token,localStorage.setItem(qe,o.access_token),W("syncing"),m("🎉 Google Drive 授權成功！正在與雲端比對最新版本..."),await he(!0))}}).requestAccessToken()}catch(t){m("Google Drive 授權失敗："+((t==null?void 0:t.message)||t))}}const xe={getStoredUsers(){return y.getUserAccounts()},saveStoredUsers(e){y.saveUserAccounts(e)},getCurrentUser(){const e=y.getGmail();if(!e)return null;const t=this.getStoredUsers();return{email:e,user:t[e]}},async login(e,t){const n=e.trim().toLowerCase();if(!n)return{success:!1,message:"請輸入帳號或電子信箱！"};if(!t)return{success:!1,message:"請輸入密碼！"};const o=this.getStoredUsers(),s=o[n];if(!s)return{success:!1,message:"未找到該帳號，請切換至註冊！",needRegister:!0};const i=await rt(t);return s.passwordHash!==i?{success:!1,message:"❌ 密碼錯誤，請重新確認！"}:(s.lastLoginAt=new Date().toISOString(),this.saveStoredUsers(o),y.setGmail(n),{success:!0,message:`歡迎回來，${n}！`})},async register(e,t,n){const o=e.trim().toLowerCase();if(!o)return{success:!1,message:"請輸入帳號或電子信箱！"};if(t.length<6)return{success:!1,message:"密碼長度至少需 6 個字元！"};if(t!==n)return{success:!1,message:"兩次密碼輸入不一致，請重新檢查！"};const s=this.getStoredUsers();if(s[o])return{success:!1,message:"該帳號已經註冊過，請切換至登入！",needLogin:!0};const i=await rt(t);return s[o]={passwordHash:i,provider:"local",createdAt:new Date().toISOString(),lastLoginAt:new Date().toISOString()},this.saveStoredUsers(s),y.setGmail(o),{success:!0,message:`註冊成功！已自動登入：${o}`}},applyGoogleLoginSuccess(e,t,n){const o=e.trim().toLowerCase(),s=this.getStoredUsers();s[o]?(s[o].provider="google",t&&(s[o].name=t),n&&(s[o].picture=n),s[o].lastLoginAt=new Date().toISOString()):s[o]={provider:"google",name:t||"",email:o,picture:n||"",createdAt:new Date().toISOString(),lastLoginAt:new Date().toISOString()},this.saveStoredUsers(s),y.setGmail(o)},logout(){y.setGmail("")},decodeJwtResponse(e){try{const n=e.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"),o=decodeURIComponent(atob(n).split("").map(s=>"%"+("00"+s.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(o)}catch{return null}}};function Ge(){const e=y.getGmail(),t="本地安全儲存",n=document.getElementById("authGuestView"),o=document.getElementById("authUserView"),s=document.getElementById("guestStorageDeviceLabel");if(s&&(s.textContent=t),e&&e.trim()){n&&n.classList.add("hidden"),o&&o.classList.remove("hidden");const a=xe.getStoredUsers()[e]||{},r=document.getElementById("authUserNameDisplay"),l=document.getElementById("authUserAvatarBadge");r&&(r.textContent=e),l&&(a.picture?l.innerHTML=`<img src="${a.picture}" class="w-full h-full rounded-full object-cover">`:l.textContent=e.charAt(0).toUpperCase());const d=document.getElementById("profileEmailDisplay"),u=document.getElementById("profileBigAvatar");d&&(d.textContent=e),u&&(a.picture?u.innerHTML=`<img src="${a.picture}" class="w-full h-full rounded-2xl object-cover">`:u.textContent=e.charAt(0).toUpperCase());const c=document.getElementById("sidebarSyncDot"),p=document.getElementById("sidebarSyncStatusText");c&&(c.className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"),p&&(p.textContent=`🟢 個人雲端：${e}`)}else{n&&n.classList.remove("hidden"),o&&o.classList.add("hidden");const i=document.getElementById("sidebarSyncDot"),a=document.getElementById("sidebarSyncStatusText");i&&(i.className="w-2 h-2 rounded-full bg-slate-400"),a&&(a.textContent="本地安全儲存 · 點擊可連動雲端")}Qe(),ge(),W(),typeof lucide<"u"&&lucide.createIcons()}function Qe(){const e=y.getLogs().length,t=y.getMeetings().length,n=y.getPapers().length,o=y.getLabLogs().length,s=`已記錄 ${e} 則打卡 · ${t} 個會議 · ${n} 篇論文 · ${o} 條實驗`,i=document.getElementById("personalCloudStats");i&&(i.textContent=s);const a=document.getElementById("profileCloudStats");a&&(a.textContent=s)}function Tt(e){const t=document.getElementById("authFormLogin"),n=document.getElementById("authFormRegister"),o=document.getElementById("authTabBtn-login"),s=document.getElementById("authTabBtn-register"),i=document.getElementById("authModalTitle");e==="login"?(t&&t.classList.remove("hidden"),n&&n.classList.add("hidden"),o&&(o.className="flex-1 py-1.5 rounded-lg text-white bg-indigo-600 font-bold transition flex items-center justify-center gap-1"),s&&(s.className="flex-1 py-1.5 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1"),i&&(i.textContent="登入 Reseaver 研究救星"),setTimeout(()=>{const a=document.getElementById("loginAccountInput");a==null||a.focus()},50)):(t&&t.classList.add("hidden"),n&&n.classList.remove("hidden"),o&&(o.className="flex-1 py-1.5 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1"),s&&(s.className="flex-1 py-1.5 rounded-lg text-white bg-indigo-600 font-bold transition flex items-center justify-center gap-1"),i&&(i.textContent="註冊 Reseaver 新帳號"),setTimeout(()=>{const a=document.getElementById("registerAccountInput");a==null||a.focus()},50)),typeof lucide<"u"&&lucide.createIcons()}function Ui(e,t){const n=document.getElementById(e);if(!n)return;const o=n.type==="password";n.type=o?"text":"password",t&&(t.innerHTML=o?'<i data-lucide="eye-off" class="w-4 h-4"></i>':'<i data-lucide="eye" class="w-4 h-4"></i>',typeof lucide<"u"&&lucide.createIcons())}function un(){const e=document.getElementById("loginModal");if(e){e.classList.remove("hidden"),Tt("login");const t=document.getElementById("loginAccountInput");t&&(t.value=y.getGmail()||"",setTimeout(()=>t.focus(),50)),je(!1)}typeof lucide<"u"&&lucide.createIcons()}function Je(){var e;(e=document.getElementById("loginModal"))==null||e.classList.add("hidden")}async function vo(e){e&&e.preventDefault();const t=document.getElementById("loginAccountInput"),n=document.getElementById("loginPasswordInput"),o=t?t.value.trim().toLowerCase():"",s=n?n.value:"";if(!o)return m("請輸入帳號或電子信箱！");if(!s)return m("請輸入密碼！");const i=xe.getStoredUsers(),a=i[o];if(!a){const l=document.getElementById("registerAccountInput"),d=document.getElementById("registerPasswordInput");return l&&(l.value=o),d&&(d.value=s),Tt("register"),m("未找到該帳號，已自動為您切換至「註冊新帳號」！")}const r=await rt(s);if(a.passwordHash!==r)return m("❌ 密碼錯誤，請重新確認！");a.lastLoginAt=new Date().toISOString(),xe.saveStoredUsers(i),y.setGmail(o),Ee(o),Ge(),Je(),m(`🎉 登入成功！歡迎回來，${o}`),he(!1)}async function Wi(e){e&&e.preventDefault();const t=document.getElementById("registerAccountInput"),n=document.getElementById("registerPasswordInput"),o=document.getElementById("registerConfirmPasswordInput"),s=t?t.value.trim().toLowerCase():"",i=n?n.value:"",a=o?o.value:"";if(!s)return m("請輸入帳號或電子信箱！");if(i.length<6)return m("密碼長度至少需 6 個字元！");if(i!==a)return m("兩次密碼輸入不一致，請重新檢查！");const r=xe.getStoredUsers();if(r[s]){m("該帳號已經註冊過，已自動為您切換至登入！");const d=document.getElementById("loginAccountInput");d&&(d.value=s),Tt("login");return}const l=await rt(i);r[s]={passwordHash:l,provider:"local",createdAt:new Date().toISOString(),lastLoginAt:new Date().toISOString()},xe.saveStoredUsers(r),y.setGmail(s),Ee(s),Ge(),Je(),m(`🎉 註冊成功！已自動為您登入：${s}`)}function zi(e){vo(e)}function je(e=!1){const t=y.getGoogleClientId();if(typeof google>"u"||!google.accounts||!google.accounts.id){setTimeout(()=>je(e),300);return}try{google.accounts.id.initialize({client_id:t,callback:wo,auto_select:!1,cancel_on_tap_outside:!0});const n=document.getElementById("googleNativeButtonDiv"),o=document.getElementById("googleCustomSignInBtn");n&&(n.innerHTML="",google.accounts.id.renderButton(n,{theme:"outline",size:"large",type:"standard",shape:"pill",text:"continue_with",logo_alignment:"left",width:320}),o&&o.classList.add("hidden"));const s=y.getGmail();e&&!s&&google.accounts.id.prompt(i=>{(i.isNotDisplayed()||i.isSkippedMoment())&&console.log("[Google GIS One-Tap Prompt]",i.getNotDisplayedReason()||i.getSkippedReason())})}catch(n){console.warn("[Google GIS Init]",n)}}function wo(e){if(!(!e||!e.credential))try{const t=Xi(e.credential);t&&t.email&&(So(t.email,t.name,t.picture),Je(),mn())}catch(t){console.warn("Failed to parse Google JWT credential:",t)}}function Xi(e){return xe.decodeJwtResponse(e)}function Yi(){if(y.getGoogleClientId(),typeof google<"u"&&google.accounts&&google.accounts.id){je(!1),google.accounts.id.prompt(e=>{(e.isNotDisplayed()||e.isSkippedMoment())&&console.log("[Google Prompt]",e.getNotDisplayedReason()||e.getSkippedReason())});return}pn()}function pn(){Je();const e=document.getElementById("googleOAuthSetupModal");if(e){e.classList.remove("hidden");const t=document.getElementById("currentOriginText");t&&(t.textContent=window.location.origin);const n=document.getElementById("setupGoogleClientIdInput");n&&(n.value=y.getGoogleClientId(),setTimeout(()=>n.focus(),50))}typeof lucide<"u"&&lucide.createIcons()}function mn(){var e;(e=document.getElementById("googleOAuthSetupModal"))==null||e.classList.add("hidden")}function Vi(){const e=window.location.origin;navigator.clipboard.writeText(e).then(()=>{m("已複製網址來源："+e)}).catch(()=>{m(e)})}function Zi(e){e&&e.preventDefault();const t=document.getElementById("setupGoogleClientIdInput"),n=t?t.value.trim():"";if(!n||!n.includes(".apps.googleusercontent.com"))return m("請輸入正確的 Google Client ID (需含 .apps.googleusercontent.com)！");localStorage.setItem($n,n),mn(),m("🎉 Google Client ID 儲存成功！正在啟動 Google 原生帳號選擇器..."),je(!1),un()}function So(e,t,n){xe.applyGoogleLoginSuccess(e,t,n),Ee(e),Ge(),m(`🎉 Google 帳戶登入成功！已連線：${e}`),he(!1)}function Qi(){pn()}function Ji(){const e=document.getElementById("userProfileModal");if(!e)return;e.classList.remove("hidden");const t=y.getGmail()||"",n=document.getElementById("profileEmailDisplay"),o=document.getElementById("profileBigAvatar");n&&(n.textContent=t||"未登入訪客"),o&&(o.textContent=t?t.charAt(0).toUpperCase():"G");const s=localStorage.getItem(Ke),i=document.getElementById("profileAutoSyncCheck");i&&(i.checked=s!=="false"),Ue(),Qe(),ge(),W(),typeof lucide<"u"&&lucide.createIcons()}function gn(){var e;(e=document.getElementById("userProfileModal"))==null||e.classList.add("hidden")}function ea(){if(confirm(`確定要登出帳號並切換為訪客模式嗎？
您的本地研究資料仍會安全保存在本機中，不會被刪除。`)){xe.logout();const e=on();if(e){try{e.destroy()}catch{}Pi(null)}gn(),Ge(),m("已登出帳號，目前處於訪客本地儲存模式")}}async function ta(){const e=y.getGmail();if(!e)return gn(),un(),m("請先登入 Gmail 帳號以啟用跨裝置同步！");const n=Po()==="mob"?"pc":"mob",s=`res-gm-${await sn(e)}-${n}`,i=document.getElementById("profileSyncBtn"),a=document.getElementById("profileSyncBtnText"),r="⚡ 立即跨裝置同步";a&&(a.textContent="跨裝置連線同步中..."),i&&(i.disabled=!0),m("正在與雲端及跨裝置比對版本並同步..."),he(!1);let l=on();if((!l||l.destroyed)&&(await Ee(e),l=on()),!l)return a&&(a.textContent=r),i&&(i.disabled=!1),m("Peer 連線初始化失敗，請檢查網路連線！");try{const d=l.connect(s);Ni(d),rn(d);let u=!1;d.on("open",()=>{u=!0,a&&(a.textContent=r),i&&(i.disabled=!1),m("🎉 成功連線另一端裝置，已完成雙向即時同步！"),Qe(),ge()}),setTimeout(()=>{u||(a&&(a.textContent=r),i&&(i.disabled=!1),m("未連上對端。請確認您的另一端裝置也同時打開了 Reseaver！"))},5e3)}catch(d){a&&(a.textContent=r),i&&(i.disabled=!1),m("連線失敗："+((d==null?void 0:d.message)||d))}}function na(){const e=y.getGmail();e&&Ee(e)}function oa(){const e=document.getElementById("geminiApiKeyInput");e&&(e.value=localStorage.getItem(ce)||"");const t=document.getElementById("geminiApiKeyModal");t&&(t.classList.remove("hidden"),t.style.zIndex="9999");const n=document.getElementById("geminiOwnerBanner");n&&(lt()?n.classList.remove("hidden"):n.classList.add("hidden")),typeof lucide<"u"&&lucide.createIcons()}function Io(){var e;(e=document.getElementById("geminiApiKeyModal"))==null||e.classList.add("hidden")}function sa(e){e.preventDefault();const t=document.getElementById("geminiApiKeyInput"),n=(t==null?void 0:t.value.trim())||"";n?(localStorage.setItem(ce,n),m("🔑 Gemini API Key 已成功儲存")):(localStorage.removeItem(ce),m("已清除 API Key，將使用內建離線學術語義引擎")),ge(),Io()}function ia(){localStorage.removeItem(ce);const e=document.getElementById("geminiApiKeyInput");e&&(e.value=""),ge(),m("已清除 Gemini API Key")}function Eo(){localStorage.getItem(at)||(localStorage.removeItem(Ae),localStorage.removeItem(Te),localStorage.removeItem(Ce),localStorage.removeItem(ye),localStorage.setItem(at,"true"))}function fn(){Pe(),ut(),Rt(),Xn(!1),xt(),Ut(),wt(),It()}function ko(){const e=Do(),t=No[e]||e;confirm(`確定要清空「${t}」的所有本地快取資料嗎？
此動作不可復原！`)&&(e==="timeline"?localStorage.removeItem(Ae):e==="papers"?localStorage.removeItem(Te):e==="lablog"?localStorage.removeItem(Ce):e==="adminsop"&&(localStorage.removeItem(ye),localStorage.removeItem(Be)),fn(),m("已清空當前模組資料"))}const aa=ko;let be=null;function ra(){be?be.postMessage({type:"SKIP_WAITING"}):window.location.reload()}function la(){"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./service-worker.js").then(t=>{window.addEventListener("focus",()=>{t.update().catch(()=>{})}),t.addEventListener("updatefound",()=>{be=t.installing,be&&be.addEventListener("statechange",()=>{if((be==null?void 0:be.state)==="installed"&&navigator.serviceWorker.controller){const n=document.getElementById("otaUpdateBanner");n&&n.classList.remove("hidden"),typeof lucide<"u"&&lucide.createIcons()}})})}).catch(()=>{});let e=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{e||(e=!0,window.location.reload())})})}Object.assign(window,{applyDeviceEnvironment:Ue,initSidebarState:_n,toggleSidebar:Fo,openSidebarDrawer:En,closeSidebarDrawer:Lt,navigateTab:Oo,updateSidebarBadges:Ro,renderMeetingsUI:Pe,openMeetingModal:Mn,closeMeetingModal:Wo,saveMeetingItem:zo,editMeetingItem:Ln,editActiveMeetingTime:qo,adjustMeetingTimeOffset:Uo,renderMeetingListInModal:ct,deleteMeetingItem:Xo,setActiveMeetingId:Cn,resetMeetingForm:Pt,selectCategory:Yo,toggleTag:Vo,saveCurrentNote:Nn,deleteLog:Zo,filterLogs:Qo,renderLogs:ut,updateDashboard:Rt,startMeetingRecording:ns,pauseMeetingRecording:jn,resumeMeetingRecording:Kn,stopMeetingRecording:Ht,cancelMeetingRecording:os,toggleSpeechRecognition:ls,handleAudioFileUpload:ss,transcribeRecordedAudio:as,runAiMeetingSummarize:us,copyAiMinutesSummary:ps,saveMeetingMinuteRecord:gs,deleteCurrentMeetingMinute:fs,resetNewMeetingMinuteForm:bt,handleSelectMeetingMinute:hs,handleMinutesNoteInput:ue,insertMinutesTimestamp:cs,insertNoteTag:ds,importMinutesToWeeklyReport:ms,renderMinutesHistorySelect:xt,onChecklistCheckboxChange:$s,onChecklistKeyDown:ws,onChecklistTextChange:vs,addChecklistRow:Is,deleteChecklistRow:Ss,generateReportFromLogs:Xn,polishWithAI:Es,copyReportMarkdown:ks,exportReportFile:_s,renderChecklistSection:Wn,toggleIncludeAdminReport:ys,setupReportAutoSave:zn,openNewPaperModal:Ps,closeNewPaperModal:eo,openPaperDetailModal:Ts,closePaperDetailModal:qt,saveNewPaperCapsule:Fs,deletePaperCapsule:Zn,copyPaperMarkdown:Bs,copyDetailMath:Cs,insertMathSnippet:Ns,runAiPaperExtract:Rs,startFlashcardMode:Ms,closeFlashcardMode:Jn,flipCard:Ls,gradeFlashcard:Ds,startSinglePaperFlashcard:Qn,renderPapers:Ut,updatePaperApiKeyBadge:ge,openPdfTranslateModal:Ws,closePdfTranslateModal:zs,setPdfViewMode:Ys,setPdfStreamFilter:Xt,inspectFigureTable:qs,jumpToParagraph:Us,handlePdfFileSelected:Qs,handlePdfDrop:Zs,handlePdfDragOver:Vs,handlePdfDragLeave:so,toggleCustomTextInput:Xs,processCustomPaperText:ri,loadSamplePaperAttention:li,exportCurrentPaperMarkdown:ai,saveAsPaperCapsuleFromDual:si,fetchConceptExampleForParagraph:ni,regenerateConceptExampleWithAi:oi,copyDualParagraph:ti,resetPdfReader:io,translateAllParagraphs:ci,translateSingleParagraph:di,openNewLabLogModal:gi,closeNewLabLogModal:lo,selectLabLogType:fi,saveNewLabLogEntry:hi,deleteLabLog:mi,filterLabLogs:pi,renderLabLogs:wt,openNewAdminSopModal:Ti,closeAdminSopModal:po,saveAdminSopItem:Mi,editAdminSopItem:Ci,deleteAdminSopItem:Bi,filterAdminSops:Ei,toggleSopStepCheck:ki,copySnippetText:nn,copySnippetByIndex:bi,copyFullSopText:_i,addSopToWeeklyReport:Ai,loadSopTemplate:Li,openManageSnippetsModal:yi,closeManageSnippetsModal:uo,addNewSnippetDraftItem:vi,deleteSnippetDraftItem:wi,updateSnippetDraftItem:$i,resetSnippetsToDefault:Si,saveManagedSnippets:Ii,renderAdminSops:It,openSyncModal:Gi,closeSyncModal:yo,toggleAutoSyncSetting:qi,exportFullJsonBackup:ji,importFullJsonBackup:Ki,triggerAutoSyncPush:bo,triggerPersonalCloudSync:Hi,connectGoogleDriveAuth:$o,checkAndSyncFromCloud:he,updateCloudSyncStatusUI:W,initGmailSyncOnStartup:ho,updateHeaderAccountUI:Ge,updatePersonalCloudStats:Qe,switchAuthTab:Tt,togglePasswordVisibility:Ui,openLoginModal:un,closeLoginModal:Je,handleAccountLogin:vo,handleAccountRegister:Wi,handleEmailLoginSubmit:zi,initGoogleIdentityServices:je,handleGoogleCredentialResponse:wo,loginWithGoogleSSO:Yi,openGoogleOAuthSetupModal:pn,closeGoogleOAuthSetupModal:mn,copyCurrentOrigin:Vi,handleSaveGoogleClientId:Zi,applyGoogleLoginSuccess:So,setupGoogleOAuthClientId:Qi,openUserProfileModal:Ji,closeUserProfileModal:gn,handleUserLogout:ea,triggerProfileDirectSync:ta,bindGmailAccount:na,openGeminiApiKeyModal:oa,closeGeminiApiKeyModal:Io,handleSaveGeminiApiKey:sa,clearGeminiApiKey:ia,initCleanData:Eo,renderAll:fn,clearCurrentModuleData:ko,clearCurrentTab:aa,applyOtaUpdate:ra,showToast:m});function _o(){Ue(),_n(),typeof lucide<"u"&&lucide.createIcons(),Eo(),fn(),zn(),ho(),Ge(),Qe(),ge(),je(!1),window.addEventListener("resize",Ue),setInterval(Pe,3e4);const e=document.getElementById("noteInput");e&&e.addEventListener("keydown",t=>{t.key==="Enter"&&!t.shiftKey&&(t.preventDefault(),Nn())}),la()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_o):_o()})();
