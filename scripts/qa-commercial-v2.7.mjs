#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export function normalize(value) {
  return String(value ?? '').toLocaleLowerCase('id-ID').replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();
}
export function parseHex(hex) {
  const value=String(hex??'').replace(/^#/,'');
  if(/^[0-9a-f]{3}$/i.test(value))return [...value].map(ch=>parseInt(ch+ch,16));
  if(/^[0-9a-f]{6}$/i.test(value))return [parseInt(value.slice(0,2),16),parseInt(value.slice(2,4),16),parseInt(value.slice(4,6),16)];
  return null;
}
export function parseRgb(value) {
  const match=String(value??'').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  return match?[Number(match[1]),Number(match[2]),Number(match[3])]:null;
}
export function colorMatches(hex,rgb,tolerance=3) {
  const expected=parseHex(hex);
  return !!expected&&Array.isArray(rgb)&&expected.every((channel,i)=>Math.abs(channel-rgb[i])<=tolerance);
}
async function main(){
  const siteDir=resolve(process.argv[2]||'test/fixtures/v27-static-site');
  const outputDir=resolve(process.argv[3]||join(siteDir,'qa-v2.7'));
  mkdirSync(outputDir,{recursive:true});
  const contract=JSON.parse(readFileSync(join(siteDir,'visual-contract.json'),'utf8'));
  const indexPath=join(siteDir,'index.html'),checks=[],failures=[],rendered=[];
  const check=(name,ok,detail='')=>{checks.push({name,ok:!!ok,detail});if(!ok)failures.push(name+(detail?' — '+detail:''));};
  const browser=await chromium.launch();
  try{
    for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
      const mobile=viewport.width<760;
      const context=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
      const page=await context.newPage(),pageErrors=[];
      page.on('pageerror',error=>pageErrors.push(error.message));
      await page.goto(pathToFileURL(indexPath).href,{waitUntil:'load',timeout:30000});
      await page.waitForTimeout(30);
      const state=await page.evaluate(()=>{
        const text=node=>(node?.innerText||node?.textContent||'').trim();
        const sections=[...document.querySelectorAll('main [data-section-name],footer[data-section-name]')].map(node=>{
          let current=node,bg='transparent';
          while(current){const color=getComputedStyle(current).backgroundColor;if(color&&color!=='transparent'&&!color.includes('rgba(0, 0, 0, 0)')){bg=color;break;}current=current.parentElement;}
          const r=node.getBoundingClientRect();
          return {name:node.getAttribute('data-section-name'),text:text(node),background:bg,top:r.top,height:r.height};
        });
        const hero=document.querySelector('main [data-section-name="Hero"]');
        const copy=hero?.querySelector('.hero-copy'),photo=hero?.querySelector('.hero-photo'),image=photo?.querySelector('img'),h1=hero?.querySelector('h1');
        const anchors=[...hero?.querySelectorAll('a[href]')||[]].map(node=>{const r=node.getBoundingClientRect();return {label:text(node),href:node.getAttribute('href'),rect:{top:r.top,bottom:r.bottom,width:r.width}};});
        const rect=node=>{if(!node)return null;const r=node.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
        const gallery=[...document.querySelectorAll('[data-section-name="Di Dalam Kursi"] figure')].map(node=>({image:!!node.querySelector('img'),caption:!!node.querySelector('figcaption'),alt:node.querySelector('img')?.alt||'',src:node.querySelector('img')?.getAttribute('src')||''}));
        const faq=[...document.querySelectorAll('.faq article,.faq details')].map(text);
        const img=[...document.images].map(node=>({src:node.getAttribute('src'),loaded:node.complete&&node.naturalWidth>0,alt:node.alt}));
        const service=document.querySelector('#service'),form=document.querySelector('#booking-form');
        return {
          width:document.documentElement.scrollWidth,viewportWidth:innerWidth,
          sections,hero:{text:text(hero),h1:text(h1),copyRect:rect(copy),photoRect:rect(image),imageLoaded:!!image?.complete&&!!image?.naturalWidth,caption:text(photo?.parentElement?.querySelector('figcaption')),anchors},
          gallery,faq,people:text(document.querySelector('.team-line')),credits:text(document.querySelector('footer')),images:img,
          booking:{exists:!!form,action:form?.getAttribute('action')??null,submitButtons:form?.querySelectorAll('button[type="submit"]').length??0,serviceOptions:service?[...service.options].map(o=>({value:o.value,label:text(o)})):[]},
          process:text(document.querySelector('[data-section-name="Cara Booking"]')),
          priceBoard:text(document.querySelector('[data-section-name="Layanan & Harga"]')),
          hours:text(document.querySelector('[data-section-name="Jam & Lokasi"]'))
        };
      });
      const heroSection=state.sections.find(x=>x.name==='Hero');
      const primary=state.hero.anchors.find(x=>x.href===contract.hero.primaryCTA.destination&&normalize(x.label)===normalize(contract.hero.primaryCTA.label));
      const secondary=state.hero.anchors.find(x=>x.href===contract.hero.secondaryCTA.destination&&normalize(x.label)===normalize(contract.hero.secondaryCTA.label));
      check('Hero primary CTA has the contracted label and destination at '+viewport.width,!!primary,JSON.stringify(state.hero.anchors));
      check('Hero secondary CTA has the contracted label and destination at '+viewport.width,!!secondary,JSON.stringify(state.hero.anchors));
      check('Hero headline matches the three contracted lines at '+viewport.width,normalize(state.hero.h1)===normalize(contract.hero.h1Lines.join(' ')),state.hero.h1);
      check('Hero photo is loaded and captioned honestly at '+viewport.width,state.hero.imageLoaded&&normalize(state.hero.caption).includes('bukan dokumentasi'),state.hero.caption);
      check('Hero evidence and regular hours are visible at '+viewport.width,normalize(heroSection?.text).includes(normalize(contract.hero.evidence))&&normalize(heroSection?.text).includes('selasa minggu 09 00 20 00'),heroSection?.text.slice(0,400));
      if(mobile){
        check('Mobile photo appears before the copy panel',state.hero.photoRect&&state.hero.copyRect&&state.hero.photoRect.top<state.hero.copyRect.top);
        check('Mobile hero image is a full-width 22vh band',state.hero.photoRect&&state.hero.photoRect.width>=viewport.width-2&&state.hero.photoRect.height>=150&&state.hero.photoRect.height<=220,JSON.stringify(state.hero.photoRect));
        check('Mobile primary CTA remains inside the first viewport',!!primary&&primary.rect.bottom<=viewport.height,JSON.stringify(primary?.rect));
      }else{
        const share=state.hero.copyRect&&state.hero.photoRect?state.hero.copyRect.width/(state.hero.copyRect.width+state.hero.photoRect.width):0;
        check('Desktop hero keeps the editorial 58/42 relationship',share>=0.53&&share<=0.63,'copy share '+(share*100).toFixed(1)+'%');
      }
      check('Gallery contains the required distinct, captioned photo figures at '+viewport.width,state.gallery.length>=contract.proof.galleryMin&&state.gallery.every(x=>x.image&&x.caption&&x.alt.trim())&&new Set(state.gallery.map(x=>x.src)).size===state.gallery.length,'gallery figures '+state.gallery.length);
      check('FAQ content meets its declared minimum at '+viewport.width,state.faq.length>=contract.proof.faqMin,'FAQ entries '+state.faq.length);
      for(const person of contract.proof.namedPeople){
        check('Named barber and specialty appear: '+person.name+' at '+viewport.width,normalize(state.people).includes(normalize(person.name))&&normalize(state.people).includes(normalize(person.specialty)),state.people);
      }
      for(const entry of contract.colorSequence){
        const section=state.sections.find(x=>x.name===entry.section);
        const token=contract.palette.tokens.find(x=>x.name===entry.dominantToken);
        check('Color sequence includes section '+entry.section+' at '+viewport.width,!!section);
        if(section&&token)check('Dominant token '+token.name+' is rendered at '+viewport.width, colorMatches(token.hex,parseRgb(section.background)), 'expected '+token.hex+', rendered '+section.background);
      }
      check('All five service prices are visible at '+viewport.width,['Rp45.000','Rp65.000','Rp30.000','Rp95.000','Rp35.000'].every(v=>normalize(state.priceBoard).includes(normalize(v))),state.priceBoard);
      check('Opening hours, Monday closure and address are visible at '+viewport.width,normalize(state.hours).includes('selasa')&&normalize(state.hours).includes('09 00')&&normalize(state.hours).includes('20 00')&&normalize(state.hours).includes('senin tutup')&&normalize(state.hours).includes('prawirotaman no 14'),state.hours);
      check('Same-day 10.00 cutoff is visible at '+viewport.width,normalize(state.process).includes('10 00'),state.process);
      check('All local image assets load and have useful alt text at '+viewport.width,state.images.length>0&&state.images.every(x=>x.loaded&&x.alt.trim()),JSON.stringify(state.images));
      check('Every declared image asset is used in the rendered page at '+viewport.width,contract.imagery.every(item=>state.images.some(image=>image.src===item.localFile||image.src.endsWith(String(item.localFile).split('/').pop()))),'A declared imagery.localFile should be present in the rendered HTML.');
      check('Footer attributes every declared asset and its licence at '+viewport.width,contract.imagery.every(item=>{
        const source=String(item.source||'').replace(/^Wikimedia Commons\s*[—-]\s*/,'').replaceAll('"','');
        const license=String(item.rights||'').match(/CC BY(?:-SA)?\s*[\w.]+/i)?.[0]||'';
        return source&&license&&normalize(state.credits).includes(normalize(source))&&normalize(state.credits).includes(normalize(license));
      }),'Photo title, creator and CC licence must be visible.');
      check('Booking form is local demo only and has no server action at '+viewport.width,state.booking.exists&&state.booking.action===null&&state.booking.submitButtons===1&&normalize(state.sections.find(x=>x.name==='Booking (form)')?.text).includes('tidak mengirim'),JSON.stringify(state.booking));
      check('No horizontal overflow at '+viewport.width,state.width<=state.viewportWidth+1,'scrollWidth '+state.width+' vs '+state.viewportWidth);
      check('No page errors at '+viewport.width,pageErrors.length===0,pageErrors.join('; '));
      if(!mobile){
        const service=page.locator('#service');
        await service.selectOption('65000');
        const price=await page.locator('#service-price').innerText();
        check('Service selection updates the live price',normalize(price).includes('rp65 000'),price);
        await service.selectOption('');
        await page.locator('#booking-form button[type="submit"]').click();
        const empty=await page.locator('#booking-feedback').innerText();
        check('Empty form reports every missing field visibly',normalize(empty).includes('nama belum diisi')&&normalize(empty).includes('layanan belum dipilih')&&normalize(empty).includes('barber belum dipilih')&&normalize(empty).includes('tanggal belum dipilih'),empty);
        await page.locator('#customer-name').fill('Raka Demo');
        await service.selectOption('65000');
        await page.locator('#barber').selectOption({label:'Bimo'});
        await page.locator('#visit-date').fill('2027-01-04');
        await page.locator('#booking-form button[type="submit"]').click();
        const monday=await page.locator('#booking-feedback').innerText();
        check('Monday is rejected and the hero pill agrees',normalize(monday).includes('kami tutup hari senin')&&normalize(await page.locator('#availability-pill').innerText()).includes('senin tutup'),monday);
        await page.locator('#visit-date').fill('2027-01-05');
        await page.locator('#booking-form button[type="submit"]').click();
        const confirmation=await page.locator('#booking-feedback').innerText();
        check('Valid selection produces an honest demo-only confirmation',normalize(confirmation).includes('demo saja')&&normalize(confirmation).includes('tidak dikirim')&&normalize(confirmation).includes('rp65 000'),confirmation);
        await page.evaluate(() => { const NativeDate=window.Date; const fixed=new NativeDate(2027,0,5,11,30,0).getTime(); window.Date=class extends NativeDate { constructor(...args){if(args.length)super(...args);else super(fixed);} static now(){return fixed;} }; });
        await page.locator('#visit-date').fill('2027-01-05');
        await page.locator('#booking-form button[type="submit"]').click();
        const afterCutoff=await page.locator('#booking-feedback').innerText();
        check('Same-day selection after 10.00 moves to the next open day',await page.locator('#visit-date').inputValue()==='2027-01-06'&&normalize(afterCutoff).includes('batas booking hari yang sama sudah lewat pukul 10 00'),afterCutoff);
      }
      const tag=String(viewport.width)+'x'+String(viewport.height);
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:join(outputDir,tag+'-commercial-top.png')});
      await page.screenshot({path:join(outputDir,tag+'-commercial-full.png'),fullPage:true});
      rendered.push({viewport,state,pageErrors});
      await context.close();
    }
  }finally{await browser.close();}
  const report={generatedAt:new Date().toISOString(),siteDir,contractVersion:contract.schemaVersion,checks,failures,rendered:rendered.map(x=>({viewport:x.viewport,pageErrors:x.pageErrors,sections:x.state.sections,hero:x.state.hero,images:x.state.images}))};
  writeFileSync(join(outputDir,'commercial-v2.7.json'),JSON.stringify(report,null,2)+'\n');
  console.log('v2.7 commercial QA: '+checks.filter(x=>x.ok).length+'/'+checks.length+' checks passed.');
  console.log('Report: '+join(outputDir,'commercial-v2.7.json'));
  if(failures.length){failures.forEach(x=>console.error('FAIL '+x));process.exitCode=1;}
  else console.log('PASS v2.7 commercial QA.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(error=>{console.error(error);process.exitCode=1;});
