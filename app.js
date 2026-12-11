import {exportChart} from './lib/chart-export.js';
import { feedbackUrl } from './lib/navigation.js';
import { nearbyEvidenceIds } from './lib/chart-interactions.js';
import { orderedNews, renderNewsSidebar } from './lib/news.js';
import { applyLanguage, getLanguage, setLanguage, preferredLanguage, translateText } from './lib/i18n.js';
import { monitorData } from './lib/monitor-data.js';
import { buildTrackSeries } from './lib/monitor-series.js';
import { monitorCardData, monitorPoint, editorialCard, pointCardHtml, installPointHover } from './lib/point-card.js';
import { downloadMonitorPackage } from './lib/monitor-export.js';
import { tracks, measurements, sourceCatalog, editorialStatus, studies } from './data/evidence.js';
import { trackMilestones, trustContext } from './data/track-milestones.js';
import { renderOverview, renderMilestoneLinks, renderOverviewMilestoneStrip, visibleHistory, visibleAnchors } from './lib/overview.js';
import { renderLatestDataPoints } from './lib/latest-points.js';
import { findShareItem, shareMetaForItem, shareUrlFor } from './lib/share.js';
import { appRootUrl, isSharePath, shareAddressPath } from './lib/address.js';
import newsData from './data/news.json' with { type: 'json' };
import { renderPreviewSection, renderStudyButtons, renderTrackSection, renderSourceIndex, resetAbbreviations } from './lib/published-page.js';
import { updatedMarkup } from './lib/site-meta.js';
import { filterMeasurements, latestByModel, escapeHtml as e } from './lib/selectors.js';
import { renderTaskHorizonSection, horizonCard, renderAeciReadoutHtml } from './lib/task-horizon.js';

const dashboardNews = orderedNews(newsData.items);
const $=selector=>document.querySelector(selector);
const shell=$('#top'),content=$('#content'),dialog=$('#detail-dialog');
let preferenceStorage;try{preferenceStorage=window.localStorage;}catch{}
setLanguage(preferredLanguage(location.search,preferenceStorage));
document.documentElement.lang=getLanguage();
const today=new Date().toISOString().slice(0,10);
const sharedCutoff=new URLSearchParams(location.search).get('cutoff');
const initialCutoff=/^\d{4}-\d{2}-\d{2}$/.test(sharedCutoff||'')&&Number.isFinite(Date.parse(sharedCutoff+'T00:00:00Z'))&&new Date(sharedCutoff+'T00:00:00Z').toISOString().slice(0,10)===sharedCutoff&&sharedCutoff>='1950-01-01'&&sharedCutoff<='2030-12-31'?sharedCutoff:today;
const state={cutoff:initialCutoff,model:'',zoomedChart:null,ranges:{},taskHorizon:{threshold:'both',suite:'all',range:'all',showTrend:false,aeci:186,aeciOpen:false,tableOpen:false}};
const dates=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const numbers=new Intl.NumberFormat('en-GB',{maximumFractionDigits:2});
const date=value=>dates.format(new Date(value+'T00:00:00Z'));
const score=row=>numbers.format(row.score)+(tracks.find(track=>track.id===row.trackId).unit==='%'?'%':' pts');
const system=row=>row.trackId==='assistance'?row.system:row.model;

