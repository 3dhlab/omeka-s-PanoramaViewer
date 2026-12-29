import test from 'node:test';
import assert from 'node:assert/strict';
import { installDragRelease } from './drag-release.js';

class InputEvent extends Event {
    constructor(type, values={}) { super(type); Object.assign(this,values); }
}
function scene() {
    const surface=new EventTarget(), win=new EventTarget(), doc=new EventTarget();
    let captured=null, stops=0, resets=0;
    Object.assign(surface,{dataset:{},matches:s=>s==='canvas.psv-canvas',
        setPointerCapture:id=>captured=id,hasPointerCapture:id=>captured===id,
        releasePointerCapture:()=>captured=null});
    win.MouseEvent=win.KeyboardEvent=InputEvent;
    win.addEventListener('mouseup',()=>resets++);
    const cleanup=installDragRelease(surface,{stopAll:()=>stops++},win,doc);
    const down=()=>surface.dispatchEvent(new InputEvent('pointerdown',{pointerId:1,pointerType:'mouse',button:0}));
    return {surface,win,doc,cleanup,down,get captured(){return captured},get stops(){return stops},get resets(){return resets}};
}
test('release outside the canvas clears capture and cursor without a second click',()=>{
    const s=scene();s.down();assert.equal(s.captured,1);
    s.win.dispatchEvent(new InputEvent('pointerup',{pointerId:1}));
    assert.equal(s.captured,null);assert.equal(s.surface.dataset.dragging,undefined);
    assert.equal(s.stops,1);assert.equal(s.resets,0);s.cleanup();
});
test('a missed mouseup is recovered before an unpressed mouse move',()=>{
    const s=scene();s.down();
    s.win.dispatchEvent(new InputEvent('mousemove',{buttons:1}));assert.equal(s.resets,0);
    s.win.dispatchEvent(new InputEvent('mousemove',{buttons:0}));assert.equal(s.resets,1);
    s.win.dispatchEvent(new InputEvent('mousemove',{buttons:0}));assert.equal(s.resets,1);
    assert.equal(s.captured,null);s.cleanup();
});
for (const reason of ['pointercancel','lostpointercapture','blur','visibilitychange']) {
    test(`${reason} ends dragging, and switching modes removes old listeners`,()=>{
        const s=scene();s.down();
        const node=reason==='lostpointercapture'?s.surface:reason==='visibilitychange'?s.doc:s.win;
        s.doc.hidden=true;node.dispatchEvent(new InputEvent(reason,{pointerId:1}));
        assert.equal(s.resets,1);assert.equal(s.captured,null);s.cleanup();
        const before=s.stops;s.win.dispatchEvent(new InputEvent('blur'));assert.equal(s.stops,before);
    });
}
test('touch gestures remain handled by the viewer',()=>{
    const s=scene();s.surface.dispatchEvent(new InputEvent('pointerdown',{pointerId:2,pointerType:'touch',button:0}));
    assert.equal(s.captured,null);assert.equal(s.stops,0);s.cleanup();
});
