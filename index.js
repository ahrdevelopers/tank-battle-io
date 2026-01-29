"use strict";
window.GPC = {}, window.GPC.appid = "", 
window.GPC.isPreview = !0, window.GPC.platform = "OhayoMiniGame", 
window.GPC.uuid = "", 
window.screenOrientation = "sensor_landscape";
let detecter = setInterval(()=>{
    if(innerHeight < innerWidth && typeof gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined'){
            loadLib("libs/min/laya.core.min.js"), 
            loadLib("libs/min/laya.ani.min.js"), 
            loadLib("libs/min/laya.html.min.js"), 
            loadLib("libs/min/laya.ui.min.js"), 
            loadLib("libs/min/laya.d3.min.js"), 
            loadLib("libs/min/laya.physics3D.min.js"), 
            loadLib("gajs/GA.js"), 
            loadLib("js/papaparse.js"), 
            ShowInter(()=>{
                loadLib("js/bundle.js");
            });
            clearInterval(detecter);
        }
}, 100);