// PSV 5 uses mouse events and assumes it receives every mouseup. Bridge pointer
// cancellation/focus loss to that public event interface without touching its state.
export function installDragRelease(surface, viewer, win=window, doc=document) {
    let pointer=null, target=null;
    const listeners=[];
    function listen(node, type, fn) {
        const options={capture:true};
        node.addEventListener(type,fn,options);
        listeners.push(()=>node.removeEventListener(type,fn,options));
    }
    function finish(cancelled=false) {
        if (pointer===null) return;
        const id=pointer, captured=target;
        pointer=null; target=null; delete surface.dataset.dragging;
        if (cancelled) {
            // Out-of-bounds coordinates suppress PSV's click action on cancellation.
            win.dispatchEvent(new win.MouseEvent('mouseup',{clientX:-100000,clientY:-100000,button:0,buttons:0}));
        }
        viewer.stopAll();
        try { if (captured.hasPointerCapture(id)) captured.releasePointerCapture(id); } catch {}
    }
    listen(surface,'pointerdown',e=>{
        if (e.pointerType==='touch' || e.button!==0 || !e.target.matches('canvas.psv-canvas')) return;
        finish(true);
        pointer=e.pointerId; target=e.target; surface.dataset.dragging='true';
        try { target.setPointerCapture(pointer); } catch {}
    });
    listen(win,'pointerup',e=>{if(e.pointerId===pointer) finish();});
    listen(win,'pointercancel',e=>{if(e.pointerId===pointer) finish(true);});
    listen(surface,'lostpointercapture',e=>{if(e.pointerId===pointer) finish(true);});
    // Fallback for browsers which lose capture or release outside their window.
    listen(win,'mousemove',e=>{if(pointer!==null && !(e.buttons & 1)) finish(true);});
    listen(win,'blur',()=>{
        finish(true); viewer.stopAll();
        win.dispatchEvent(new win.KeyboardEvent('keyup'));
    });
    listen(doc,'visibilitychange',()=>{if(doc.hidden) finish(true);});
    listen(surface,'dragstart',e=>e.preventDefault());
    return ()=>{finish(true);listeners.forEach(remove=>remove());};
}