const introViewport=window.matchMedia('(min-width: 861px)');
const introduction=$('.about-monitor');
introduction.open=introViewport.matches;
introViewport.addEventListener('change',event=>{introduction.open=event.matches;});
function rows(){return filterMeasurements(measurements,{cutoff:state.cutoff}).filter(row=>!state.model||row.model===state.model);}
function announce(text){$('#live-status').textContent=text;}
function setHeadMeta(attr,key,value){
  let el=document.head.querySelector(`meta[${attr}="${key}"]`);
  if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el);}
  el.setAttribute('content',value);
}
const defaultShareMeta={
  type:document.head.querySelector('meta[property="og:type"]')?.getAttribute('content')||'website',
  title:document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')||'Digital Health & AI in Medicine | Gilles Penning',
  description:document.head.querySelector('meta[property="og:description"]')?.getAttribute('content')||'',
  url:document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')||location.href,
  image:document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')||new URL('./og-image.png',appRootUrl(location.href)).href
};
function syncCardShareMeta(id){
  const item=id?findShareItem(id,monitorData,newsData.items):null;
  if(!item){
    setHeadMeta('property','og:type',defaultShareMeta.type);
    setHeadMeta('property','og:title',defaultShareMeta.title);
    setHeadMeta('property','og:description',defaultShareMeta.description);
    setHeadMeta('property','og:url',defaultShareMeta.url);
    setHeadMeta('property','og:image',defaultShareMeta.image);
    setHeadMeta('name','twitter:title',defaultShareMeta.title);
    setHeadMeta('name','twitter:description',defaultShareMeta.description);
    setHeadMeta('name','twitter:image',defaultShareMeta.image);
    return;
  }
  const meta=shareMetaForItem(item,appRootUrl(location.href));
  setHeadMeta('property','og:type','article');
  setHeadMeta('property','og:title',meta.title);
  setHeadMeta('property','og:description',meta.description);
  setHeadMeta('property','og:url',meta.url);
  setHeadMeta('property','og:image',meta.imageUrl);
  setHeadMeta('name','twitter:title',meta.title);
  setHeadMeta('name','twitter:description',meta.description);
  setHeadMeta('name','twitter:image',meta.imageUrl);
}
function highlightCard(id){
  shell.querySelectorAll('.is-selected').forEach(el=>{el.classList.remove('is-selected');el.removeAttribute('aria-current');});
  if(!id)return;
  const attrs=['data-monitor-point','data-monitor-cluster','data-point-id','data-overview-point','data-overview-cluster','data-track-milestone','data-study-id','data-history-id','data-observation-id','data-latest-card','data-horizon-point','data-horizon-cluster','data-horizon-id'];
  shell.querySelectorAll(attrs.map(a=>'['+a+']').join(',')).forEach(el=>{
    if(attrs.some(a=>(el.getAttribute(a)||'').split(',').includes(id))){el.classList.add('is-selected');if(el.matches('button,[role="button"]'))el.setAttribute('aria-current','true');if(el.closest('.milestone-reading'))el.closest('.milestone-reading').classList.add('is-selected');}
  });
}
function showEditorialCard(id){
  const card=editorialCard(id);if(!card)return;
  if(shell.querySelector('.linked-milestone-card'))closeLinkedMilestone();
  hover?.hide();$('#detail-body').innerHTML=pointCardHtml(card);if(!dialog.open)dialog.showModal();highlightCard(id);syncCardShareMeta(id);
}
function showHorizonPoint(id){
  const card=horizonCard(id,getLanguage());if(!card)return;
  if(shell.querySelector('.linked-milestone-card'))closeLinkedMilestone();
  hover?.hide();$('#detail-body').innerHTML=pointCardHtml(card);if(!dialog.open)dialog.showModal();highlightCard(id);syncCardShareMeta(null);
}
function syncHorizonOpenFlags(){
  const el=$('#chart-autonomy-horizon');if(!el)return;
  state.taskHorizon.aeciOpen=Boolean(el.querySelector('.horizon-aeci-explorer')?.open);
  state.taskHorizon.tableOpen=Boolean(el.querySelector('.horizon-data-table')?.open);
}
function refreshTaskHorizon(){
  const el=$('#chart-autonomy-horizon');
  if(!el){render();return;}
  syncHorizonOpenFlags();
  el.outerHTML=renderTaskHorizonSection(state.cutoff,{...state.taskHorizon,zoomed:state.zoomedChart==='autonomy-horizon',lang:getLanguage()});
  syncZoomState();
}
function updateAeciValue(next){
  const val=Math.max(186,Math.min(300,Math.round(Number(next)||186)));
  state.taskHorizon.aeci=val;
  const el=$('#chart-autonomy-horizon');if(!el)return;
  const slider=el.querySelector('#aeci-scenario-slider');
  const out=el.querySelector('#aeci-slider-output');
  const readout=el.querySelector('#aeci-scenario-readout');
  if(slider){slider.value=String(val);slider.setAttribute('aria-valuenow',String(val));}
  if(out)out.textContent=String(val);
  if(readout)readout.innerHTML=renderAeciReadoutHtml(val,getLanguage());
  el.querySelectorAll('[data-aeci-preset]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.aeciPreset)===val)));
}
function showMeasurement(id){if(rows().some(item=>item.id===id))showEditorialCard(id);}
function showTrackMilestone(id){if([...trackMilestones,trustContext].some(item=>item.id===id&&item.date<=state.cutoff))showEditorialCard(id);}
function showLatestCard(id){showEditorialCard(id);}
/** Leaves the share address (or a milestone anchor) and returns the address bar to the app root. */
function resetAddress(){
  const rootPath=new URL(appRootUrl(location.href)).pathname,hash=location.hash.startsWith('#track-milestone-')?'':location.hash;
  if(location.pathname!==rootPath||hash!==location.hash)history.replaceState(null,'',rootPath+location.search+hash);
}
function closeLinkedMilestone({returnFocus=false}={}){
  linkedMilestoneObserver?.disconnect();linkedMilestoneObserver=null;
  const target=shell.querySelector('.is-linked-target');
  shell.querySelectorAll('.linked-milestone-card,.milestone-chart-marker,.milestone-callout').forEach(el=>el.remove());
  shell.querySelectorAll('.has-linked-milestone').forEach(el=>el.classList.remove('has-linked-milestone','is-linked-overlay'));
  target?.classList.remove('is-linked-target');
  highlightCard(null);syncCardShareMeta(null);
  resetAddress();
  if(returnFocus)target?.focus({preventScroll:true});
}
/** Month position of an ISO date on the chart's month axis (monthIndex = year*12 + month - 1). */
function monthPosition(date){const [y,m,d=1]=String(date).split('-').map(Number);return y*12+m-1+(d-1)/new Date(Date.UTC(y,m,0)).getUTCDate();}
/** Places the milestone marker inside the chart plot, the evidence card beside it (below it on phones) and a connector between them. */
function placeLinkedMilestone(visual,date){
  const svg=visual.querySelector('.monitor-chart-svg'),panel=visual.querySelector('.linked-milestone-card');if(!svg||!panel)return;
  visual.querySelectorAll('.milestone-chart-marker,.milestone-callout').forEach(el=>el.remove());
  const num=name=>Number(svg.dataset[name]),pos=monthPosition(date),start=num('xStart'),end=num('xEnd');
  const vb=svg.viewBox.baseVal,sr=svg.getBoundingClientRect(),vr=visual.getBoundingClientRect(),scale=sr.width/(vb.width||1);
  const phone=matchMedia('(max-width:600px)').matches;
  const inWindow=pos>=start&&pos<=end;
  visual.classList.toggle('is-linked-overlay',inWindow&&!phone);
  if(!inWindow){panel.style.left=panel.style.top=panel.style.width='';return;}
  const xv=num('plotLeft')+(pos-start)/(end-start||1)*(num('plotRight')-num('plotLeft'));
  const dotX=sr.left-vr.left+xv*scale,dotY=sr.top-vr.top+num('plotTop')*scale,floorY=sr.top-vr.top+num('plotFloor')*scale;
  const marker=document.createElement('div');marker.className='milestone-chart-marker';marker.setAttribute('aria-hidden','true');marker.innerHTML='<span class="milestone-chart-dot"></span>';
  marker.style.left=dotX+'px';marker.style.top=dotY+'px';marker.style.height=Math.max(0,floorY-dotY)+'px';
  const callout=document.createElement('div');callout.className='milestone-callout';callout.setAttribute('aria-hidden','true');
  visual.append(marker,callout);
  if(phone){
    panel.style.left=panel.style.top=panel.style.width='';
    const cardTop=panel.getBoundingClientRect().top-vr.top;
    callout.classList.add('is-vertical');callout.style.left=dotX+'px';callout.style.top=floorY+'px';callout.style.height=Math.max(0,cardTop-floorY)+'px';
    return;
  }
  const gap=24,width=Math.min(440,Math.max(280,vr.width*.46));
  const right=dotX+gap+width<=vr.width;
  const left=right?dotX+gap:Math.max(0,dotX-gap-width);
  panel.style.width=width+'px';panel.style.left=left+'px';panel.style.top=Math.max(0,dotY-20)+'px';
  callout.style.top=dotY+'px';callout.style.left=(right?dotX:left+width)+'px';callout.style.width=(right?gap:dotX-left-width)+'px';
}
let linkedMilestoneObserver=null;
function showLinkedMilestone(id,target){
  const item=[...trackMilestones,trustContext].find(entry=>entry.id===id&&entry.date<=state.cutoff);if(!item)return;
  const card=editorialCard(id),visual=target.closest('.track')?.querySelector('.track-visual');if(!card||!visual)return;
  closeLinkedMilestone();
  if(dialog.open)dialog.close();
  hover?.hide();
  if(findShareItem(id,monitorData,newsData.items)){const address=shareAddressPath(id,location.href);if(location.pathname!==address||location.search||location.hash)history.replaceState(null,'',address);}
  else if(location.hash!=='#track-milestone-'+id)history.replaceState(null,'','#track-milestone-'+id);
  const panel=document.createElement('aside');
  panel.className='linked-milestone-card';panel.setAttribute('aria-label','Milestone evidence');
  panel.innerHTML=pointCardHtml(card);
  visual.classList.add('has-linked-milestone');
  visual.querySelector('.monitor-chart')?.insertAdjacentElement('afterend',panel);
  target.classList.add('is-linked-target');
  highlightCard(id);syncCardShareMeta(id);
  panel.querySelector('[data-card-close]')?.addEventListener('click',()=>closeLinkedMilestone({returnFocus:true}));
  placeLinkedMilestone(visual,item.date);
  // Fonts, images and late re-layout can move the chart after opening; keep marker, card and connector aligned.
  let frame=0;linkedMilestoneObserver=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(visual.isConnected&&visual.contains(panel))placeLinkedMilestone(visual,item.date);});});
  linkedMilestoneObserver.observe(visual);const svgEl=visual.querySelector('.monitor-chart-svg');if(svgEl)linkedMilestoneObserver.observe(svgEl);
  visual.scrollIntoView({block:'start',behavior:'instant'});
}
function showStudy(id){if(studies.some(item=>item.id===id&&item.date<=state.cutoff))showEditorialCard(id);}
function showHistory(id){if(visibleHistory(state.cutoff).some(item=>item.id===id))showEditorialCard(id);}
function showOverviewPoint(id){if(visibleAnchors(state.cutoff).some(item=>item.id===id))showEditorialCard(id);}
function clusterHeading(title){return '<div class="card-topbar"><h2 id="detail-title" class="dialog-title">'+e(title)+'</h2><button id="close-dialog" class="card-close" data-card-close type="button" aria-label="Close card">×</button></div>';}
function showCardSelection(ids,index=0){
  const lang=getLanguage();
  const cards=ids.map(id=>editorialCard(id)||horizonCard(id,lang)).filter(Boolean);if(!cards.length)return;
  const selected=Math.max(0,Math.min(index,cards.length-1));
  hover?.hide();
  const choiceLabel=card=>{
    if(!card.noShare)return card.title;
    const tag=card.id.endsWith(':p80')?'80%':(card.id.endsWith(':p80_missing')?(lang==='de'?'80 % k. A.':'80% n/a'):'50%');
    return `${card.title} (${tag})`;
  };
  const controls=cards.length>1?'<div class="card-selection" role="group" aria-label="Results">'+cards.map((card,i)=>'<button type="button" data-card-choice="'+i+'" aria-pressed="'+(i===selected)+'">'+e(choiceLabel(card))+'</button>').join('')+'</div>':'';
  dialog.dataset.cardIds=cards.map(c=>c.id).join(',');
  $('#detail-body').innerHTML=controls+pointCardHtml(cards[selected]);if(!dialog.open)dialog.showModal();highlightCard(cards[selected].id);syncCardShareMeta(cards[selected].noShare?null:cards[selected].id);
}
function showHorizonCluster(ids){showCardSelection(String(ids).split(',').filter(Boolean));}
function showOverviewCluster(ids){const visible=new Set(visibleAnchors(state.cutoff).map(p=>p.id));showCardSelection(ids.split(',').filter(id=>visible.has(id)));}
function renderPreviews(){
  return renderPreviewSection(state.cutoff, state.model);
}
function showMonitorPoint(id){
  const item=monitorPoint(id);if(!item||item.point.validation.status!=='confirmed')return;
  const visible=buildTrackSeries(item.track.trackId,state.cutoff).series.some(series=>[...series.points,...series.undated].some(point=>point.id===id));if(visible)showEditorialCard(id);
}
function showMonitorCluster(ids){showCardSelection(ids.split(',').filter(id=>monitorPoint(id)?.point.validation.status==='confirmed'));}
function syncZoomState(){
  shell.querySelectorAll('.chart-download').forEach(el=>el.remove());
  if(state.zoomedChart){const target=state.zoomedChart==='overview'?$('#overview'):$('#chart-'+state.zoomedChart);const button=document.createElement('button');button.type='button';button.className='chart-download';button.textContent=getLanguage()==='de'&&state.zoomedChart==='autonomy-horizon'?'PNG herunterladen':'Download PNG';if(state.zoomedChart==='autonomy-horizon')button.dataset.horizonDownload='autonomy-horizon';else button.dataset.chartDownload=state.zoomedChart;target?.querySelector('.track-actions,.section-title')?.append(button);}
  document.querySelectorAll('.is-zoomed').forEach(el=>el.classList.remove('is-zoomed'));
  document.body.classList.toggle('has-zoomed-chart',Boolean(state.zoomedChart));
  let backdrop=$('#chart-zoom-backdrop');
  if(state.zoomedChart){
    if(!backdrop){backdrop=document.createElement('div');backdrop.id='chart-zoom-backdrop';backdrop.className='chart-zoom-backdrop';backdrop.addEventListener('click',()=>toggleChartZoom(null));document.body.append(backdrop);}
    const targetEl=state.zoomedChart==='overview'?$('#overview'):$('#chart-'+state.zoomedChart);
    targetEl?.classList.add('is-zoomed');
  }else if(backdrop){
    backdrop.remove();
  }
  shell.querySelectorAll('[data-chart-zoom]').forEach(btn=>{
    const active=btn.dataset.chartZoom===state.zoomedChart;
    btn.setAttribute('aria-pressed',String(active));
    btn.setAttribute('aria-label',active?'Exit full view':'Expand '+(btn.dataset.chartZoom==='overview'?'AI in Medicine 1950–2030':tracks.find(track=>track.id===btn.dataset.chartZoom)?.label||'')+' chart');
    btn.setAttribute('title',active?'Close full view':'Expand chart');
    btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(active?'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')+'</svg>';
  });
  shell.querySelectorAll('[data-horizon-zoom]').forEach(btn=>{
    const active=btn.dataset.horizonZoom===state.zoomedChart;
    const de=getLanguage()==='de';
    btn.setAttribute('aria-pressed',String(active));
    btn.setAttribute('aria-label',active?(de?'Vollansicht schließen':'Exit full view'):(de?'Diagramm Autonomer Aufgaben-Zeithorizont vergrößern':'Expand Autonomous Task Horizon chart'));
    btn.setAttribute('title',active?(de?'Vollansicht schließen':'Close full view'):(de?'Diagramm vergrößern':'Expand chart'));
    btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(active?'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')+'</svg>';
  });
}
function toggleChartZoom(target){
  hover?.hide();
  const previous=state.zoomedChart;
  state.zoomedChart=state.zoomedChart===target?null:target;
  syncZoomState();
  const key=state.zoomedChart||previous;
  shell.querySelector('[data-chart-zoom="'+key+'"],[data-horizon-zoom="'+key+'"]')?.focus({preventScroll:true});
}
function renderTrack(track){
  return renderTrackSection(track, state.cutoff, {model:state.model, zoomed:state.zoomedChart===track.id, range:state.ranges[track.id]||'all', taskHorizon:{...state.taskHorizon, zoomed:state.zoomedChart==='autonomy-horizon'}, lang:getLanguage()});
}
function render(){
  resetAbbreviations();
  syncHorizonOpenFlags();
  const openSources=[...shell.querySelectorAll('.section-sources[open]')].map(el=>el.id);
  const openOverviewTable=shell.querySelector('#overview .chart-data-table')?.open;
  const openOverviewMilestones=shell.querySelector('#overview-milestone-strip')?.open;
  $('#overview-slot').innerHTML=renderOverview(state.cutoff,today,{includeIndex:false,range:state.ranges.overview||'all',compact:matchMedia('(max-width:600px)').matches});
  if(openOverviewTable){const el=shell.querySelector('#overview .chart-data-table');if(el)el.open=true;}
  if(openOverviewMilestones){const el=shell.querySelector('#overview-milestone-strip');if(el)el.open=true;}
  const latestEl=$('#latest-data-points');if(latestEl)latestEl.innerHTML=renderLatestDataPoints(state.cutoff,3);
  if($('#milestone-list'))$('#milestone-list').innerHTML=renderMilestoneLinks(state.cutoff);
  $('#previews-slot').innerHTML=renderPreviews();
  $('#tracks-slot').innerHTML=tracks.map(renderTrack).join('');
  openSources.forEach(id=>{const panel=document.getElementById(id);if(panel)panel.open=true;});
  if($('#study-list'))$('#study-list').innerHTML=renderStudyButtons(state.cutoff);
  const sourceIndex=$('#source-index');
  if(sourceIndex) sourceIndex.innerHTML=renderSourceIndex(state.cutoff);
  syncZoomState();
  markSection();
}
function exportData(){
  const results=rows(),overviewPoints=visibleAnchors(state.cutoff),historicalTrackMilestones=[...trackMilestones,trustContext].filter(item=>item.date<=state.cutoff);
  const selectedStudies=studies.filter(item=>item.date<=state.cutoff).map(({presentationSlides,...item})=>item);
  const historicalEvents=visibleHistory(state.cutoff);
  const ids=new Set([...results,...overviewPoints,...historicalTrackMilestones,...selectedStudies,...historicalEvents].map(item=>item.sourceId));
  const payload={title:monitorData.meta.title,cutoff:state.cutoff,model:state.model,exportedAt:new Date().toISOString(),measurements:results,monitorData,selection:{cutoff:state.cutoff,model:state.model,language:getLanguage()},overviewPoints,historicalTrackMilestones,studies:selectedStudies,historicalEvents,scaleNote:'Illustrative overview. Lower charts show benchmark-specific frontiers by provisional model availability; publication cutoffs apply.',sourceCatalog:sourceCatalog.filter(item=>ids.has(item.id)),editorialStatus};
  const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='ai-in-medicine-'+state.cutoff+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);announce('Data exported.');
}
async function copyShareLink(button){
  const url=shareUrlFor(button.dataset.cardShare,appRootUrl(location.href));
  try{await navigator.clipboard?.writeText(url);}catch{}
  button.classList.add('is-copied');
  setTimeout(()=>button.classList.remove('is-copied'),1500);
  announce('Link copied.');
}
async function action(event){
  if(event.target.closest('.is-linked-target')){event.preventDefault();return;}
  const shareBtn=event.target.closest('[data-card-share]');
  if(shareBtn){await copyShareLink(shareBtn);return;}
  if(event.target.closest('[data-track-milestone]')&&shell.querySelector('.linked-milestone-card'))closeLinkedMilestone();
  const hThreshold=event.target.closest('[data-horizon-threshold]');if(hThreshold){hover?.hide();state.taskHorizon.threshold=hThreshold.dataset.horizonThreshold;refreshTaskHorizon();shell.querySelector('[data-horizon-threshold="'+state.taskHorizon.threshold+'"]')?.focus({preventScroll:true});return;}
  const hSuite=event.target.closest('[data-horizon-suite]');if(hSuite){hover?.hide();state.taskHorizon.suite=hSuite.dataset.horizonSuite;refreshTaskHorizon();shell.querySelector('[data-horizon-suite="'+state.taskHorizon.suite+'"]')?.focus({preventScroll:true});return;}
  const hRange=event.target.closest('[data-horizon-range]');if(hRange){hover?.hide();state.taskHorizon.range=hRange.dataset.horizonRange;refreshTaskHorizon();shell.querySelector('[data-horizon-range="'+state.taskHorizon.range+'"]')?.focus({preventScroll:true});return;}
  const hTrend=event.target.closest('[data-horizon-trend]');if(hTrend){hover?.hide();state.taskHorizon.showTrend=!state.taskHorizon.showTrend;refreshTaskHorizon();shell.querySelector('[data-horizon-trend]')?.focus({preventScroll:true});return;}
  const aeciPreset=event.target.closest('[data-aeci-preset]');if(aeciPreset){updateAeciValue(aeciPreset.dataset.aeciPreset);return;}
  const hZoom=event.target.closest('[data-horizon-zoom]');if(hZoom){toggleChartZoom(hZoom.dataset.horizonZoom);return;}
  const hDownload=event.target.closest('[data-horizon-download]');if(hDownload){const chart=hDownload.closest('.track-horizon'),svg=chart.querySelector('.horizon-chart-svg');hDownload.disabled=true;try{announce(await exportChart(svg,{title:chart.querySelector('#autonomy-horizon-title').textContent,cutoff:state.cutoff,filename:'ai-medicine-autonomy-horizon.png',note:chart.querySelector('.chart-takeaway').textContent}));}catch(error){announce('Image export failed: '+error.message);}finally{hDownload.disabled=false;}return;}
  const rangeButton=event.target.closest('[data-chart-range]');if(rangeButton){hover?.hide();state.ranges[rangeButton.dataset.rangeChart]=rangeButton.dataset.chartRange;render();shell.querySelector('[data-range-chart="'+rangeButton.dataset.rangeChart+'"][data-chart-range="'+rangeButton.dataset.chartRange+'"]')?.focus({preventScroll:true});return;}
  const download=event.target.closest('[data-chart-download]');if(download){const chart=download.closest('.overview,.track'),svg=chart.querySelector('.overview-scroll svg,.monitor-chart-svg');download.disabled=true;try{announce(await exportChart(svg,{title:chart.querySelector('h2').textContent,cutoff:state.cutoff,filename:'ai-medicine-'+download.dataset.chartDownload+'.png',note:chart.querySelector('.chart-takeaway').textContent}));}catch(error){announce('Image export failed: '+error.message);}finally{download.disabled=false;}return;}
  if(event.type==='click'&&Date.now()<suppressOverviewClickUntil&&event.target.closest('#overview .overview-scroll svg'))return;
  const zoom=event.target.closest('[data-chart-zoom]');
  if(zoom){toggleChartZoom(zoom.dataset.chartZoom);return;}
  const hit=event.target.closest('.monitor-point-hit');
  if(hit&&event.type==='click'&&event.pointerType==='mouse'){const card=hoverCard(hit,event);if(card){if(hit.dataset.monitorCluster){const ids=hit.dataset.monitorCluster.split(',');showCardSelection(ids,Math.max(0,ids.indexOf(card.id)));}else showMonitorPoint(card.id);return;}}
  const horizonHit=event.target.closest('.horizon-point-hit');
  if(horizonHit&&event.type==='click'&&event.pointerType==='mouse'){const card=hoverCard(horizonHit,event);if(card){if(horizonHit.dataset.horizonCluster){const ids=horizonHit.dataset.horizonCluster.split(',');showCardSelection(ids,Math.max(0,ids.indexOf(card.id)));}else showHorizonPoint(card.id);return;}}
  const choice=event.target.closest('[data-card-choice]');
  if(choice){showCardSelection((dialog.dataset.cardIds||'').split(','),Number(choice.dataset.cardChoice));return;}
  const storyTile=event.target.closest('.chart-stories [data-track-milestone]');
  if(storyTile){showLinkedMilestone(storyTile.dataset.trackMilestone,storyTile);return;}
  for(const [attribute,handler] of [['data-horizon-cluster',showHorizonCluster],['data-horizon-point',showHorizonPoint],['data-monitor-cluster',showMonitorCluster],['data-monitor-point',showMonitorPoint],['data-observation-id',showMonitorPoint],['data-overview-cluster',showOverviewCluster],['data-overview-point',showOverviewPoint],['data-history-id',showHistory],['data-track-milestone',showTrackMilestone],['data-point-id',showMeasurement],['data-study-id',showStudy],['data-latest-card',showLatestCard]]){
    const target=event.target.closest('['+attribute+']');if(target){handler(target.getAttribute(attribute));return;}
  }
}
shell.addEventListener('click',action);
shell.addEventListener('input',event=>{if(event.target?.id==='aeci-scenario-slider')updateAeciValue(event.target.value);});
shell.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)&&event.target.closest('svg [role="button"]')){event.preventDefault();action(event);}});
let lastScrubYear=null,touchScrub=null,suppressOverviewClickUntil=0;
function updateOverviewCursor(svgX,yearText,statusText){
  const line=$('#overview-cursor-line'),box=$('#overview-cursor-box'),yr=$('#overview-cursor-year'),st=$('#overview-cursor-status');
  if(!line||!box||!yr||!st)return;
  line.setAttribute('x1',svgX);line.setAttribute('x2',svgX);
  box.setAttribute('x',svgX-Number(box.getAttribute('width')||62)/2);
  yr.setAttribute('x',svgX);yr.textContent=yearText;
  st.setAttribute('x',svgX);st.textContent=statusText;
}
function scrubOverviewAtClientX(svg,clientX){
  const rect=svg.getBoundingClientRect();
  if(!rect.width)return;
  const vbWidth=Number(svg.dataset.vbWidth||1200),plotLeft=Number(svg.dataset.plotLeft||68),plotWidth=Number(svg.dataset.plotWidth||1030);
  const rawX=(clientX-rect.left)/rect.width*vbWidth;
  const clampedX=Math.max(plotLeft,Math.min(plotLeft+plotWidth,rawX));
  const a=Number(svg.dataset.rangeStart||1950),b=Number(svg.dataset.rangeEnd||2030);const hoverYear=Math.round(a+(clampedX-plotLeft)/plotWidth*(b-a));
  const currentYear=Number(today.slice(0,4));
  updateOverviewCursor(clampedX,String(hoverYear),hoverYear===currentYear?'TODAY':hoverYear>currentYear?'SCENARIO':'YEAR');
  if(hoverYear!==lastScrubYear){
    lastScrubYear=hoverYear;
    const strip=$('#overview-milestone-strip');
    if(strip){
      const wasOpen=strip.open;
      const tmp=document.createElement('div');
      tmp.innerHTML=renderOverviewMilestoneStrip(state.cutoff,hoverYear);
      if(tmp.firstElementChild){if(wasOpen)tmp.firstElementChild.open=true;strip.replaceWith(tmp.firstElementChild);}
    }
  }
}
function resetOverviewScrub(){
  lastScrubYear=null;
  const grp=$('#overview-cursor-group');
  if(grp)updateOverviewCursor(Number(grp.dataset.defaultX),grp.dataset.defaultYear,grp.dataset.defaultStatus);
  const strip=$('#overview-milestone-strip');
  if(strip){
    const wasOpen=strip.open;
    const tmp=document.createElement('div');
    tmp.innerHTML=renderOverviewMilestoneStrip(state.cutoff,Number(state.cutoff.slice(0,4)));
    if(tmp.firstElementChild){if(wasOpen)tmp.firstElementChild.open=true;strip.replaceWith(tmp.firstElementChild);}
  }
}
shell.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse')return;
  const svg=event.target.closest('#overview .overview-scroll svg');
  if(!svg)return;
  touchScrub={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,moved:false,svg};
  scrubOverviewAtClientX(svg,event.clientX);
});
shell.addEventListener('pointermove',event=>{
  if(event.pointerType==='mouse'){
    const svg=event.target.closest('#overview .overview-scroll svg');
    if(svg)scrubOverviewAtClientX(svg,event.clientX);
    return;
  }
  if(!touchScrub||event.pointerId!==touchScrub.pointerId)return;
  const dx=Math.abs(event.clientX-touchScrub.startX),dy=Math.abs(event.clientY-touchScrub.startY);
  if(dx>6&&dx>=dy){
    touchScrub.moved=true;
    scrubOverviewAtClientX(touchScrub.svg,event.clientX);
  }else if(!touchScrub.moved&&dy>10){
    touchScrub=null;
  }
});
shell.addEventListener('pointerup',event=>{
  if(touchScrub&&event.pointerId===touchScrub.pointerId){
    if(touchScrub.moved)suppressOverviewClickUntil=Date.now()+400;
    else{
      const points=[...touchScrub.svg.querySelectorAll('.overview-point')].map(point=>{
        const rect=point.querySelector('.anchor-dot').getBoundingClientRect();
        return {x:rect.left+rect.width/2,y:rect.top+rect.height/2,ids:(point.dataset.overviewCluster||point.dataset.overviewPoint||'').split(',').filter(Boolean)};
      });
      const ids=nearbyEvidenceIds(points,event.clientX,event.clientY);
      if(ids.length){suppressOverviewClickUntil=Date.now()+400;showOverviewCluster(ids.join(','));}
    }
    touchScrub=null;
  }
});
shell.addEventListener('pointercancel',()=>{touchScrub=null;});
shell.addEventListener('pointerleave',event=>{
  if(event.pointerType==='mouse'&&event.target.matches?.('#overview')){
    resetOverviewScrub();
  }
},true);
$('#detail-body').addEventListener('click',action);
dialog.addEventListener('click',event=>{if(event.target.closest('[data-card-close]'))dialog.close();});
dialog.addEventListener('close',()=>{hover.hide();if(!shell.querySelector('.linked-milestone-card')){highlightCard(null);syncCardShareMeta(null);}});
$('#export-button')?.addEventListener('click',exportData);
$('#editorial-check').innerHTML=updatedMarkup();
$('#package-export-button')?.addEventListener('click',async event=>{const button=event.currentTarget;button.disabled=true;try{announce(await downloadMonitorPackage());}catch(error){announce('Package export failed: '+error.message);}finally{button.disabled=false;}});
// Old view hashes now lead to the single-page overview.
if(['#verlauf','#anwendungen','#studien','#quellen'].includes(location.hash))history.replaceState(null,'','#top');
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!dialog.open){if(shell.querySelector('.linked-milestone-card')){closeLinkedMilestone({returnFocus:true});return;}if(state.zoomedChart){toggleChartZoom(null);return;}}});
document.addEventListener('keydown',event=>{
  if(event.key!=='Tab'||dialog.open)return;
  const scope=!siteMenu.hidden?siteMenu:state.zoomedChart?(state.zoomedChart==='overview'?$('#overview'):$('#chart-'+state.zoomedChart)):null;
  if(!scope)return;
  const elements=[...scope.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),summary,[tabindex="0"]')].filter(el=>el.getClientRects().length&&el.checkVisibility());
  if(scope===siteMenu)elements.unshift(menuButton);
  const first=elements[0],last=elements.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
});

