import { Viewer, EquirectangularAdapter, events } from '@photo-sphere-viewer/core';
import { EquirectangularVideoAdapter } from '@photo-sphere-viewer/equirectangular-video-adapter';
import { VideoPlugin } from '@photo-sphere-viewer/video-plugin';
import { installDragRelease } from './drag-release.js';
import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/video-plugin/index.css';

const $ = id => document.getElementById(id);
let viewer, releaseDrag, active, busy=false, failed=false, position={yaw:0,pitch:0}, zoom=35;
let assets=[];
try {
    const config=JSON.parse(decodeURIComponent(location.hash.slice(1)));
    assets=config.assets.filter(a=>{
        if (!a || !['photo','video'].includes(a.kind) || typeof a.url!=='string' || !a.url) return false;
        const url=new URL(a.url,location.href);
        return ['https:','http:'].includes(url.protocol) && url.origin===location.origin;
    });
} catch { assets=[]; }
if (!assets.length) {
    $('status').textContent='No compatible panorama is available. Check the media and access permissions.';
    $('download').hidden=$('reset').hidden=true;
}
const photo=assets.find(a=>a.kind==='photo'), video=assets.find(a=>a.kind==='video');
$('photo').hidden=!photo; $('video').hidden=!video;

function show(asset) {
    if (!asset || busy || (active===asset && !failed)) return;
    busy=true;
    if (viewer) {
        releaseDrag?.();
        const p=viewer.getPosition(); position={yaw:p.yaw-(active.yawOffset || 0),pitch:p.pitch}; zoom=viewer.getZoomLevel();
        viewer.getPlugin(VideoPlugin)?.pause(); viewer.destroy();
    }
    active=asset; failed=false; $('photo').setAttribute('aria-pressed',String(asset.kind==='photo')); $('video').setAttribute('aria-pressed',String(asset.kind==='video'));
    $('status').hidden=false; $('status').textContent='Loading '+asset.kind+'…';
    $('photo').disabled=$('video').disabled=true;
    $('caption').textContent=asset.kind==='photo' ? `360° photo · ${asset.width} × ${asset.height}` : `360° video · ${Math.round(asset.duration || 0)} seconds · Press play`;
    $('download').href=asset.url;
    const opts={container:$('sphere'),defaultYaw:position.yaw+(asset.yawOffset || 0),defaultPitch:position.pitch,defaultZoomLvl:zoom,minFov:25,maxFov:90,moveInertia:false,keyboard:'always',navbar:asset.kind==='video' ? ['videoPlay','videoVolume','videoTime','zoom'] : ['zoom'],loadingTxt:'Loading panorama…',touchmoveTwoFingers:false};
    if (asset.kind==='video') {
        opts.adapter=EquirectangularVideoAdapter.withConfig({autoplay:false,muted:false,shader:true});
        opts.plugins=[VideoPlugin]; opts.panorama={source:asset.url};
    } else {
        // Complete spheres are validated at intake. MAX embeds an invalid initial FOV of zero;
        // ignoring that display hint avoids a forced close zoom and leaves the source unchanged.
        opts.adapter=EquirectangularAdapter.withConfig({useXmpData:false}); opts.panorama=asset.url;
    }
    try {
        viewer=new Viewer(opts);
        releaseDrag=installDragRelease($('sphere'),viewer);
        viewer.addEventListener(events.ReadyEvent.type,()=>{busy=false;$('status').hidden=true;$('photo').disabled=$('video').disabled=false;},{once:true});
        viewer.addEventListener(events.PanoramaErrorEvent.type,()=>{busy=false;failed=true;$('photo').disabled=$('video').disabled=false;$('status').hidden=false;$('status').textContent='This view could not load. Try the other mode or download the file.';});
    } catch(e) {
        busy=false; failed=true; $('photo').disabled=$('video').disabled=false;
        $('status').textContent='This view could not load. Try Photo or download the file.'; console.error(e);
    }
}
$('photo').addEventListener('click',()=>show(photo)); $('video').addEventListener('click',()=>show(video));
$('reset').addEventListener('click',()=>{viewer?.rotate({yaw:active.yawOffset || 0,pitch:0});viewer?.zoom(35);});
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement) await document.exitFullscreen();else await $('shell').requestFullscreen();}catch(e){$('status').hidden=false;$('status').textContent='Full screen is unavailable in this browser.';}});
show(photo || video);
