#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export function comparePinInventory(declared, marked, sticky) {
  const issues=[];
  if((marked||[]).length!==(declared||[]).length) issues.push('data-pin markers do not match declarations');
  if((sticky||[]).length!==(declared||[]).length) issues.push('computed sticky stages do not match declarations');
  if((sticky||[]).some(x=>!x.marked&&!x.exempt)) issues.push('unmarked computed sticky stage found');
  const a=(declared||[]).map(x=>x.section), b=(marked||[]).map(x=>x.section);
  if(a.some(x=>!b.includes(x))||b.some(x=>!a.includes(x))) issues.push('declared pin sections do not match marker sections');
  return {ok:issues.length===0,issues};
}
export function analyzeStickySamples(samples, top=0, tolerance=2) {
  const data=[...(samples||[])].sort((a,b)=>a.scrollY-b.scrollY);
  const held=data.filter(x=>Math.abs(x.rectTop-top)<=tolerance);
  const entered=held.length>0&&(data.some(x=>x.scrollY<held[0].scrollY&&x.rectTop>top+tolerance)||(data[0]?.scrollY===0&&data[0]?.rectTop<=top+tolerance));
  const exited=held.length>0&&data.some(x=>x.scrollY>held[held.length-1].scrollY&&x.rectTop<top-tolerance);
  const followers=data.map(x=>x.followerDocumentTop).filter(Number.isFinite);
  const jump=followers.length>1?Math.max(...followers.slice(1).map((x,i)=>Math.abs(x-followers[i]))):null;
  return {entered,exited,heldSamples:held.length,stickyActuallyHeld:held.length>=2,followerMaxStepJumpPx:jump===null?null:Math.round(jump*100)/100,followerContinuityOk:jump===null?null:jump<=tolerance};
}
async function main(){
  const site=resolve(process.argv[2]||'test/fixtures/v27-static-site');
  const output=resolve(process.argv[3]||join(site,'creative-behavior-v2.7'));
  const contract=JSON.parse(readFileSync(join(site,'visual-contract.json'),'utf8'));
  mkdirSync(output,{recursive:true});
  const browser=await chromium.launch();
  const results=[], failures=[];
  try{
    for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
      const mobile=viewport.width<760;
      for(const motionPreference of ['no-preference','reduce']){
        const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:motionPreference});
        const page=await context.newPage(), pageErrors=[], failed=[];
        page.on('pageerror',e=>pageErrors.push(e.message));
        page.on('requestfailed',r=>failed.push(r.url()));
        await page.goto(pathToFileURL(join(site,'index.html')).href,{waitUntil:'load',timeout:30000});
        await page.waitForTimeout(50);
        const initial=await page.evaluate(()=>({
          height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,
          viewportWidth:innerWidth,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
          touchPoints:navigator.maxTouchPoints,
          images:[...document.images].map(x=>({src:x.getAttribute('src'),loaded:x.complete&&x.naturalWidth>0,alt:x.alt}))
        }));
        const inventory=await page.evaluate(()=>{
          const main=document.querySelector('main')||document.body;
          const visible=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0};
          const all=[...main.querySelectorAll('*')].filter(e=>visible(e)&&(getComputedStyle(e).position==='sticky'||(getComputedStyle(e).position==='fixed'&&e.hasAttribute('data-pin'))));
          const stages=all.filter((e,i)=>!all.some((other,j)=>i!==j&&other.contains(e)));
          stages.forEach((element,index)=>element.setAttribute('data-qa-sticky-index',String(index)));
          return {
            sticky:stages.map(e=>({index:Number(e.getAttribute('data-qa-sticky-index')),section:e.getAttribute('data-pin-section')||e.closest('[data-section-name]')?.getAttribute('data-section-name')||e.closest('section')?.id||null,marked:!!e.closest('[data-pin]'),exempt:!!e.closest('header,nav,[data-sticky-exempt]'),top:parseFloat(getComputedStyle(e).top)||0,selector:e.id||e.getAttribute('data-pin-section')||e.tagName.toLowerCase()})),
            marked:[...main.querySelectorAll('[data-pin]')].map(e=>({section:e.getAttribute('data-pin-section')})),
            sections:[...main.querySelectorAll('section[data-section-name]')].map(section=>{
              const r=section.getBoundingClientRect(),wrap=section.querySelector(':scope > .wrap')||section;
              const blocks=[...wrap.children].map(x=>x.getBoundingClientRect()).filter(r=>r.height>0).sort((a,b)=>a.top-b.top);
              let gap=0;for(let i=1;i<blocks.length;i++)gap=Math.max(gap,blocks[i].top-blocks[i-1].bottom);
              return {name:section.getAttribute('data-section-name'),height:Math.round(r.height),gap:Math.max(0,Math.round(gap))};
            })
          };
        });
        const maxScroll=Math.max(0,initial.height-viewport.height), step=Math.max(90,Math.min(125,Math.round(viewport.height/8)));
        const samples=new Map(), scrollPositions=new Set([0,maxScroll]);
        for(let y=0;y<=maxScroll;y+=step)scrollPositions.add(Math.round(y));
        for(const y of [...scrollPositions].sort((a,b)=>a-b)){
          await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(10);
          const state=await page.evaluate(()=>[...document.querySelectorAll('main [data-qa-sticky-index]')].map(e=>{
            const rect=e.getBoundingClientRect();let node=e;while(node&&node!==document.body&&!node.nextElementSibling)node=node.parentElement;const follower=node?.nextElementSibling?.getBoundingClientRect();
            const key=e.getAttribute('data-pin-section')||e.closest('[data-section-name]')?.getAttribute('data-section-name')||e.closest('section')?.id||e.tagName.toLowerCase();
            return {key, index:Number(e.getAttribute('data-qa-sticky-index')),scrollY,rectTop:rect.top,top:parseFloat(getComputedStyle(e).top)||0,followerDocumentTop:follower?follower.top+scrollY:null};
          }));
          for(const item of state){if(!samples.has(String(item.index)))samples.set(String(item.index),[]);samples.get(String(item.index)).push(item);}
        }
        const stages=inventory.sticky.map(x=>({...x,behavior:analyzeStickySamples(samples.get(String(x.index))||[],x.top,3)}));
        const expected=new Map((contract.geometryReview?.sectionReviews||[]).map(x=>[x.section,x]));
        const geometry=inventory.sections.map(x=>{
          const e=expected.get(x.name),maxH=e?(mobile?e.maxExpectedMobileHeightPx:e.maxExpectedDesktopHeightPx):null;
          return {...x,maxExpectedHeight:maxH,maxUnexplainedGap:e?.maxUnexplainedGapPx??null,withinHeight:maxH!==null&&x.height<=maxH,withinGap:e!==undefined&&x.gap<=e.maxUnexplainedGapPx};
        });
        const pinCheck=comparePinInventory(contract.motion?.pins||[],inventory.marked,inventory.sticky);
        const tag=viewport.width+'x'+viewport.height+'-'+motionPreference;
        await page.screenshot({path:join(output,tag+'-top.png')});
        await page.screenshot({path:join(output,tag+'-full.png'),fullPage:true});
        const item={viewport,motionPreference,...initial,sticky:stages,markedPins:inventory.marked,sections:geometry,pinCheck,pageErrors,failedRequests:failed};
        results.push(item);
        if(initial.width-initial.viewportWidth>1)failures.push(tag+': horizontal overflow '+(initial.width-initial.viewportWidth)+'px');
        if(initial.images.some(x=>!x.loaded))failures.push(tag+': broken image asset');
        if(pageErrors.length)failures.push(tag+': browser error '+pageErrors.join('; '));
        if(failed.length)failures.push(tag+': failed request '+failed.join(', '));
        if(mobile&&initial.touchPoints<1)failures.push(tag+': touch emulation was not active');
        if((motionPreference==='reduce')!==initial.reduced)failures.push(tag+': requested reduced-motion context did not apply');
        if(!pinCheck.ok)failures.push(tag+': '+pinCheck.issues.join('; '));
        for(const section of geometry){
          if(!section.withinHeight)failures.push(tag+': '+section.name+' height '+section.height+'px exceeds '+section.maxExpectedHeight+'px');
          if(!section.withinGap)failures.push(tag+': '+section.name+' gap '+section.gap+'px exceeds '+section.maxUnexplainedGap+'px');
        }
        for(const pin of stages){
          if(!pin.marked&&!pin.exempt)failures.push(tag+': unmarked sticky stage '+pin.selector);
          if(!pin.behavior.entered)failures.push(tag+': sticky entry was not observed '+pin.selector);
          if(!pin.behavior.stickyActuallyHeld)failures.push(tag+': sticky stage did not hold '+pin.selector);
          if(!pin.behavior.exited)failures.push(tag+': sticky exit was not observed '+pin.selector);
          if(pin.behavior.followerContinuityOk===null)failures.push(tag+': follower continuity NOT VERIFIED '+pin.selector);
          else if(pin.behavior.followerContinuityOk===false)failures.push(tag+': follower discontinuity '+pin.selector);
        }
        await context.close();
      }
    }
  }finally{await browser.close();}
  const report={generatedAt:new Date().toISOString(),site,declaredPins:contract.motion?.pins||[],method:'Computed main-content sticky/fixed stages are assigned QA-only stable indices and sampled throughout scroll, including unmarked stages.',results,failures};
  writeFileSync(join(output,'creative-behavior-v2.7.json'),JSON.stringify(report,null,2)+'\n');
  console.log('v2.7 browser report: '+join(output,'creative-behavior-v2.7.json'));
  for(const r of results)console.log(r.viewport.width+'x'+r.viewport.height+' '+r.motionPreference+': '+r.height+'px tall, '+r.sticky.length+' computed pin(s), overflow '+Math.max(0,r.width-r.viewportWidth)+'px.');
  if(failures.length){for(const failure of failures)console.error('FAIL '+failure);process.exitCode=1;}else console.log('PASS v2.7 browser behavior, touch, reduced-motion and geometry checks.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e);process.exitCode=1;});