render();
function followLocationHash(){
  // An open data point shows /share/<id>/ without a hash; treat that address as the milestone anchor.
  const sharedId=isSharePath(location.pathname)?decodeURIComponent(location.pathname.replace(/\/$/,'').split('/').pop()):'';
  const hash=location.hash.slice(1)||(sharedId?'track-milestone-'+sharedId:'');
  if(!hash){closeLinkedMilestone();return;}
  const target=document.getElementById(hash);
  if(hash.startsWith('track-milestone-')&&target){
    const id=hash.slice('track-milestone-'.length);
    if(trackMilestones.some(point=>point.id===id)){showLinkedMilestone(id,target);return;}
  }
  closeLinkedMilestone();target?.scrollIntoView({block:'start'});
}
if(location.hash){
  requestAnimationFrame(followLocationHash);
  if(document.readyState!=='complete')window.addEventListener('load',()=>setTimeout(followLocationHash,0),{once:true});
}else{
  const params=new URLSearchParams(location.search);
  const requestedCard=params.get('card')||params.get('point');
  if(requestedCard&&editorialCard(requestedCard))requestAnimationFrame(()=>showEditorialCard(requestedCard));
}
window.addEventListener('hashchange',()=>requestAnimationFrame(followLocationHash));
// While a data point shows its share address, relative links would resolve below /share/<id>/; resolve them against the app root instead.
document.addEventListener('click',event=>{
  if(!isSharePath(location.pathname)||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('a[href]');if(!link||link.target==='_blank'||link.hasAttribute('download'))return;
  const raw=link.getAttribute('href');if(!raw||raw.startsWith('#')||/^[a-z][a-z0-9+.-]*:/i.test(raw))return;
  event.preventDefault();location.assign(new URL(raw,appRootUrl(location.href)).href);
},true);

function hoverCard(target,event){
  if(target.matches('.horizon-point-hit')){
    const ids=(target.dataset.horizonCluster||target.dataset.horizonPoint||'').split(',').filter(Boolean);
    const box=target.getBoundingClientRect();
    const px=Number.isFinite(event?.clientX)?event.clientX:box.left+box.width/2;
    const py=Number.isFinite(event?.clientY)?event.clientY:box.top+box.height/2;
    const points=[...(target.closest('.horizon-chart-svg')?.querySelectorAll('[data-horizon-id]')||[])].filter(p=>ids.includes(p.dataset.horizonId));
    const nearest=points.map(p=>{const r=p.getBoundingClientRect();return {id:p.dataset.horizonId,d:(r.left+r.width/2-px)**2+(r.top+r.height/2-py)**2};}).sort((a,b)=>a.d-b.d)[0];
    return horizonCard(nearest?.id||ids[0],getLanguage());
  }
  if(target.dataset.horizonPoint)return horizonCard(target.dataset.horizonPoint,getLanguage());
  let id=target.dataset.observationId||target.dataset.monitorPoint||target.dataset.pointId||target.dataset.overviewPoint||target.dataset.trackMilestone||target.dataset.studyId||target.dataset.historyId||target.dataset.latestCard;
  if(target.matches('.monitor-point-hit')){
    const ids=(target.dataset.monitorCluster||target.dataset.monitorPoint||'').split(',');
    const box=target.getBoundingClientRect();
    const px=Number.isFinite(event?.clientX)?event.clientX:box.left+box.width/2;
    const py=Number.isFinite(event?.clientY)?event.clientY:box.top+box.height/2;
    const points=[...target.closest('.monitor-chart').querySelectorAll('[data-observation-id]')].filter(p=>ids.includes(p.dataset.observationId));
    const nearest=points.map(p=>{const r=p.getBoundingClientRect();return {id:p.dataset.observationId,d:(r.left+r.width/2-px)**2+(r.top+r.height/2-py)**2};}).sort((a,b)=>a.d-b.d)[0];
    id=nearest?.id||ids[0];
  }
  return editorialCard(id);
}
const hover=installPointHover(shell,hoverCard,{onOpen:(id)=>{if(!dialog.open&&!shell.querySelector('.linked-milestone-card'))highlightCard(id);},onClose:()=>{if(!dialog.open&&!shell.querySelector('.linked-milestone-card'))highlightCard(null);}});
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{hover.hide();render();if(location.hash||isSharePath(location.pathname))requestAnimationFrame(followLocationHash);},150);});

