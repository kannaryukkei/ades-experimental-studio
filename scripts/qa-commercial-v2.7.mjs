#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export function normalize(value) {
  return String(value ?? '').toLocaleLowerCase('id-ID').replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
}
export function parseHex(hex) {
  const value=String(hex ?? '').replace(/^#/,'');
  if (/^[0-9a-f]{3}$/i.test(value)) return [...value].map(ch=>parseInt(ch+ch,16));
  if (/^[0-9a-f]{6}$/i.test(value)) return [parseInt(value.slice(0,2),16),parseInt(value.slice(2,4),16),parseInt(value.slice(4,6),16)];
  return null;
}
export function parseRgb(value) {
  const match=String(value ?? '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  return match ? [Number(match[1]),Number(match[2]),Number(match[3])] : null;
}
export function colorMatches(hex, rgb, tolerance=3) {
  const expected=parseHex(hex);
  return !!expected && Array.isArray(rgb) && expected.every((channel,i)=>Math.abs(channel-rgb[i])<=tolerance);
}
async function main() {
  const siteDir=resolve(process.argv[2] || 'experiments/creative-character-upgrade/roda-pagi-v2.7');
  const outputDir=resolve(process.argv[3] || join(siteDir,'qa-v2.7'));
  mkdirSync(outputDir,{recursive:true});
  const contract=JSON.parse(readFileSync(join(siteDir,'visual-contract.json'),'utf8'));
  const checks=[], failures=[], rendered=[];
  const check=(name,ok,detail='')=>{
    checks.push({name,ok:!!ok,detail});
    if(!ok) failures.push(name+(detail ? ' — '+detail : ''));
  };
  const browser=await chromium.launch();
  try {
    for (const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
      const mobile=viewport.width<760;
      const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
      const page=await context.newPage(), pageErrors=[], httpRequests=[];
      page.on('pageerror',error=>pageErrors.push(error.message));
      page.on('request',request=>{if(/^https?:\/\//i.test(request.url()))httpRequests.push(request.url());});
      await page.goto(pathToFileURL(join(siteDir,'index.html')).href,{waitUntil:'load',timeout:30000});
      await page.waitForFunction(()=>Array.from(document.images).every(image=>image.complete),{timeout:15000}).catch(()=>{});
      const state=await page.evaluate(()=>{
        const text=node=>(node?.innerText||node?.textContent||'').trim();
        const rect=node=>{
          if(!node)return null;
          const r=node.getBoundingClientRect();
          return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height};
        };
        const sections=[...document.querySelectorAll('main [data-section-name]')].map(node=>{
          let current=node,bg='transparent';
          while(current){
            const color=getComputedStyle(current).backgroundColor;
            if(color&&color!=='transparent'&&!color.includes('rgba(0, 0, 0, 0)')){bg=color;break;}
            current=current.parentElement;
          }
          const r=node.getBoundingClientRect();
          return {name:node.getAttribute('data-section-name'),text:text(node),background:bg,height:r.height};
        });
        const hero=document.querySelector('main [data-section-name="Berangkat dari gejala"]');
        const image=hero?.querySelector('.hero-photo');
        const actions=hero?.querySelector('.hero-actions');
        const evidence=hero?.querySelector('.hero-evidence');
        const anchors=[...(hero?.querySelectorAll('a[href]')||[])].map(node=>({label:text(node),href:node.getAttribute('href'),rect:rect(node)}));
        const prices=[...document.querySelectorAll('#services .service-row')].map(node=>({
          name:text(node.querySelector('h3')),price:text(node.querySelector('.service-price')),
          note:text(node.querySelector('.service-note')),text:text(node)
        }));
        const visit=[...document.querySelectorAll('#visit [data-pin-state]')].map(node=>{
          const style=getComputedStyle(node),r=node.getBoundingClientRect();
          return {state:node.getAttribute('data-pin-state'),text:text(node),display:style.display,
            visibility:style.visibility,opacity:Number(style.opacity),height:r.height};
        });
        const componentCards=[...document.querySelectorAll('#components .component-card')].map(node=>({
          title:text(node.querySelector('h3')),svg:!!node.querySelector('svg[role="img"]'),alt:node.querySelector('svg')?.getAttribute('aria-label')||''
        }));
        const form=document.querySelector('#service-request'),select=document.querySelector('#service-interest'),footer=document.querySelector('footer');
        const creditLinks=[...(footer?.querySelectorAll('a[href]')||[])].map(a=>({href:a.href,text:text(a)}));
        const images=[...document.images].map(node=>({src:node.getAttribute('src'),loaded:node.complete&&node.naturalWidth>0,naturalWidth:node.naturalWidth,alt:node.alt}));
        const details=[...document.querySelectorAll('#faq details')].map(node=>({question:text(node.querySelector('summary')),answer:text(node.querySelector('.faq-answer'))}));
        return {
          width:document.documentElement.scrollWidth,viewportWidth:innerWidth,sections,
          hero:{headline:text(hero?.querySelector('h1')),text:text(hero),image:images[0]||null,imageRect:rect(image),
            caption:text(hero?.querySelector('.photo-caption')),copyRect:rect(hero?.querySelector('.hero-copy')),
            actionsRect:rect(actions),evidenceRect:rect(evidence),anchors},
          prices,visit,componentCards,details,
          form:{exists:!!form,action:form?.getAttribute('action')??null,submitButtons:form?.querySelectorAll('button[type="submit"]').length??0,
            previewButton:!!form?.querySelector('#preview-button'),formRect:rect(form),previewRect:rect(document.querySelector('.request-preview')),serviceOptions:select?[...select.options].map(o=>({value:o.value,label:text(o)})):[]},
          footerText:text(footer),creditLinks,images
        };
      });
      const heroSection=state.sections.find(x=>x.name==='Berangkat dari gejala');
      const primary=state.hero.anchors.find(x=>x.href==='#request'&&normalize(x.label).includes('siapkan permintaan servis'));
      const secondary=state.hero.anchors.find(x=>x.href==='#services'&&normalize(x.label).includes('lihat layanan harga'));
      const photoContract=contract.imagery.find(item=>item.kind==='photo'&&item.role==='Hero category-context photograph');
      check('Treatment hero has both contracted task actions at '+viewport.width,!!primary&&!!secondary,JSON.stringify(state.hero.anchors));
      check('Treatment H1 contains all three promises at '+viewport.width,
        ['Jangan tebak.','Ceritakan','Gejalanya.'].every(line=>normalize(state.hero.headline).includes(normalize(line))),state.hero.headline);
      check('Hero communicates drop-off model and factual evidence at '+viewport.width,
        normalize(heroSection?.text).includes('drop off saja')&&normalize(heroSection?.text).includes('jl cihampelas no 88')&&normalize(heroSection?.text).includes('08 00 17 00')&&normalize(heroSection?.text).includes('6 kursi'),
        heroSection?.text.slice(0,500));
      check('Licensed Wikimedia hero photo loads at naturalWidth 1280 at '+viewport.width,
        !!state.hero.image?.loaded&&state.hero.image.naturalWidth===1280&&state.hero.image.src===photoContract?.localFile,
        JSON.stringify(state.hero.image));
      check('Photo alt and caption explicitly identify an illustrative image, not the Roda Pagi location',
        normalize(state.hero.image?.alt).includes('foto ilustratif bukan lokasi roda pagi')
        &&normalize(state.hero.caption).includes('foto ilustrasi bukan lokasi roda pagi'),
        JSON.stringify({alt:state.hero.image?.alt,caption:state.hero.caption}));
      check('Footer links the Commons source, CC BY-SA deed and requested Tredz attribution',
        state.creditLinks.some(x=>x.href==='https://commons.wikimedia.org/wiki/File:Bike_workshop_-_bicycle_repair_shop.jpg')
        &&state.creditLinks.some(x=>x.href==='https://creativecommons.org/licenses/by-sa/4.0/')
        &&state.creditLinks.some(x=>x.href==='https://www.tredz.co.uk/')
        &&normalize(state.footerText).includes('alextredz'),
        state.creditLinks.map(x=>x.href).join(' | '));
      if(mobile){
        check('Mobile request form precedes the empty preview',
          state.form.formRect&&state.form.previewRect&&state.form.formRect.top<state.form.previewRect.top,
          JSON.stringify({form:state.form.formRect,preview:state.form.previewRect}));
        check('Mobile hero copy precedes its illustrative photo',state.hero.copyRect&&state.hero.imageRect&&state.hero.copyRect.top<state.hero.imageRect.top);
        check('Both hero actions and factual evidence remain inside the first viewport',
          !!primary&&!!secondary&&primary.rect.bottom<=viewport.height&&secondary.rect.bottom<=viewport.height&&state.hero.evidenceRect?.bottom<=viewport.height,
          JSON.stringify({primary:primary?.rect,secondary:secondary?.rect,evidence:state.hero.evidenceRect}));
        check('Mobile hero photo is a full-width context band',state.hero.imageRect&&state.hero.imageRect.width>=viewport.width-48&&state.hero.imageRect.width<=viewport.width&&state.hero.imageRect.height>=150&&state.hero.imageRect.height<=220,JSON.stringify(state.hero.imageRect));
      }else{
        const share=state.hero.copyRect&&state.hero.imageRect
          ?state.hero.copyRect.width/(state.hero.copyRect.width+state.hero.imageRect.width):0;
        check('Desktop hero keeps an editorial asymmetric copy/photo relationship',share>=.47&&share<=.56,'copy share '+(share*100).toFixed(1)+'%');
      }
      check('All six contracted services and prices are present',state.prices.length===6
        &&['Rp150.000','Rp350.000','Rp75.000','Rp120.000','Rp60.000','Rp90.000'].every(price=>state.prices.some(row=>normalize(row.price)===normalize(price))),
        JSON.stringify(state.prices));
      check('Additional part costs and unspecified service scope remain disclosed',
        state.prices.some(row=>normalize(row.note).includes('biaya ban dalam'))
        &&state.prices.some(row=>normalize(row.note).includes('biaya rantai'))
        &&state.prices.some(row=>normalize(row.note).includes('cakupan komponen belum dirinci')),
        state.prices.map(row=>row.note).join(' | '));
      check('Visit planner contains its three decision-changing states',state.visit.length===3
        &&state.visit.some(x=>normalize(x.text).includes('minggu tutup'))
        &&state.visit.some(x=>normalize(x.text).includes('batas pukul 10 00'))
        &&state.visit.some(x=>normalize(x.text).includes('drop off only')),
        state.visit.map(x=>x.state+': '+x.text.slice(0,140)).join(' | '));
      check('All visit chapters remain visible in reduced-motion/touch presentation',
        state.visit.every(x=>x.display!=='none'&&x.visibility!=='hidden'&&x.opacity>.9&&x.height>0),
        JSON.stringify(state.visit));
      check('Four original component illustrations remain in the static gallery',
        state.componentCards.length===4&&state.componentCards.every(x=>x.svg&&x.alt.trim()),JSON.stringify(state.componentCards));
      check('Five native FAQ disclosures remain',state.details.length===5&&state.details.every(x=>x.question&&x.answer),JSON.stringify(state.details));
      check('Request form is a local draft tool, not a submission endpoint',
        state.form.exists&&state.form.action===null&&state.form.submitButtons===0&&state.form.previewButton,JSON.stringify(state.form));
      for(const entry of contract.colorSequence){
        const section=state.sections.find(x=>x.name===entry.section),token=contract.palette.tokens.find(x=>x.name===entry.dominantToken);
        check('Color sequence covers '+entry.section+' at '+viewport.width,!!section&&!!token);
        if(section&&token)check('Rendered dominant field matches '+token.name+' at '+viewport.width,
          colorMatches(token.hex,parseRgb(section.background)),'expected '+token.hex+', rendered '+section.background);
      }
      check('No horizontal overflow at '+viewport.width,state.width<=state.viewportWidth+1,'scrollWidth='+state.width+', viewport='+state.viewportWidth);
      check('No page errors at '+viewport.width,pageErrors.length===0,pageErrors.join('; '));
      check('Local demo makes no third-party HTTP requests',httpRequests.length===0,httpRequests.join(', '));
      if(!mobile){
        await page.locator('[data-service="Servis lengkap"]').click();
        const selected=await page.locator('#service-interest').inputValue();
        check('Selecting a service from the ledger preselects the local request draft',selected==='Servis lengkap',selected);
        await page.locator('#observed-issue').fill('Ada bunyi saat pedal ditekan.');
        await page.locator('#visit-context').fill('Rencana drop-off setelah akhir pekan.');
        await page.locator('#preview-button').click();
        const output=normalize(await page.locator('#preview-output').innerText());
        check('Preview builds a local service note without sending or storing',
          output.includes('servis lengkap')&&output.includes('bunyi saat pedal ditekan')&&output.includes('setelah akhir pekan')
          &&normalize(await page.locator('#preview-state').innerText()).includes('pratinjau lokal'),
          await page.locator('#preview-output').innerText());
        check('Preview flow still makes no network requests',httpRequests.length===0,httpRequests.join(', '));
        await page.locator('#service-request button[type="reset"]').click();
        await page.waitForTimeout(20);
        check('Reset restores the untouched preview state',normalize(await page.locator('#preview-state').innerText()).includes('belum dibuat'),
          await page.locator('#preview-state').innerText());
      }else{
        await page.locator('#observed-issue').fill('Ada bunyi saat pedal ditekan.');
        await page.locator('#visit-context').fill('Rencana drop-off setelah akhir pekan.');
        await page.locator('#preview-button').click();
        const mobileOutput=normalize(await page.locator('#preview-output').innerText());
        const previewVisible=await page.locator('.request-preview').evaluate(node=>{
          const rect=node.getBoundingClientRect();
          return rect.top>=-1&&rect.top<window.innerHeight&&rect.bottom>0;
        });
        check('Mobile preview creates the local note and brings it into view',
          mobileOutput.includes('bunyi saat pedal ditekan')&&mobileOutput.includes('setelah akhir pekan')
          &&normalize(await page.locator('#preview-state').innerText()).includes('pratinjau lokal')&&previewVisible,
          JSON.stringify({output:await page.locator('#preview-output').innerText(),previewVisible}));
        check('Mobile preview flow still makes no network requests',httpRequests.length===0,httpRequests.join(', '));
      }
      await page.evaluate(()=>scrollTo(0,0));
      const tag=viewport.width+'x'+viewport.height;
      await page.screenshot({path:join(outputDir,tag+'-commercial-top.png')});
      await page.screenshot({path:join(outputDir,tag+'-commercial-full.png'),fullPage:true});
      rendered.push({viewport,state,pageErrors,httpRequests});
      await context.close();
    }
    const noJsContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled:false,reducedMotion:'reduce'});
    const noJs=await noJsContext.newPage(),noJsErrors=[];
    noJs.on('pageerror',error=>noJsErrors.push(error.message));
    await noJs.goto(pathToFileURL(join(siteDir,'index.html')).href,{waitUntil:'load',timeout:30000});
    const noJsState=await noJs.evaluate(()=>({
      width:document.documentElement.scrollWidth,viewportWidth:innerWidth,
      states:[...document.querySelectorAll('#visit [data-pin-state]')].map(node=>{
        const style=getComputedStyle(node),r=node.getBoundingClientRect();
        return {display:style.display,visibility:style.visibility,opacity:Number(style.opacity),height:r.height};
      }),
      pinPosition:getComputedStyle(document.querySelector('#visit [data-pin]')).position,
      photo:[...document.images].some(node=>node.complete&&node.naturalWidth===1280)
    }));
    check('No-JavaScript mobile keeps all three visit facts in visible static flow',
      noJsState.states.length===3&&noJsState.states.every(x=>x.display!=='none'&&x.visibility!=='hidden'&&x.opacity>.9&&x.height>0),JSON.stringify(noJsState.states));
    check('No-JavaScript mobile does not depend on sticky positioning',noJsState.pinPosition!=='sticky',noJsState.pinPosition);
    check('No-JavaScript mobile photo loads without horizontal overflow',
      noJsState.width<=noJsState.viewportWidth+1&&noJsState.photo,JSON.stringify(noJsState));
    check('No-JavaScript page has no runtime errors',noJsErrors.length===0,noJsErrors.join('; '));
    await noJs.screenshot({path:join(outputDir,'390x844-nojs-top.png')});
    await noJsContext.close();
  } finally {
    await browser.close();
  }
  const report={generatedAt:new Date().toISOString(),siteDir,contractVersion:contract.schemaVersion,checks,failures,rendered};
  writeFileSync(join(outputDir,'commercial-v2.7.json'),JSON.stringify(report,null,2)+'\n');
  console.log('v2.7 Roda Pagi commercial QA: '+checks.filter(x=>x.ok).length+'/'+checks.length+' checks passed.');
  console.log('Report: '+join(outputDir,'commercial-v2.7.json'));
  if(failures.length){failures.forEach(x=>console.error('FAIL '+x));process.exitCode=1;}
  else console.log('PASS v2.7 Roda Pagi commercial QA.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1;});