// UI language changes preserve the active chart, cutoff, model and open details.
function chooseLanguage(value,persist=true){
  setLanguage(value);document.documentElement.lang=getLanguage();
  $('#interesting-news').innerHTML=renderNewsSidebar(getLanguage(), dashboardNews);
  refreshTaskHorizon();
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===getLanguage())));
  if(persist){try{preferenceStorage?.setItem('digital-health-language',getLanguage());}catch{}const url=new URL(location.href);url.searchParams.set('lang',getLanguage());history.replaceState(null,'',url);}
  applyLanguage(document);
}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>chooseLanguage(button.dataset.language)));
const menuButton=$('#menu-button'),siteMenu=$('#site-menu');
function closeMenu(returnFocus=false){siteMenu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu');if(returnFocus)menuButton.focus();}
menuButton.addEventListener('click',()=>{siteMenu.hidden=!siteMenu.hidden;menuButton.setAttribute('aria-expanded',String(!siteMenu.hidden));menuButton.setAttribute('aria-label',siteMenu.hidden?'Open menu':'Close menu');});
document.addEventListener('click',event=>{if(!siteMenu.hidden&&!event.target.closest('#site-menu,#menu-button'))closeMenu();});
siteMenu.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!siteMenu.hidden){event.preventDefault();closeMenu(true);}});
function markSection(){
  const links=[...document.querySelectorAll('#section-nav a[href^="#"]')];
  if(!links.length) return;
  const line=window.scrollY+80;
  let active=links[0];
  for(const link of links){
    const el=document.getElementById(link.getAttribute('href').slice(1));
    if(el&&el.offsetTop<=line) active=link;
  }
  for(const link of links){
    if(link===active) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
}
document.addEventListener('scroll',()=>markSection(),{passive:true});
const feedbackDialog=$('#feedback-dialog');
$('#feedback-button').addEventListener('click',()=>{hover.hide();closeMenu();feedbackDialog.showModal();});
$('#feedback-close').addEventListener('click',()=>feedbackDialog.close());
feedbackDialog.addEventListener('click',event=>{if(event.target.closest('a'))feedbackDialog.close();});
feedbackDialog.addEventListener('close',()=>menuButton.focus());
chooseLanguage(getLanguage(),false);
// All freshly rendered chart labels, cards, hover previews and announcements use
// the selected dictionary. Original research titles and model names stay intact.
const languageObserver=new MutationObserver(()=>applyLanguage(document));
languageObserver.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','aria-valuetext']});
document.documentElement.dataset.appState='ready';
