"use strict";
class AndroidProxy {
    constructor() {
        this.compatibleMethods = ["onShareMessageToFriend", "showShareMenu", "onShareTimeline", "onShareAppMessage", "getUpdateManager", "onTouchEnd", "onTouchStart", "offTouchStart", "offTouchEnd", "triggerGC"], this.bridge = null, this.isSplashAdEnd = !1, this.splashAdEndCallback = null, this.callbacks = new Map, this.times = 0, console.log("AndroidProxy ts is constructed."), this.compatibleMethods.forEach(e => {
            this[e] = (() => {
                console.log(`Android 暂不支持${e}`)
            })
        });
        try {
            this.bridge = PlatformClass.createClass("com.kariqu.game.Proxy")
        } catch (e) {}
    }
    setUserId(e) {
        this.native("setUserId", "(Ljava/lang/String;)V", e)
    }
    setSplashAdEnd() {
        this.isSplashAdEnd = !0, this.splashAdEndCallback && this.splashAdEndCallback(), this.splashAdEndCallback = null
    }
    afterSplashAd(e) {
        this.isSplashAdEnd ? e() : this.splashAdEndCallback = e
    }
    native(e, t, ...o) {
        console.log("call android native " + e + " " + t + " " + o.join(","));
        try {
            return this.bridge ? (o.forEach(e => {
                "number" == typeof e && (e *= 1)
            }), this.bridge.call(e, ...o)) : jsb.reflection.callStaticMethod("com/kariqu/game/Proxy", e, t, ...o)
        } catch (e) {}
    }
    callCallback(e, ...t) {
        if (this.callbacks.has(e)) try {
            this.callbacks.get(e)(...t)
        } catch (e) {
            console.error(e)
        } finally {
            this.callbacks.delete(e)
        }
    }
    uuid() {
        return this.times++, Date.now() + "-" + this.times
    }
    onShow(e) {}
    offShow(e) {}
    onHide(e) {}
    offHide(e) {}
    getSystemInfoSync() {
        return JSON.parse(this.native("getSystemInfoSync", "()Ljava/lang/String;"))
    }
    getLaunchOptionsSync() {
        var e;
        return JSON.parse(null !== (e = this.native("getLaunchOptionsSync", "()Ljava/lang/String;")) && void 0 !== e ? e : "{}")
    }
    exitMiniProgram() {
        this.native("exitMiniProgram", "()V")
    }
    showRewardVideoAd(e) {
        let t = "showRewardVideoAd:" + this.uuid();
        this.callbacks.set(t, e);
        let o = "showRewardVideoAd:show:" + this.uuid();
        this.callbacks.set(o, e), this.native("showRewardVideoAd", "(Ljava/lang/String;Ljava/lang/String;)V", o, t)
    }
    showFullScreenVideoAd() {
        this.native("showFullScreenVideoAd", "()V")
    }
    showInterstitialAd() {
        this.native("showInterstitialAd", "()V")
    }
    showBanner(e, t, o, a) {
        this.native("showBanner", "(ZZZZ)V", Math.round(e), Math.round(t), Math.round(o), Math.round(a))
    }
    hideBanner() {
        this.native("hideBanner", "()V")
    }
    hideAllBanner() {
        this.native("hideAllBanner", "()V")
    }
    resumeShowBanner() {
        this.native("resumeShowBanner", "()V")
    }
    clearAllBanner() {
        this.native("clearAllBanner", "()V")
    }
    showNativeAd(e) {
        var t, o, a, i;
        this.native("showNativeAd", "(Ljava/lang/String;)V", JSON.stringify({
            offsetX: null !== (t = e.offsetX) && void 0 !== t ? t : 0,
            offsetY: null !== (o = e.offsetY) && void 0 !== o ? o : 0,
            width: null !== (a = e.width) && void 0 !== a ? a : 0,
            height: null !== (i = e.height) && void 0 !== i ? i : 0
        }))
    }
    hideNativeAd() {
        this.native("hideNativeAd", "()V")
    }
    loadOppoNativeAd(e) {
        let t = "loadNativeAd:" + this.uuid();
        this.callbacks.set(t, o => {
            e && e(o), this.callbacks.delete(t)
        }), this.native("loadOppoNative", "(Ljava/lang/String;)V", t)
    }
    reportOppoNativeAdShow(e) {
        this.native("reportOppoNativeAdShow", "(Ljava/lang/String;)V", e)
    }
    reportOppoNativeAdClick(e) {
        this.native("reportOppoNativeAdClick", "(Ljava/lang/String;)V", e)
    }
    destroyOppoNativeAd(e) {
        this.native("closeOppoNativeAd", "(Ljava/lang/String;)V", e)
    }
    createInterstitialAd(e) {
        return {}
    }
    showToast(e) {
        this.native("showToast", "(Ljava/lang/String;)V", JSON.stringify(e))
    }
    showModal(e) {
        var t, o;
        let a = "showModal:" + this.uuid();
        this.native("showModal", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e.title, e.content, null !== (t = e.confirmText) && void 0 !== t ? t : "确认", e.showCancel ? null !== (o = e.cancelText) && void 0 !== o ? o : "取消" : "", a), this.callbacks.set(a, e.success)
    }
    showLoading(e) {
        this.native("showLoading", "(Ljava/lang/String;)V", JSON.stringify(e))
    }
    hideLoading(e) {
        this.native("showLoading", "()V")
    }
    showShareMenu(e) {
        this.native("showShareMenu", "()V")
    }
    shareAppMessage(e) {
        this.native("shareAppMessage", "(Ljava/lang/String;)V", JSON.stringify(e))
    }
    getUserInfo(e) {}
    getWeChatOpenId(e) {
        let t = "getWeChatOpenId:" + this.uuid();
        this.callbacks.set(t, o => {
            var a;
            e(null !== (a = o.openid) && void 0 !== a ? a : ""), this.callbacks.delete(t)
        }), this.native("getWeChatOpenId", "(Ljava/lang/String;)V", t)
    }
    login(e) {
        let t = "login:success:" + this.uuid();
        this.callbacks.set(t, e.success);
        let o = "login:fail:" + this.uuid();
        this.callbacks.set(o, e.fail);
        let a = "login:complete:" + this.uuid();
        this.callbacks.set(a, () => {
            this.callbacks.delete(t), this.callbacks.delete(o), this.callbacks.delete(a)
        }), this.native("login", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", t, o, a)
    }
    setKeepScreenOn(e) {}
    vibrateShort(e) {
        this.native("vibrateShort", "()V")
    }
    vibrateLong(e) {
        this.native("vibrateLong", "()V")
    }
    setClipboardData(e) {
        this.native("setClipboardData", "(Ljava/lang/String;)V", e.data)
    }
    getClipboardData(e) {
        try {
            e.success({
                data: this.native("getClipboardData", "()Ljava/lang/String;")
            })
        } catch (e) {}
    }
    getBatteryInfo(e) {}
    getBatteryInfoSync() {
        return {
            level: 0,
            isCharging: !1
        }
    }
    onOceanEngineInit() {
        this.native("onOceanEngineInit", "()V")
    }
    reportKeyAction(e) {
        e ? this.native("reportKeyAction", "(Ljava/lang/String;)V", e) : this.native("reportKeyAction", "()V")
    }
    onOceanEngineRegister(e, t) {
        this.native("onOceanEngineRegister", "(Ljava/lang/String;Z)V", e, t)
    }
    onOceanEnginePurchase(e, t) {
        this.native("onOceanEnginePurchase", "(Ljava/lang/String;Z)V", e, t)
    }
    jumpLeisureSubject() {
        this.native("jumpLeisureSubject", "()V")
    }
    exitApplication() {
        this.native("exitApplication", "()V")
    }
}
var GA;
window.kariqu_android_proxy = new AndroidProxy,
    function(e) {
        let t, o, a, i;
        ! function(e) {
            e.SaveLog = "krq://log.17tcw.com/collect/pushEvents", e.SaveRedirect = "krq://game.17tcw.com/xyx/statis/reqSaveRedirect", e.GetNativationConfig = "krq://game.17tcw.com/default/redirect/list", e.GameConfig = "krq://game.17tcw.com/default/extra/getNewConfigs", e.SaveShare = "krq://game.17tcw.com/xyx/statis/reqBeginShare", e.GetShareConfig = "krq://game.17tcw.com/xyx/basic/reqFenxiang", e.GetUUID = "krq://game.17tcw.com/game/wechat", e.GetRewardConfig = "krq://game.17tcw.com/default/game/getShareStrategy", e.GameUrl = "krq://game.17tcw.com", e.GetOpenId = "krq://game.17tcw.com/default/login/authorize", e.UploadClickShare = "krq://game.17tcw.com/default/game/clickShare"
        }(t = e.Urls || (e.Urls = {})),
        function(e) {
            e.Default = "Default", e.CocosCreator = "CocosCreator", e.LayaAir = "LayaAir"
        }(o = e.EngineType || (e.EngineType = {})),
        function(e) {
            e.Default = "Default", e.WeChat = "WeChat", e.QQ = "QQ", e.OPPO = "OPPO", e.Vivo = "Vivo", e.QuTouTiao = "QuTouTiao", e.QuTouTiaoAndroid = "QuTouTiaoAndroid", e.ByteDance = "ByteDance", e.YueYou = "YueYou", e.KuaiKan = "KuaiKan", e.BaoQu = "BaoQu", e.Android = "Android", e.iOS = "iOS", e.UCMiniGame = "UCMiniGame", e.LianShangMiniGame = "LianShangMiniGame", e.Kwaigame = "Kwaigame", e.OhayoMiniGame = "OhayoMiniGame"
        }(a = e.Platform || (e.Platform = {})),
        function(e) {
            e.None = "", e.AppStore = "AppStore", e.AndroidOfficial = "AndroidOfficial", e.OPPO = "OPPO", e.M4399 = "M4399", e.M233 = "M233", e.HaoYouKuaiBao = "HaoYouKuaiBao", e.BaMenShenQi = "BaMenShenQi", e.YingYongBao = "YingYongBao", e.XiaoMi = "XiaoMi"
        }(i = e.DistributionChannel || (e.DistributionChannel = {}))
    }(GA || (GA = {})),
    function(e) {
        e.Info = new class {
            constructor() {
                this.debugLog = !1, this.isPreview = !1, this.appId = "", this.platform = e.Platform.Default, this.engine = e.EngineType.Default, this.distributionChannel = e.DistributionChannel.None, this.channelId = "", this.channelKey = "", this.UUID = "", this.underCheck = !1, this.resolution = {
                    width: 0,
                    height: 0
                }, this.sharePath = "", this.nickname = "", this.avatar = "", this.scene = "", this.sceneWithSourceAppId = "", this.gameInBackground = !1, this.pageList = [], this.shareOption = null, this.shareTimes = 0, this.shareTime = 0, this.withoutRewardVideoAd = !1, this.version = "1.0.0", this.videoTopics = [], this.rewardConfigOriginData = new Map, this.rewardUserData = {
                    time: 0,
                    data: new Map
                }, this.shareData = [{
                    id: "",
                    templateId: "",
                    title: "",
                    url: ""
                }], this.shareFailTips = ["分享失败，请分享到群"]
            }
        }
    }(GA || (GA = {})),
    function(e) {
        function setOpenId(t) {
            e.Info.openId = t, e.PA.setStorageSync("LocalOpenId", e.Info.openId)
        }

        function randomShare(t) {
            var o, a, i, n, s, r, l;
            e.Info.shareOption = t, e.Info.shareTime = Date.now();
            let d = null;
            e.Info.shareData.length > 0 && (d = e.Info.shareData[e.rand(0, e.Info.shareData.length - 1)]), e.Info.isPreview ? (null === (o = e.Info.shareOption) || void 0 === o || o.result({
                reward: !0
            }), e.Info.shareOption = null) : (e.PA.shareAppMessage({
                templateId: null !== (a = d.templateId) && void 0 !== a ? a : "",
                title: null !== (i = d.title) && void 0 !== i ? i : "",
                imageUrl: null !== (n = d.url) && void 0 !== n ? n : "",
                query: `shareid=${null!==(s=d.id)&&void 0!==s?s:0}&openid=${e.Info.openId}&tm=${Date.now().toFixed()}&${e.Info.sharePath}${t.query?"&":""}${null!==(r=t.query)&&void 0!==r?r:""}`,
                success: e => {
                    console.log("分享接口成功回调，暂不开放")
                },
                fail: () => {
                    var t;
                    null === (t = e.Info.shareOption) || void 0 === t || t.result({
                        reward: !1
                    })
                }
            }), e.request({
                url: e.Urls.SaveShare,
                method: "POST",
                data: {
                    Openid: e.Info.openId,
                    ShareId: d.id,
                    ShareTm: Date.now().toFixed()
                }
            }), e.sentLog("分享", null, {
                "触发点": null !== (l = t.tag) && void 0 !== l ? l : "未知"
            }))
        }

        function getShareNotice() {
            var t;
            let o = "";
            return (null === (t = null === e.Info || void 0 === e.Info ? void 0 : e.Info.shareFailTips) || void 0 === t ? void 0 : t.length) > 0 ? (o = e.Info.shareFailTips.shift(), e.Info.shareFailTips.push(o)) : o = "分享失败，请分享到新的群", o
        }

        function uploadGameTime() {
            let t = Math.round((Date.now() - e.Info.lastGameTimeUploadTimestamp) / 1e3);
            e.sentLog("onlinetime", t, {
                scene: e.Info.sceneWithSourceAppId
            }), e.Info.lastGameTimeUploadTimestamp = Date.now()
        }

        function loadRewardUserLocalData() {
            try {
                let t = e.PA.getStorageSync("RewardUserData");
                if (!t || "" == t) throw "loadRewardUserData:本地RewardUserData不存在";
                try {
                    let o = JSON.parse(t);
                    if (!(o.time > e.Info.rewardUserData.time && e.isToday(o.time))) throw "数据已过期";
                    if (e.Info.rewardUserData.time = o.time, e.Info.rewardUserData.data.clear(), o.data.length <= 0) throw "数据为空";
                    o.data.forEach(t => {
                        e.Info.rewardUserData.data.set(t.tag, {
                            currIndex: t.currIndex,
                            currCount: t.currCount
                        })
                    }), e.Info.rewardConfigOriginData.forEach((t, o, a) => {
                        e.Info.rewardUserData.data.has(o) || e.Info.rewardUserData.data.set(o, {
                            currIndex: 0,
                            currCount: 0
                        })
                    })
                } catch (e) {
                    throw "loadRewardUserData:本地RewardUserData数据解析失败"
                }
            } catch (t) {
                e.log(t), e.Info.rewardUserData.time = Date.now(), e.Info.rewardUserData.data.clear(), e.Info.rewardConfigOriginData.forEach((t, o, a) => {
                    t.rule.length > 0 && e.Info.rewardUserData.data.set(o, {
                        currIndex: 0,
                        currCount: 0
                    })
                })
            }
            e.log("RewardUserData", e.Info.rewardUserData)
        }
        window.GA = e, e.PA = null, e.init = function(t) {
            if (console.log("GA Version:" + e.version + " buildTime:" + e.buildTime), "" == e.Info.appId) {
                let o = new Promise(o => {
                    var a, i, n, s, r, l, d, h, c, f, u, g, m, p, v, w, I, P, S;
                    e.log("init ", t), e.Info.debugLog = null !== (a = t.debugLog) && void 0 !== a && a, e.Info.isPreview = t.isPreview, e.Info.appId = t.appId, e.Info.platform = t.platform, e.Info.engine = t.engine, e.Info.channelKey = t.channelKey, e.Info.UUID = t.uuid, e.Info.resolution.width = t.resolution.width ? t.resolution.width : 0, e.Info.resolution.height = t.resolution.height ? t.resolution.height : 0, e.Info.sharePath = t.sharePath, e.Info.withoutRewardVideoAd = !!t.withoutRewardVideoAd, e.Info.version = t.version ? t.version : "1.0.0";
                    let A = null;
                    switch (e.Info.platform) {
                        case e.Platform.Android:
                            A = kariqu_android_proxy;
                            break;
                        case e.Platform.WeChat:
                            A = null !== (i = window.wx) && void 0 !== i ? i : {};
                            break;
                        case e.Platform.QQ:
                            A = null !== (n = window.qq) && void 0 !== n ? n : {};
                            break;
                        case e.Platform.iOS:
                            A = kariqu_ios_proxy;
                            break;
                        case e.Platform.OPPO:
                        case e.Platform.Vivo:
                            A = null !== (s = window.qg) && void 0 !== s ? s : {};
                            break;
                        case e.Platform.ByteDance:
                            A = null !== (r = window.tt) && void 0 !== r ? r : {};
                            break;
                        case e.Platform.Kwaigame:
                            A = null !== (l = window.ks) && void 0 !== l ? l : {}
                    }
                    if (e.PA = new e.PAClass, e.PA.init(A), e.isPlatform(e.Platform.OhayoMiniGame));
                    else {
                        e.isPlatform([e.Platform.Android, e.Platform.iOS]) && (e.Info.appId = null !== (c = null === (h = null === (d = e.PA.getLaunchOptionsSync()) || void 0 === d ? void 0 : d.query) || void 0 === h ? void 0 : h.appId) && void 0 !== c ? c : e.Info.appId, e.Info.distributionChannel = null !== (g = null === (u = null === (f = e.PA.getLaunchOptionsSync()) || void 0 === f ? void 0 : f.query) || void 0 === u ? void 0 : u.distributionChannel) && void 0 !== g ? g : e.Info.distributionChannel);
                        try {
                            let t = null === (m = e.PA.getSystemInfoSync) || void 0 === m ? void 0 : m.call(e.PA);
                            t.windowWidth / t.windowHeight > e.Info.resolution.width / e.Info.resolution.height ? e.Info.resolution.width = Math.round(t.windowWidth * e.Info.resolution.height / t.windowHeight) : e.Info.resolution.height = Math.round(t.windowHeight * e.Info.resolution.width / t.windowWidth)
                        } catch (e) {
                            console.error(e)
                        }! function() {
                            var t;
                            try {
                                let o = e.PA.getLaunchOptionsSync();
                                o.scene ? (e.Info.scene = o.scene + "", e.Info.sceneWithSourceAppId = o.scene + "") : o.from && e.isPlatform([e.Platform.Kwaigame]) && (e.Info.scene = o.from + "", e.Info.sceneWithSourceAppId = o.from + ""), (null == o ? void 0 : o.query) && o.query[e.Info.channelKey] && (e.Info.channelId = `${e.Info.channelKey}=${o.query[e.Info.channelKey]}`), (null == o ? void 0 : o.referrerInfo) && (e.Info.sourceAppid = null !== (t = o.referrerInfo.appId) && void 0 !== t ? t : "", e.Info.sourceAppid.length > 0 && (e.Info.sceneWithSourceAppId = e.Info.scene + "_" + e.Info.sourceAppid))
                            } catch (e) {
                                console.error(e)
                            }
                        }();
                        try {
                            null === (p = e.PA.setKeepScreenOn) || void 0 === p || p.call(e.PA, {
                                keepScreenOn: !0
                            }), e.PA.onShow(() => {
                                var t, o, a, i, n, s, r, l, d, h, c, f;
                                if (e.Info.gameInBackground = !1, e.Info.lastGameTimeUploadTimestamp = Date.now(), null === (t = e.PA.setKeepScreenOn) || void 0 === t || t.call(e.PA, {
                                        keepScreenOn: !0
                                    }), null === (o = e.Info.shareOption) || void 0 === o ? void 0 : o.result) {
                                    e.Info.shareTimes++;
                                    let t = null !== (n = null === (a = e.Info.rewardConfigOriginData) || void 0 === a ? void 0 : a.get(null === (i = e.Info.shareOption) || void 0 === i ? void 0 : i.tag)) && void 0 !== n ? n : null === (s = e.Info.rewardConfigOriginData) || void 0 === s ? void 0 : s.get("SCORE_STRATEGY");
                                    try {
                                        let o = null !== (l = null == t ? void 0 : t.shareSuccessRate[Math.min(e.Info.shareTimes - 1, (null === (r = null == t ? void 0 : t.shareSuccessRate) || void 0 === r ? void 0 : r.length) - 1)]) && void 0 !== l ? l : 0,
                                            a = Math.random() < o / 100;
                                        if (!a) {
                                            let o = null !== (h = 1e3 * (null == t ? void 0 : t.shareSuccessTime[Math.min(e.Info.shareTimes - 1, (null === (d = null == t ? void 0 : t.shareSuccessTime) || void 0 === d ? void 0 : d.length) - 1)])) && void 0 !== h ? h : 5e3;
                                            Date.now() - e.Info.shareTime >= o && o >= 0 && (a = !0)
                                        }
                                        try {
                                            e.Info.shareOption.result({
                                                reward: a
                                            })
                                        } catch (e) {}
                                        a ? (e.Info.shareTimes = 0, e.Info.shareOption = null) : (null === (f = null === (c = e.Info.shareOption) || void 0 === c ? void 0 : c.showFailTip) || void 0 === f || f) && e.PA.showModal({
                                            title: "提示",
                                            content: getShareNotice(),
                                            showCancel: !0,
                                            cancelText: "返回游戏",
                                            confirmText: "去分享",
                                            success: t => {
                                                t.cancel ? e.Info.shareOption = null : randomShare(e.Info.shareOption)
                                            }
                                        })
                                    } catch (e) {}
                                }
                            }), e.PA.onHide(() => {
                                e.Info.gameInBackground = !0, e.Info.openId && uploadGameTime(),
                                    function() {
                                        try {
                                            e.Info.rewardUserData.time = Date.now();
                                            let t = {
                                                time: 0,
                                                data: []
                                            };
                                            t.time = e.Info.rewardUserData.time, e.Info.rewardUserData.data.forEach((e, o, a) => {
                                                t.data.push({
                                                    tag: o,
                                                    currIndex: e.currIndex,
                                                    currCount: e.currCount
                                                })
                                            }), e.PA.setStorageSync("RewardUserData", JSON.stringify(t))
                                        } catch (e) {
                                            console.error(e)
                                        }
                                    }()
                            }), setInterval(() => {
                                e.Info.gameInBackground || uploadGameTime()
                            }, 1e3 * Math.max(null !== (v = t.uploadGameTimeIntervals) && void 0 !== v ? v : 10, 10)), setInterval(() => {
                                e.Info.pageList.length > 0 && (e.Info.pageList[e.Info.pageList.length - 1].time += 1)
                            }, 1e3), null === (w = e.PA.showShareMenu) || void 0 === w || w.call(e.PA, {
                                menus: ["shareAppMessage", "shareTimeline"]
                            }), null === (I = e.PA.onShareMessageToFriend) || void 0 === I || I.call(e.PA, e => {
                                console.log("onShareMessageToFriend:", e.success, e.errMsg)
                            });
                            let o = (t, o) => {
                                try {
                                    let a = "",
                                        i = {
                                            id: "",
                                            title: "",
                                            url: ""
                                        },
                                        n = {};
                                    return "video" == (t = null != t ? t : {
                                        channel: ""
                                    }).channel ? (a = `openid=${e.Info.openId}&tm=${Date.now().toFixed()}&${e.Info.channelKey}=10001`, n = {
                                        videoTopics: e.Info.videoTopics
                                    }, e.sentLog("拍抖音", null, {
                                        "触发点": o
                                    })) : (i = e.Info.shareData[e.rand(0, e.Info.shareData.length - 1)], e.request({
                                        url: e.Urls.SaveShare,
                                        method: "POST",
                                        data: {
                                            Openid: e.Info.openId,
                                            ShareId: i.id,
                                            ShareTm: Date.now().toFixed()
                                        }
                                    }), a = `shareid=${i.id}&openid=${e.Info.openId}&tm=${Date.now().toFixed()}&${e.Info.sharePath}`, e.sentLog("分享", null, {
                                        "触发点": o
                                    })), {
                                        title: i.title,
                                        imageUrl: i.url,
                                        query: a,
                                        extra: n
                                    }
                                } catch (a) {
                                    return console.error(a), e.sentLog("分享", null, {
                                        "触发点": o
                                    }), {
                                        title: "",
                                        imageUrl: "",
                                        query: `openid=${e.Info.openId}&tm=${Date.now().toFixed()}&${"video"==(null==t?void 0:t.channel)?e.Info.channelKey+"=10001":e.Info.sharePath}`
                                    }
                                }
                            };
                            null === (P = e.PA.onShareAppMessage) || void 0 === P || P.call(e.PA, e => o(e, "顶部分享")), null === (S = e.PA.onShareTimeline) || void 0 === S || S.call(e.PA, () => o(null, "分享朋友圈"))
                        } catch (e) {
                            console.error(e)
                        }! function() {
                            console.log("--------------* GA 基础配置和信息 *--------------"), console.log(`Appid is "${e.Info.appId}"`), console.log(`Platform is "${e.Info.platform}"`), console.log(`ChannelKey is "${e.Info.channelKey}"`), console.log(`ChannelID is "${e.Info.channelId}"`), console.log(`SharePath is ${e.Info.sharePath}`), console.log(`UUID is "${e.Info.UUID}"`), console.log(`GameEngine is ${e.Info.engine}`), console.log(`Design resolution is ${JSON.stringify(e.Info.resolution)}`), console.log("--------------* GA 使用域名清单 *---------------");
                            let t = new Set;
                            for (let o in e.Urls) {
                                let a = e.Urls[o].split("/"),
                                    i = a[0] + "//" + a[2];
                                t.has(i) || (t.add(i), console.log(i))
                            }
                            console.log("----------------------------------------------")
                        }(), e.request({
                            url: e.Urls.GetShareConfig,
                            data: {
                                Appid: e.Info.appId,
                                Type: 0
                            },
                            method: "POST",
                            success: t => {
                                var o, a;
                                try {
                                    if ((null === (a = null === (o = null == t ? void 0 : t.data) || void 0 === o ? void 0 : o.data) || void 0 === a ? void 0 : a.length) > 0) {
                                        let o = [];
                                        t.data.data.forEach(e => {
                                            o.push({
                                                id: e.shareid,
                                                title: e.title,
                                                url: e.imageurl
                                            })
                                        }), e.Info.shareData = o, e.log("ShareContent", e.Info.shareData)
                                    } else e.error("load share content error:", t)
                                } catch (e) {}
                            }
                        })
                    }! function loadUUID(t) {
                        e.isPlatform(e.Platform.OhayoMiniGame) ? t("") : e.request({
                            url: e.Urls.GetUUID,
                            method: "POST",
                            dataType: "其他",
                            data: {
                                appid: e.Info.appId
                            },
                            success: e => {
                                try {
                                    t(e.data)
                                } catch (e) {}
                            },
                            fail: o => {
                                e.PA.showModal({
                                    title: "提示",
                                    content: "网络不稳定，连接服务器失败，请重试",
                                    showCancel: !1,
                                    confirmText: "重试",
                                    success: () => {
                                        loadUUID(t)
                                    }
                                })
                            }
                        })
                    }(t => {
                        e.Info.underCheck = t == e.Info.UUID, e.log("Server UUID : ", t, " UnderCheck:", e.Info.underCheck), o(null)
                    })
                });
                return e.isPlatform([e.Platform.iOS, e.Platform.Android]) ? new Promise(t => {
                    o.then(() => {
                        e.PA.afterSplashAd(() => {
                            t(null)
                        })
                    })
                }) : o
            }
            return new Promise((e, t) => {
                t("GA has been initialization already.")
            })
        }, e.setUserId = function(t) {
            var o;
            e.Info.uid = t, null === (o = null === e.PA || void 0 === e.PA ? void 0 : e.PA.setUserId) || void 0 === o || o.call(e.PA, e.Info.uid.toFixed()), e.request({
                url: e.Urls.GetRewardConfig,
                data: {
                    appid: e.Info.appId,
                    userId: e.Info.uid
                },
                method: "POST",
                success: t => {
                    var o;
                    0 == (null === (o = null == t ? void 0 : t.data) || void 0 === o ? void 0 : o.code) ? function(t) {
                        t.forEach(t => {
                            e.Info.rewardConfigOriginData.set(t.tag, {
                                rule: t.rule,
                                shareSuccessRate: t.shareRate,
                                shareSuccessTime: t.shareTime
                            })
                        }), e.log("RewardConfig ServerData is ", e.Info.rewardConfigOriginData), loadRewardUserLocalData()
                    }(t.data.data) : e.error("load reward config error ", t)
                }
            })
        }, e.setOpenId = setOpenId, e.exit = function() {
            e.PA.exitMiniProgram()
        }, e.rewardOperation = function(t) {
            t.byVideo ? e.Info.withoutRewardVideoAd ? t.result({
                reward: !0
            }) : e.showVideoAd(t) : randomShare({
                tag: t.tag,
                page: t.page,
                result: o => {
                    (null == o ? void 0 : o.reward) ? (e.Info.rewardUserData.data.has(t.tag) && e.Info.rewardUserData.data.get(t.tag).currCount++, t.result({
                        reward: !0
                    })) : t.result({
                        reward: !1
                    })
                }
            })
        }, e.randomShare = randomShare, e.getOpenId = function getOpenId(t, o, a) {
            var i, n;
            let s = (o, a) => {
                e.Info.openId = o, e.Info.session_key = a, e.Info.openId && "" != e.Info.openId && (e.sentLogs([{
                    eventId: "GotOpenId",
                    extraNum: 0,
                    detail: JSON.stringify({
                        channel: e.Info.channelId,
                        version: e.Info.version
                    })
                }, {
                    eventId: "LaunchScene",
                    extraNum: 0,
                    detail: JSON.stringify({
                        scene: e.Info.sceneWithSourceAppId
                    })
                }]), function() {
                    var t, o;
                    try {
                        let a = e.PA.getLaunchOptionsSync();
                        e.Info.isPreview && (a = JSON.parse('{ "query": { "shareid": 1 ,"openid":"testopenid","tm":0} }')), (null === (t = null == a ? void 0 : a.query) || void 0 === t ? void 0 : t.shareid) && e.request({
                            url: e.Urls.UploadClickShare,
                            data: {
                                openid: e.Info.openId,
                                sourceOpenid: a.query.openid,
                                shareId: parseInt(a.query.shareid),
                                shareTm: null !== (o = a.query.tm) && void 0 !== o ? o : 0
                            },
                            method: "POST",
                            success: e => {
                                console.log("UPLOAD click share ", e)
                            }
                        })
                    } catch (e) {
                        console.error(e)
                    }
                }()), t(o, a)
            };
            if (e.Info.isPreview) try {
                e.Info.openId = null !== (i = localStorage.getItem("user_id")) && void 0 !== i ? i : `Test${Date.now()}${(1e8*Math.random()).toFixed()}`, s(e.Info.openId, "TestSessionKey")
            } catch (e) {
                console.error(e)
            } else {
                let i = null !== (n = e.PA.getStorageSync("LocalOpenId")) && void 0 !== n ? n : "";
                i && !a && e.isPlatform([e.Platform.WeChat]) ? s(i, "") : e.isPlatform(e.Platform.OhayoMiniGame) ? window.h5api.isLogin() ? window.h5api.login(t => {
                    e.Info.uid = parseInt(t.uId), e.Info.nickname = t.userName, s(t.uId, "")
                }) : s("LocalOpenId", "") : e.PA.login({
                    force: !1,
                    success: t => {
                        if (console.log(`Platform ${e.Info.platform} login:${JSON.stringify(t)}`), e.isPlatform(e.Platform.Kwaigame)) s(t.gameUserId, t.gameToken);
                        else {
                            let a = {};
                            e.isPlatform([e.Platform.ByteDance]) ? a = {
                                    code: t.code,
                                    anonymous_code: t.anonymousCode
                                } : e.isPlatform([e.Platform.LianShangMiniGame, e.Platform.Android, e.Platform.iOS]) ? a = {
                                    code: t.code
                                } : e.isPlatform(e.Platform.OPPO) ? (e.Info.nickname = t.nickName, e.Info.avatar = t.avatar, e.Info.token = t.token, a = {
                                    code: t.uid
                                }) : e.isPlatform(e.Platform.Vivo) ? (e.Info.token = t.code, a = {
                                    token: t.code
                                }) : a = {
                                    js_code: t.code
                                },
                                function code2OpenId(t, o, a) {
                                    var i;
                                    if (e.isPlatform([e.Platform.Android, e.Platform.OPPO, e.Platform.iOS])) try {
                                        a(o.code, "")
                                    } catch (e) {} else {
                                        let n = "";
                                        o.code = null !== (i = o.code) && void 0 !== i ? i : "", Object.getOwnPropertyNames(o).forEach((e, t) => {
                                            n += `${0==t?"?":"&"}${e}=${o[e]}`
                                        }), e.request({
                                            url: e.Urls.GetOpenId + n,
                                            method: "GET",
                                            success: i => {
                                                var n, s, r, l, d, h, c, f, u, g, m, p, v;
                                                if (console.log("GetOpenid:", i), (null === (n = null == i ? void 0 : i.data) || void 0 === n ? void 0 : n.openid) ? e.Info.openId = null === (s = null == i ? void 0 : i.data) || void 0 === s ? void 0 : s.openid : (null === (l = null === (r = i.data) || void 0 === r ? void 0 : r.data) || void 0 === l ? void 0 : l.open_id) ? e.Info.openId = null === (h = null === (d = i.data) || void 0 === d ? void 0 : d.data) || void 0 === h ? void 0 : h.open_id : (null === (c = i.data) || void 0 === c ? void 0 : c.anonymous_openid) ? e.Info.openId = null === (f = i.data) || void 0 === f ? void 0 : f.anonymous_openid : (null === (g = null === (u = null == i ? void 0 : i.data) || void 0 === u ? void 0 : u.data) || void 0 === g ? void 0 : g.openId) && (e.Info.openId = i.data.data.openId), (null === (p = null === (m = null == i ? void 0 : i.data) || void 0 === m ? void 0 : m.data) || void 0 === p ? void 0 : p.nickName) && (e.Info.nickname = i.data.data.nickName), "" != e.Info.openId) {
                                                    setOpenId(e.Info.openId);
                                                    try {
                                                        a(e.Info.openId, null === (v = i.data) || void 0 === v ? void 0 : v.session_key)
                                                    } catch (e) {}
                                                } else t ? e.PA.showModal({
                                                    title: "提示",
                                                    content: "获取登录数据失败(数据异常)，点击重试",
                                                    showCancel: !1,
                                                    confirmText: "重试",
                                                    success: e => {
                                                        code2OpenId(t, o, a)
                                                    }
                                                }) : a("", "")
                                            },
                                            fail: i => {
                                                t ? e.PA.showModal({
                                                    title: "提示",
                                                    content: "获取登录数据失败(请求失败)，点击重试",
                                                    showCancel: !1,
                                                    confirmText: "重试",
                                                    success: e => {
                                                        code2OpenId(t, o, a)
                                                    }
                                                }) : a("", "")
                                            }
                                        })
                                    }
                                }(o, a, s)
                        }
                    },
                    fail: o => {
                        console.log(o), e.PA.showModal({
                            title: "提示",
                            content: "获取登录数据失败(平台授权失败)，点击重试",
                            showCancel: !1,
                            confirmText: "重试",
                            success: e => {
                                getOpenId(t)
                            }
                        })
                    }
                })
            }
        }, e.isNextRewardVideo = function(t) {
            let o = !0;
            try {
                if (!e.Info.underCheck) {
                    let a = e.Info.rewardConfigOriginData.get(t);
                    (null == a || a.rule.length <= 0) && (a = e.Info.rewardConfigOriginData.get("SCORE_STRATEGY"));
                    let i = e.Info.rewardUserData.data.get(t);
                    for (null == i && (i = e.Info.rewardUserData.data.get("SCORE_STRATEGY")); i.currCount >= a.rule[i.currIndex].count;)
                        if (i.currIndex += 1, i.currCount = 0, i.currIndex >= a.rule.length) {
                            i.currIndex = 0, i.currCount = 0;
                            break
                        }
                    console.log(t, e.Info.rewardConfigOriginData, e.Info.rewardUserData, a.rule[i.currIndex].type), o = "video" == a.rule[i.currIndex].type
                }
            } catch (e) {
                o = !0
            }
            return o
        }, e.loadRewardUserLocalData = loadRewardUserLocalData, e.getNavigationList = function(t, o, a) {
            return new Promise((i, n) => {
                e.request({
                    url: e.Urls.GetNativationConfig,
                    method: "POST",
                    data: {
                        userId: e.Info.uid,
                        type: t,
                        num: o,
                        excludes: a
                    },
                    success: e => {
                        if (0 == e.data.code) {
                            let t = [];
                            e.data.data.forEach(e => {
                                t.push({
                                    id: e.redirectId,
                                    appid: e.appid,
                                    name: e.name,
                                    is_open_code: !1,
                                    path: e.path,
                                    icon: e.icon,
                                    qr_code: ""
                                })
                            }), i(t)
                        } else n(e)
                    },
                    fail: e => {
                        n(e)
                    }
                })
            })
        }, e.enterPage = function(t) {
            var o, a, i, n;
            e.Info.pageList.push({
                page: t.page,
                time: 0
            }), a = "EnterPage", i = {
                page: t.page,
                existRedirect: t.existRedirect ? 1 : 0,
                existVideo: t.existVideo ? 1 : 0,
                existBanner: t.existBanner ? 1 : 0,
                openType: null !== (o = t.openType) && void 0 !== o ? o : 0
            }, e.sentLog(a, n, i)
        }, e.closePage = function(t) {
            let o = function(t) {
                for (let o = 0; o < e.Info.pageList.length; o++)
                    if (e.Info.pageList[o].page == t) {
                        let t = e.Info.pageList[o];
                        return e.Info.pageList.splice(o, 1), t
                    }
                return null
            }(t.page);
            o && e.sentLog("ClosePage", o.time, {
                page: t.page
            })
        }, e.videoRequestEvent = function(t, o) {
            t || console.error("pageName is empty!");
            let a = [];
            var i;
            o.forEach(e => {
                a.push({
                    eventId: "VideoRequest",
                    detail: JSON.stringify({
                        page: t,
                        type: e
                    })
                })
            }), i = a, e.sentLogs(i)
        }, e.clickEvent = function(t, o, a, i) {
            if (e.Info.pageList && e.Info.pageList.length > 0) {
                t || console.error("pageName is empty!");
                let n = o,
                    s = e.Info.pageList[e.Info.pageList.length - 1],
                    r = !1;
                s.map ? s.map.get(a) || (s.map.set(a, 1), r = !0) : (s.map = new Map, s.map.set(a, 1), r = !0);
                let l = "video" == a ? n : null,
                    d = "other" != a ? s.time : 0,
                    h = {
                        page: t,
                        eventType: "click",
                        posType: a,
                        pos: l,
                        isFirstClick: r ? 1 : 0
                    };
                i && (h.classify = i), e.sentLog(o, d, h)
            }
        }
    }(GA || (GA = {}));
class IOSProxy {
    constructor() {
        this.compatibleMethods = ["onShareMessageToFriend", "showShareMenu", "onShareTimeline", "onShareAppMessage", "getUpdateManager", "onTouchEnd", "onTouchStart", "offTouchStart", "offTouchEnd", "triggerGC"], this.bridge = null, this.isSplashAdEnd = !1, this.splashAdEndCallback = null, this.callbacks = new Map, this.callbackValidTimes = new Map, this.times = 0, console.log("IOSProxy ts is constructed."), this.compatibleMethods.forEach(e => {
            this[e] = (() => {
                console.log(`iOS 暂不支持${e}`)
            })
        });
        try {
            this.bridge = PlatformClass.createClass("GameAssistantProxy")
        } catch (e) {}
    }
    setSplashAdEnd() {
        this.isSplashAdEnd = !0, this.splashAdEndCallback && this.splashAdEndCallback(), this.splashAdEndCallback = null
    }
    showSplashAd() {
        this.native("showSplashAd")
    }
    afterSplashAd(e) {
        this.isSplashAdEnd ? e() : this.splashAdEndCallback = e
    }
    native(e, ...t) {
        console.log("call ios native ", e, ...t);
        try {
            if (GA.isEngine(GA.EngineType.CocosCreator)) return jsb.reflection.callStaticMethod("GameAssistantProxy", e, ...t);
            if (GA.isEngine(GA.EngineType.LayaAir)) return this.bridge.call(e, ...t)
        } catch (e) {}
    }
    callCallback(e, ...t) {
        if (this.callbacks.has(e)) {
            console.log("ios call jscallback : ", e, JSON.stringify(t));
            try {
                this.callbacks.get(e)(...t)
            } catch (e) {
                console.error(e)
            } finally {
                let t = this.callbackValidTimes.get(e);
                t > 1 ? this.callbackValidTimes.set(e, t - 1) : (this.callbacks.delete(e), this.callbackValidTimes.delete(e))
            }
        } else console.log("ios call jscallback(not exist): ", e, JSON.stringify(t))
    }
    addCallback(e, t, o) {
        this.callbacks.set(e, t), this.callbackValidTimes.set(e, o)
    }
    uuid() {
        return this.times++, Date.now() + "-" + this.times
    }
    onShow(e) {}
    offShow(e) {}
    onHide(e) {}
    offHide(e) {}
    getSystemInfoSync() {
        var e;
        return JSON.parse(null !== (e = this.native("getSystemInfoSync")) && void 0 !== e ? e : "{}")
    }
    getLaunchOptionsSync() {
        var e;
        return JSON.parse(null !== (e = this.native("getLaunchOptionsSync")) && void 0 !== e ? e : "{}")
    }
    exitMiniProgram() {
        this.native("exitMiniProgram")
    }
    showRewardVideoAd(e) {
        let t = "showRewardVideoAd:show:" + this.uuid();
        this.addCallback(t, e, 2), this.native("showRewardVideoAdWithCallbackKey:", t)
    }
    showFullScreenVideoAd() {
        this.native("showFullScreenVideoAd")
    }
    showInterstitialAd() {
        this.native("showInterstitial")
    }
    showBanner(e, t, o, a) {
        this.native("showBannerAdWithOffsetX:offsetY:width:height:", e, t, o, a)
    }
    hideBanner() {
        this.native("hideBannerAd")
    }
    showNativeAd(e) {
        var t, o, a, i;
        this.native("showNativeAdWithOffsetX:offsetY:width:height:", null !== (t = e.offsetX) && void 0 !== t ? t : 0, null !== (o = e.offsetY) && void 0 !== o ? o : 0, null !== (a = e.width) && void 0 !== a ? a : 0, null !== (i = e.height) && void 0 !== i ? i : 0)
    }
    hideNativeAd() {
        this.native("hideNativeAd")
    }
    showToast(e) {
        var t;
        e.duration && e.duration > 100 && (e.duration = e.duration / 1e3), this.native("showToast:duration:", e.title, null !== (t = e.duration) && void 0 !== t ? t : 1.5)
    }
    showModal(e) {
        var t, o;
        let a = "showModal:" + this.uuid();
        this.native("showModal:content:showCancel:cancelText:confirmText:callbackKey:", e.title, e.content, !!e.showCancel, null !== (t = e.cancelText) && void 0 !== t ? t : "取消", null !== (o = e.confirmText) && void 0 !== o ? o : "确认", a), this.addCallback(a, e.success, 1)
    }
    showLoading(e) {
        var t;
        this.native("showLoading:mask:", null !== (t = e.title) && void 0 !== t ? t : "", !!e.mask)
    }
    hideLoading(e) {
        this.native("hideLoading")
    }
    showShareMenu(e) {
        this.native("showShareMenu")
    }
    shareAppMessage(e) {}
    login(e) {
        var t;
        let o = this.native("login");
        null === (t = null == e ? void 0 : e.success) || void 0 === t || t.call(e, {
            code: o
        })
    }
    setUserId(e) {
        this.native("setUserId:", e)
    }
    setKeepScreenOn(e) {}
    vibrateShort(e) {
        this.native("vibrate:", 15)
    }
    vibrateLong(e) {
        this.native("vibrate:", 400)
    }
    setClipboardData(e) {
        var t;
        this.native("setClipboardData:", null !== (t = e.data) && void 0 !== t ? t : "")
    }
    getClipboardData(e) {
        try {
            e.success({
                data: this.native("getClipboardData")
            })
        } catch (e) {}
    }
    getBatteryInfo(e) {}
    getBatteryInfoSync() {
        return {
            level: 0,
            isCharging: !1
        }
    }
    onOceanEngineInit() {
        this.native("onOceanEngineInit")
    }
    reportKeyAction(e) {
        e ? this.native("reportKeyAction:", e) : this.native("reportKeyAction")
    }
    onOceanEngineRegister(e, t) {
        this.native("onOceanEngineRegister:success:", e, t)
    }
    onOceanEnginePurchase(e, t) {
        this.native("onOceanEnginePurchase:success:", e, t)
    }
    getMenuButtonBoundingClientRect() {
        return {
            top: this.native("getTopUnsafeArea"),
            left: 0,
            right: 0,
            bottom: 0,
            width: 0,
            height: 0
        }
    }
    exitApplication() {
        this.native("exitApplication")
    }
}
window.kariqu_ios_proxy = new IOSProxy,
    function(e) {
        e.PAClass = class {
            constructor() {
                this.platformObject = null, this.launchOptions = null, this.selfShowToast = null
            }
            init(t) {
                let o = [];
                if (e.Info.isPreview) o.push("getSetting", "showLoading", "hideLoading", "createUserInfoButton", "getUpdateManager", "onTouchEnd", "onTouchStart", "offTouchStart", "offTouchEnd", "setKeepScreenOn", "showShareMenu", "loadSubpackage", "onShareMessageToFriend", "onShareAppMessage", "saveAppToDesktop", "initGameBannerAd", "addColorSign", "onShareTimeline");
                else {
                    if (e.isPlatform([e.Platform.Android, e.Platform.iOS])) Object.getOwnPropertyNames(Object.getPrototypeOf(t)).forEach(e => {
                        null == this[e] && (this[e] = ((...o) => t[e](...o)))
                    }), Object.getOwnPropertyNames(t).forEach(e => {
                        null == this[e] && "function" == typeof t[e] && (this[e] = ((...o) => t[e](...o)))
                    });
                    else if (t) {
                        o.push("showNativeAd", "hideNativeAd");
                        for (let e in t) null == this[e] && (this[e] = t[e])
                    }
                    this.platformObject = t
                }
                o.forEach(e => {
                    this[e] = (() => {
                        console.log(`Preview 暂不支持${e}`)
                    })
                })
            }
            addUnsupportMethods(t, o) {
                e.isPlatform(t) && o.forEach(e => {
                    this[e] = (() => {
                        console.log(`${t} 暂不支持${e}`)
                    })
                })
            }
            afterSplashAd(e) {
                var t, o, a;
                (null === (t = this.platformObject) || void 0 === t ? void 0 : t.afterSplashAd) ? null === (a = null === (o = this.platformObject) || void 0 === o ? void 0 : o.afterSplashAd) || void 0 === a || a.call(o, e): null == e || e()
            }
            onShow(t) {
                e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.game.on(cc.game.EVENT_SHOW, t) : e.log("laya onShow 暂未实现") : this.platformObject.onShow(t)
            }
            offShow(t) {
                e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.game.off(cc.game.EVENT_SHOW, t) : e.log("laya offShow 暂未实现") : this.platformObject.offShow(t)
            }
            onHide(t) {
                e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.game.on(cc.game.EVENT_HIDE, t) : e.log("laya onhide 暂未实现") : this.platformObject.onHide(t)
            }
            offHide(t) {
                e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.game.off(cc.game.EVENT_HIDE, t) : e.log("laya offHide 暂未实现") : this.platformObject.offHide(t)
            }
            getLaunchOptionsSync() {
                return e.Info.isPreview || e.isPlatform(e.Platform.OhayoMiniGame) ? {
                    path: "",
                    query: {},
                    referrerInfo: {
                        appId: "",
                        extraData: {}
                    },
                    scene: 0,
                    shareTicket: ""
                } : this.launchOptions ? this.launchOptions : this.launchOptions = this.platformObject.getLaunchOptionsSync()
            }
            getSystemInfoSync() {
                return null == e.Info.systemInfo && (e.Info.isPreview || e.isPlatform(e.Platform.OhayoMiniGame) ? e.Info.systemInfo = {
                    SDKVersion: "",
                    albumAuthorized: !1,
                    benchmarkLevel: 100,
                    bluetoothEnabled: !1,
                    brand: "Browser",
                    cameraAuthorized: !1,
                    fontSizeSetting: 0,
                    language: "zh-cn",
                    locationAuthorized: !1,
                    locationEnabled: !1,
                    microphoneAuthorized: !1,
                    model: "Browser",
                    notificationAlertAuthorized: !1,
                    notificationAuthorized: !1,
                    notificationBadgeAuthorized: !1,
                    notificationSoundAuthorized: !1,
                    pixelRatio: 1,
                    platform: "Browser",
                    screenHeight: e.Info.resolution.height,
                    screenWidth: e.Info.resolution.width,
                    statusBarHeight: 0,
                    system: "iOS",
                    version: "",
                    wifiEnabled: !1,
                    windowHeight: e.Info.resolution.height,
                    windowWidth: e.Info.resolution.width,
                    designPixelRatio: 1,
                    appName: "",
                    safeArea: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: e.Info.resolution.width,
                        height: e.Info.resolution.height
                    }
                } : e.Info.systemInfo = this.platformObject.getSystemInfoSync(), e.Info.systemInfo.windowHeight / e.Info.systemInfo.windowWidth < 1.5 ? e.Info.systemInfo.designPixelRatio = e.Info.resolution.height / e.Info.systemInfo.windowHeight : e.Info.systemInfo.designPixelRatio = e.Info.resolution.width / e.Info.systemInfo.windowWidth), e.Info.systemInfo
            }
            exitMiniProgram() {
                var t;
                try {
                    (null !== (t = this.platformObject.exitMiniProgram) && void 0 !== t ? t : this.platformObject.exitApplication)()
                } catch (t) {
                    e.error(t)
                }
            }
            loadSubpackage(t) {
                return this.platformObject && this.platformObject.loadSubpackage ? this.platformObject.loadSubpackage(t) : (e.UnsupportLog("loadSubpackage"), null)
            }
            createRewardedVideoAd(t) {
                return e.isPlatform(e.Platform.Vivo) && (t.posId = t.adUnitId), this.platformObject.createRewardedVideoAd(t)
            }
            createInterstitialAd(t) {
                return e.isPlatform(e.Platform.OPPO) ? this.platformObject.createInsertAd(t) : e.isPlatform(e.Platform.Vivo) ? (t.posId = t.adUnitId, this.platformObject.createInterstitialAd(t)) : this.platformObject.createInterstitialAd(t)
            }
            saveAppToDesktop(t) {
                e.isPlatform(e.Platform.QQ) && this.platformObject.saveAppToDesktop(t)
            }
            addColorSign(t) {
                e.isPlatform(e.Platform.QQ) && this.platformObject.addColorSign(t)
            }
            isColorSignExistSync() {
                return !!e.isPlatform(e.Platform.QQ) && this.platformObject.isColorSignExistSync()
            }
            initGameBannerAd(t, o, a = !0, i) {
                if (e.isPlatform(e.Platform.OPPO)) {
                    let e, n = this.platformObject.getSystemInfoSync().platformVersionCode;
                    return i || (i = {
                        left: 100 / this.getSystemInfoSync().designPixelRatio,
                        top: (Laya.stage.height - 200) / this.getSystemInfoSync().designPixelRatio,
                        orientation: "horizontal"
                    }), n >= 1090 && !a && o ? e = this.platformObject.createGameBannerAd({
                        adUnitId: o,
                        style: i
                    }) : n >= 1076 && (e = this.platformObject.createGameBannerAd({
                        adUnitId: t
                    })), e
                }
            }
            showInterstitialAd() {
                e.isPlatform(e.Platform.Android) ? this.platformObject.showInterstitialAd() : e.isPlatform(e.Platform.iOS) && this.platformObject.showInterstitialAd()
            }
            setShowToast(e) {
                this.selfShowToast = e
            }
            showToast(t) {
                e.Info.isPreview ? e.log("showToast:", t.title) : this.selfShowToast ? this.selfShowToast(t) : e.isPlatform(e.Platform.Vivo) ? this.platformObject.showToast({
                    message: t.title,
                    duration: t.duration
                }) : this.platformObject.showToast(t)
            }
            showModal(t) {
                var o, a;
                if (!e.Info.isPreview) {
                    if (e.isPlatform(e.Platform.Vivo)) {
                        let e = [];
                        return e.push({
                            text: null !== (o = t.confirmText) && void 0 !== o ? o : "确定",
                            color: t.confirmColor
                        }), t.showCancel && e.push({
                            text: null !== (a = t.cancelText) && void 0 !== a ? a : "取消",
                            color: t.cancelColor
                        }), this.platformObject.showDialog({
                            title: t.title,
                            message: t.content,
                            buttons: e,
                            success: e => {
                                0 == e.index ? t.success({
                                    confirm: !0,
                                    cancel: !1
                                }) : 1 == e.index ? t.success({
                                    confirm: !1,
                                    cancel: !0
                                }) : t.success({
                                    confirm: !1,
                                    cancel: !1
                                })
                            },
                            cancel: t.fail,
                            complete: t.complete
                        })
                    }
                    return this.platformObject.showModal(t)
                }
                e.log("showModal:" + t.content), t.success({
                    confirm: !1 === t.showCancel,
                    cancel: 0 != t.showCancel
                })
            }
            showLoading(t) {
                if (!e.isPlatform(e.Platform.Vivo)) return this.platformObject.showLoading(t);
                this.platformObject.showLoading({
                    message: t.title,
                    success: t.success,
                    cancel: t.fail,
                    complete: t.complete
                })
            }
            getMenuButtonBoundingClientRect() {
                var t;
                return e.isPlatform(e.Platform.OPPO) ? {
                    top: this.getSystemInfoSync().statusBarHeight,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    width: 0,
                    height: 0
                } : (null === (t = this.platformObject) || void 0 === t ? void 0 : t.getMenuButtonBoundingClientRect) ? this.platformObject.getMenuButtonBoundingClientRect() : {
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    width: 0,
                    height: 0
                }
            }
            shareAppMessage(t) {
                return e.isPlatform(e.Platform.Vivo) ? this.platformObject.share({
                    success: t.success,
                    fail: t.fail,
                    cancel: t.fail
                }) : (t.extra && (t.extra.hashtag_list && null == t.extra.videoTopics ? t.extra.videoTopics = t.extra.hashtag_list : t.extra.videoTopics && null == t.extra.hashtag_list && (t.extra.hashtag_list = t.extra.videoTopics)), this.platformObject.shareAppMessage(t))
            }
            setStorageSync(t, o) {
                e.isPlatform(e.Platform.Vivo) ? this.platformObject.setStorageSync({
                    key: t,
                    value: o
                }) : e.isPlatform(e.Platform.OPPO) ? localStorage.setItem(t, o) : e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.sys.localStorage.setItem(t, o) : e.isEngine(e.EngineType.LayaAir) && localStorage.setItem(t, o) : this.platformObject.setStorageSync(t, o)
            }
            setStorage(t) {
                if (e.isPlatform(e.Platform.Vivo)) return this.platformObject.setStorage({
                    key: t.key,
                    value: t.data,
                    success: t.success,
                    fail: t.fail,
                    complete: t.complete
                });
                if (!e.isPlatform([e.Platform.Android, e.Platform.iOS]) && !e.Info.isPreview) return this.platformObject.setStorage(t);
                if (e.isEngine(e.EngineType.CocosCreator)) {
                    cc.sys.localStorage.setItem(t.key, t.data);
                    try {
                        t.success()
                    } catch (e) {}
                } else if (e.isEngine(e.EngineType.LayaAir)) {
                    localStorage.setItem(t.key, t.data);
                    try {
                        t.success()
                    } catch (e) {}
                }
            }
            removeStorageSync(t) {
                return e.isPlatform(e.Platform.Vivo) ? this.platformObject.deleteStorageSync({
                    key: t
                }) : e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview ? void(e.isEngine(e.EngineType.CocosCreator) ? cc.sys.localStorage.removeItem(t) : e.isEngine(e.EngineType.LayaAir) && localStorage.removeItem(t)) : this.platformObject.removeStorageSync(t)
            }
            removeStorage(t) {
                if (e.isPlatform(e.Platform.Vivo)) return this.platformObject.deleteStorage(t);
                if (!e.isPlatform([e.Platform.Android, e.Platform.iOS]) && !e.Info.isPreview) return this.platformObject.removeStorage(t);
                if (e.isEngine(e.EngineType.CocosCreator)) {
                    cc.sys.localStorage.removeItem(t.key);
                    try {
                        t.success()
                    } catch (e) {}
                } else if (e.isEngine(e.EngineType.LayaAir)) {
                    localStorage.removeItem(t.key);
                    try {
                        t.success()
                    } catch (e) {}
                }
            }
            getStorageSync(t) {
                return e.isPlatform(e.Platform.Vivo) ? this.platformObject.getStorageSync({
                    key: t
                }) : e.isPlatform(e.Platform.OPPO) ? localStorage.getItem(t) : e.isPlatform([e.Platform.Android, e.Platform.iOS, e.Platform.OhayoMiniGame]) || e.Info.isPreview ? e.isEngine(e.EngineType.CocosCreator) ? cc.sys.localStorage.getItem(t) : e.isEngine(e.EngineType.LayaAir) ? localStorage.getItem(t) : void 0 : this.platformObject.getStorageSync(t)
            }
            getStorage(t) {
                if (this.platformObject.getStorage) return this.platformObject.getStorage(t);
                if (e.isPlatform([e.Platform.Android, e.Platform.iOS]) || e.Info.isPreview) {
                    if (e.isEngine(e.EngineType.CocosCreator)) try {
                        t.success(cc.sys.localStorage.getItem(t.key))
                    } catch (e) {} else if (e.isEngine(e.EngineType.LayaAir)) try {
                        t.success(localStorage.getItem(t.key))
                    } catch (e) {}
                } else try {
                    t.success("")
                } catch (e) {}
            }
            navigateToMiniProgram(e) {
                var t, o;
                e.pkgName = null !== (t = e.pkgName) && void 0 !== t ? t : e.appId, (null !== (o = this.platformObject.navigateToMiniGame) && void 0 !== o ? o : this.platformObject.navigateToMiniProgram)(e)
            }
            getUserInfo(t) {
                return e.isPlatform(e.Platform.Vivo) ? this.platformObject.getUserInfo({
                    success: e => {
                        try {
                            t.success({
                                userInfo: {
                                    nickName: e.data.nickName,
                                    avatarUrl: e.data.biggerAvatar,
                                    gender: 1 == e.data.gender ? "1" : 2 == e.data.gender ? "2" : "0",
                                    country: "",
                                    province: "",
                                    city: "",
                                    language: "zh_CN"
                                },
                                rawData: "",
                                signature: "",
                                encryptedData: "",
                                iv: "",
                                cloudID: ""
                            })
                        } catch (e) {
                            console.error(e)
                        }
                    },
                    fail: t.fail
                }) : this.platformObject.getUserInfo(t)
            }
            login(t) {
                return e.isPlatform(e.Platform.Vivo) ? this.platformObject.login({
                    success: e => {
                        try {
                            t.success({
                                code: e.data.token
                            })
                        } catch (e) {
                            console.error(e)
                        }
                    },
                    fail: t.fail
                }) : e.isPlatform(e.Platform.QuTouTiao) ? this.platformObject.qttlogin(t) : this.platformObject.login(t)
            }
            checkIsUserAdvisedToRest(t) {
                e.isPlatform(e.Platform.WeChat) && this.platformObject.checkIsUserAdvisedToRest({
                    todayPlayedTime: t,
                    success: e => {
                        e.result && this.showModal({
                            title: "防沉迷提示",
                            content: "你今日的游戏在线时长已达上限，或当前时段为未成年登陆限制时间段，您将无法继续游戏。",
                            showCancel: !1,
                            confirmText: "退出游戏",
                            success: () => {
                                this.exitMiniProgram()
                            }
                        })
                    }
                })
            }
            setOrientation(t) {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.setOrientation(t)
            }
            setFullScreen(t) {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.setFullScreen(t)
            }
            initYueYou() {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.init()
            }
            getAuthCode(t, o, a) {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.getAuthCode(t, o, a)
            }
            openGameAd(t, o, a, i, n, s) {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.openGameAd(t, o, a, i, n, s)
            }
            addViewStateListener(t) {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.addViewStateListener(t)
            }
            removeViewStateListener() {
                e.isPlatform(e.Platform.YueYou) && Yzsdk.removeViewStateListener()
            }
            screenWidth() {
                return e.isPlatform(e.Platform.YueYou) ? Yzsdk.screenWidth() : 0
            }
            screenHeight() {
                return e.isPlatform(e.Platform.YueYou) ? Yzsdk.screenHeight() : 0
            }
            joinVoIPChat(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.joinVoIPChat) ? wx.joinVoIPChat(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.joinVoIPChat) && qg.joinVoIPChat(t)
            }
            exitVoIPChat(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.exitVoIPChat) ? wx.exitVoIPChat(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.exitVoIPChat) && qg.exitVoIPChat(t)
            }
            updateVoIPChatMuteConfig(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.updateVoIPChatMuteConfig) ? wx.updateVoIPChatMuteConfig(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.updateVoIPChatMuteConfig) && qg.updateVoIPChatMuteConfig(t)
            }
            onVoIPChatSpeakersChanged(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.onVoIPChatSpeakersChanged) ? wx.onVoIPChatSpeakersChanged(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.onVoIPChatSpeakersChanged) && qg.onVoIPChatSpeakersChanged(t)
            }
            onVoIPChatMembersChanged(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.onVoIPChatMembersChanged) ? wx.onVoIPChatMembersChanged(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.onVoIPChatMembersChanged) && qg.onVoIPChatMembersChanged(t)
            }
            onVoIPChatInterrupted(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.onVoIPChatInterrupted) ? wx.onVoIPChatInterrupted(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.onVoIPChatInterrupted) && qg.onVoIPChatInterrupted(t)
            }
            offVoIPChatSpeakersChanged(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.offVoIPChatSpeakersChanged) ? wx.offVoIPChatSpeakersChanged(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.offVoIPChatSpeakersChanged) && qg.offVoIPChatSpeakersChanged(t)
            }
            offVoIPChatMembersChanged(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.offVoIPChatMembersChanged) ? wx.offVoIPChatMembersChanged(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.offVoIPChatMembersChanged) && qg.offVoIPChatMembersChanged(t)
            }
            offVoIPChatInterrupted(t) {
                e.isPlatform(e.Platform.WeChat) && (null === wx || void 0 === wx ? void 0 : wx.offVoIPChatInterrupted) ? wx.offVoIPChatInterrupted(t) : e.isPlatform(e.Platform.OPPO) && (null === qg || void 0 === qg ? void 0 : qg.offVoIPChatInterrupted) && qg.offVoIPChatInterrupted(t)
            }
        }
    }(GA || (GA = {})),
    function(e) {
        let t = (() => {
            class e {
                constructor(e) {
                    this.seed = e, this.seed || 0 == this.seed || (this.seed = (new Date).getTime())
                }
                get value() {
                    return this.range(0, 1)
                }
                range(e, t) {
                    return this.seed || 0 == this.seed || (this.seed = (new Date).getTime()), t = t || 1, e = e || 0, this.seed = (9301 * this.seed + 49297) % 233280, e + this.seed / 233280 * (t - e)
                }
                rangeInt(e, t) {
                    return t - e >= 233280 ? 0 : (this.seed || 0 == this.seed || (this.seed = (new Date).getTime()), t = t || 1, e = e || 0, this.seed = (9301 * this.seed + 49297) % 233280, e + this.seed % (t - e + 1))
                }
                static get internalInstance() {
                    return null == this._internalInstance && (this._internalInstance = new e), this._internalInstance
                }
                static get value() {
                    return this.internalInstance.range(0, 1)
                }
                static range(e, t) {
                    return this.internalInstance.range(e, t)
                }
                static rangeInt(e, t) {
                    return this.internalInstance.rangeInt(e, t)
                }
            }
            return e._internalInstance = null, e
        })();
        e.Random = t
    }(GA || (GA = {})),
    function(e) {
        function isPlatform(t) {
            return t instanceof Array ? t.indexOf(e.Info.platform) >= 0 : e.Info.platform == t
        }

        function isEngine(t) {
            return t instanceof Array ? t.indexOf(e.Info.engine) >= 0 : e.Info.engine == t
        }

        function warn(...t) {
            isEngine(e.EngineType.LayaAir) && isPlatform([e.Platform.iOS, e.Platform.Android]) ? console.warn("GA:" + t.join(",")) : console.warn("GA:", ...t)
        }

        function request(t) {
            if (!isPlatform(e.Platform.OhayoMiniGame)) {
                if (e.PA && e.PA.request && !isPlatform(e.Platform.Vivo)) return t.header = {
                    appid: e.Info.appId
                }, e.PA.request(t); {
                    let o = new XMLHttpRequest;
                    o.onreadystatechange = function() {
                        if (4 == o.readyState) {
                            let e = o.responseText,
                                a = {
                                    data: "",
                                    statusCode: o.status,
                                    header: {},
                                    errMsg: o.getAllResponseHeaders()
                                };
                            try {
                                let t = JSON.parse(e);
                                a.data = t
                            } catch (e) {
                                a.data = o.responseText
                            }
                            o.status >= 200 && o.status < 400 ? "function" == typeof t.success && t.success(a) : (warn(`request fail with url : "${t.url}"`), "function" == typeof t.fail && t.fail(a))
                        }
                    }, o.onerror = function() {
                        t.fail && t.fail({
                            errMsg: "request onerror"
                        })
                    }, o.onabort = function() {
                        t.fail && t.fail({
                            errMsg: "request onabort"
                        })
                    }, void 0 === t.method && (t.method = "GET"), o.open(t.method, t.url, !0), o.setRequestHeader("Content-type", "application/json;charset=utf-8"), o.setRequestHeader("appid", e.Info.appId), void 0 === t.data ? o.send() : o.send(JSON.stringify(t.data))
                }
            }
        }

        function sentLogs(t, o) {
            e.request({
                url: e.Urls.SaveLog,
                data: {
                    appid: e.Info.appId,
                    uuid: e.Info.openId,
                    list: t,
                    channel: e.Info.channelId,
                    device: e.PA.getSystemInfoSync().model
                },
                method: "POST",
                success: () => {
                    try {
                        o()
                    } catch (e) {}
                }
            })
        }
        e.isPlatform = isPlatform, e.isEngine = isEngine, e.log = function(...t) {
            e.Info.debugLog && (isEngine(e.EngineType.LayaAir) && isPlatform([e.Platform.iOS, e.Platform.Android]) ? console.log("GA:" + t.join(",")) : console.log("GA:", ...t))
        }, e.warn = warn, e.error = function(...t) {
            isEngine(e.EngineType.LayaAir) && isPlatform([e.Platform.iOS, e.Platform.Android]) ? console.error("GA:" + t.join(",")) : console.error("GA:", ...t)
        }, e.UnsupportLog = function(t) {
            warn("当前平台 " + e.Info.platform + " 暂不支持 " + t)
        }, e.request = request, e.sentLogs = sentLogs, e.sentLog = function(e, t, o, a) {
            sentLogs([{
                eventId: e,
                detail: o ? JSON.stringify(o) : "",
                extraNum: t || 0
            }], a)
        }, e.betweenNum = function(e, t, o) {
            return Math.min(o, Math.max(t, e))
        }, e.isiPhoneX = function() {
            let t = e.PA.getSystemInfoSync().model;
            return -1 != t.indexOf("iPhone X") || -1 != t.indexOf("iPhone12") || -1 != t.indexOf("iPhone13")
        }, e.isLongScreen = function() {
            let t = e.PA.getSystemInfoSync();
            return t.windowHeight > t.windowWidth ? t.windowHeight / t.windowWidth > 1.8 : t.windowWidth / t.windowHeight > 1.8
        }, e.isPad = function() {
            let t = e.PA.getSystemInfoSync();
            return t.windowHeight > t.windowWidth ? t.windowHeight / t.windowWidth < 1.55 : t.windowWidth / t.windowHeight < 1.55
        }, e.isiPad = function() {
            return -1 != e.PA.getSystemInfoSync().model.indexOf("iPad")
        }, e.isToday = function(e) {
            return Math.floor(e / 864e5) == Math.floor(Date.now() / 864e5)
        }, e.formatNumber = function(e) {
            if (e < 1e4) return e.toFixed();
            if (e < 1e6) return (e / 1e3).toFixed(1) + "K";
            if (e < 1e9) return (e / 1e3 / 1e3).toFixed(1) + "M";
            if (e < 1e12) return (e / 1e3 / 1e3 / 1e3).toFixed(1) + "B";
            if (e < 1e15) return (e / 1e3 / 1e3 / 1e3 / 1e3).toFixed(1) + "T"; {
                let t = Math.round(e).toString(),
                    o = t.indexOf("e+");
                if (o > 0) {
                    let e = t.substr(o + 2);
                    return t.substr(0, 4) + "E" + e
                } {
                    let t = Math.round(e).toString().length - 1;
                    return (e / Math.pow(10, t)).toFixed(1) + "E" + t
                }
            }
        }, e.formatTime = function(e) {
            let t = Math.floor(e / 3600),
                o = Math.floor((e - 3600 * t) / 60),
                a = Math.floor(e % 60),
                i = "";
            return t > 0 && (i = (t < 10 ? "0" : "") + t.toFixed() + ":"), i += (o < 10 ? "0" : "") + o.toFixed() + ":" + (a < 10 ? "0" : "") + a.toFixed()
        }, e.rand = function(e, t) {
            let o = Math.floor(e + Math.random() * (t - e + 1));
            return o = Math.min(o, t), o = Math.max(o, e)
        }, e.randFloat = function(e, t) {
            return e + Math.random() * (t - e)
        }, e.saveRedirect = function(t, o, a) {
            let i = {
                Openid: e.Info.openId,
                Channel: e.Info.channelId,
                Appid: e.Info.appId,
                Type: t,
                TargetAppid: "",
                Path: ""
            };
            "string" == typeof o ? (i.TargetAppid = o, i.Path = a) : (i.TargetAppid = o.appid, i.Path = o.path, request({
                url: e.Urls.SaveRedirect,
                data: {
                    userId: e.Info.uid,
                    redirectId: o.id
                },
                method: "POST",
                success: e => {}
            })), request({
                url: e.Urls.SaveRedirect,
                data: i,
                method: "POST",
                success: e => {
                    console.log("Navigate to ", i)
                }
            })
        };
        e.loadServerConfig = function() {
            return new Promise((t, o) => {
                e.request({
                    url: e.Urls.GameConfig,
                    method: "POST",
                    data: [],
                    success: e => {
                        var a;
                        0 == (null === (a = null == e ? void 0 : e.data) || void 0 === a ? void 0 : a.code) ? t(e.data.data) : o(e.data)
                    },
                    fail: e => {
                        o(e)
                    }
                })
            })
        }
    }(GA || (GA = {})),
    function(e) {
        e.version = "1.0.256", e.buildTime = "2021/6/29下午3:17:10"
    }(GA || (GA = {})),
    function(e) {
        let t;
        ! function(e) {
            e[e.Invalid = 0] = "Invalid", e[e.Loaded = 1] = "Loaded", e[e.Error = 2] = "Error", e[e.Shown = 3] = "Shown", e[e.Hidden = 4] = "Hidden"
        }(t || (t = {}));
        const o = "Banner";
        var a = new class {
            constructor() {
                this.initOptions = new Map, this.showOptions = new Map, this.ads = new Map, this.status = new Map, this.showCount = new Map, this.sizes = new Map, this.tryShowCount = 0
            }
            initBannerAd(a) {
                var i;
                let n, s = null !== (i = null == (n = Array.isArray(a) ? a[0] : a) ? void 0 : n.adTag) && void 0 !== i ? i : o;
                this.initOptions.set(s, n), this.status.set(s, t.Invalid);
                let r = e.PA.createBannerAd({
                    adUnitId: n.adId,
                    adIntervals: null == n ? void 0 : n.adIntervals,
                    style: {
                        left: 0,
                        top: 0,
                        width: 300
                    }
                });
                this.ads.set(s, r), r.onLoad(() => {
                    this.status.set(s, t.Loaded)
                }), r.onError(o => {
                    this.status.set(s, t.Error), e.warn("banner onError:", o)
                }), r.onResize(e => {
                    this.sizes.set(s, {
                        width: e.width,
                        height: e.height
                    }), this.updateBannerPosition(s)
                })
            }
            tryInitBannerAd(a) {
                var i, n;
                let s = null !== (i = a.initOption.adTag) && void 0 !== i ? i : o;
                this.status.set(s, t.Invalid);
                let r = e.PA.createBannerAd({
                    adUnitId: a.initOption.adId,
                    adIntervals: null === (n = a.initOption) || void 0 === n ? void 0 : n.adIntervals,
                    style: {
                        left: 0,
                        top: 0,
                        width: 300
                    }
                });
                this.ads.set(s, r), r.onLoad(() => {
                    this.status.set(s, t.Loaded), a.success()
                }), r.onError(o => {
                    this.status.set(s, t.Error), e.warn("banner onError:", o)
                }), r.onResize(e => {
                    this.sizes.set(s, {
                        width: e.width,
                        height: e.height
                    }), this.updateBannerPosition(s)
                })
            }
            updateBannerPosition(t) {
                var o, a;
                let i = this.showOptions.get(t),
                    n = this.ads.get(t),
                    s = this.sizes.get(t);
                if (!n || !s) return;
                let r = e.PA.getSystemInfoSync(),
                    l = 0,
                    d = 0;
                l = null != (null === (o = null == i ? void 0 : i.style) || void 0 === o ? void 0 : o.offsetX) ? i.style.offsetX : (r.windowWidth - s.width) / 2, d = null != (null === (a = null == i ? void 0 : i.style) || void 0 === a ? void 0 : a.offsetY) ? r.windowHeight - s.height - i.style.offsetY : r.windowHeight - s.height, n.style.left = l, n.style.top = d, e.log(`update banner position left:${l} top:${d}`)
            }
            showBanner(a) {
                var i, n;
                this.tryShowCount++;
                let s = null !== (i = null == a ? void 0 : a.adTag) && void 0 !== i ? i : o,
                    r = this.sizes.get(s);
                if (this.showOptions.set(s, a), this.ads.has(s)) {
                    let o = this.ads.get(s),
                        i = 0;
                    if (i = (null === (n = null == a ? void 0 : a.style) || void 0 === n ? void 0 : n.width) ? a.style.width : Math.min(e.PA.getSystemInfoSync().screenWidth, e.PA.getSystemInfoSync().screenHeight), o.style.width = i, (null == r ? void 0 : r.width) == i && this.updateBannerPosition(s), this.status.get(s) == t.Shown) return void(this.tryShowCount = 0);
                    o.show().then(() => {
                        this.tryShowCount = 0, this.status.set(s, t.Shown)
                    }).catch(e => {
                        try {
                            this.tryShowCount > 1 ? (this.tryShowCount = 0, null == a || a.fail()) : this.tryInitBannerAd({
                                initOption: this.initOptions.get(s),
                                success: () => {
                                    this.showBanner(a)
                                }
                            })
                        } catch (e) {}
                    })
                } else this.tryShowCount = 0, e.warn(`显示banner失败,广告标签${s}不存在`)
            }
            hideBanner(e) {
                var a;
                let i = null != e ? e : o;
                try {
                    if (this.ads.has(i)) {
                        this.showCount.has(i) ? this.showCount.set(i, this.showCount.get(i) + 1) : this.showCount.set(i, 1);
                        let e = this.showCount.get(i),
                            o = this.ads.get(i),
                            n = null === (a = this.initOptions.get(i)) || void 0 === a ? void 0 : a.validTimes;
                        o && (e && n && e >= n ? o.destroy && (this.showCount.delete(i), o.destroy(), this.status.set(i, t.Invalid), this.initBannerAd(this.initOptions.get(i))) : o.hide && (o.hide(), this.status.set(i, t.Hidden)))
                    }
                } catch (e) {
                    e(e)
                }
            }
            hideAllBanner() {}
            resumeShowBanner() {}
            clearAllBanner() {}
            isExistBanner(e) {
                return !(!this.ads.has(e) || this.status.get(e) != t.Loaded && this.status.get(e) != t.Shown && this.status.get(e) != t.Hidden)
            }
        };
        e.initBannerAd = function(t) {
            e.isPlatform([e.Platform.Android]) || null == a || a.initBannerAd(t)
        }, e.showBanner = function(t) {
            var o, i, n, s, r, l, d, h;
            if (e.isPlatform([e.Platform.Android, e.Platform.iOS])) {
                let a = null !== (i = null === (o = null == t ? void 0 : t.style) || void 0 === o ? void 0 : o.offsetX) && void 0 !== i ? i : 0,
                    c = null !== (s = null === (n = null == t ? void 0 : t.style) || void 0 === n ? void 0 : n.offsetY) && void 0 !== s ? s : 0,
                    f = null !== (l = null === (r = null == t ? void 0 : t.style) || void 0 === r ? void 0 : r.width) && void 0 !== l ? l : 0,
                    u = null !== (h = null === (d = null == t ? void 0 : t.style) || void 0 === d ? void 0 : d.height) && void 0 !== h ? h : 0;
                e.PA.showBanner(a, c, f, u)
            } else null == a || a.showBanner(t)
        }, e.hideBanner = function(t) {
            e.isPlatform([e.Platform.Android, e.Platform.iOS]) ? e.PA.hideBanner() : null == a || a.hideBanner(t)
        }, e.hideAllBanner = function() {
            e.isPlatform([e.Platform.Android]) ? e.PA.hideAllBanner() : e.isPlatform(e.Platform.iOS) || null == a || a.hideAllBanner()
        }, e.resumeShowBanner = function() {
            e.isPlatform([e.Platform.Android]) ? e.PA.resumeShowBanner() : e.isPlatform(e.Platform.iOS) || null == a || a.resumeShowBanner()
        }, e.clearAllBanner = function() {
            e.isPlatform([e.Platform.Android]) ? e.PA.clearAllBanner() : e.isPlatform(e.Platform.iOS) || null == a || a.clearAllBanner()
        }, e.isExistBanner = function(e) {
            return null == a ? void 0 : a.isExistBanner(e)
        }
    }(GA || (GA = {})), GA || (GA = {}),
    function(e) {
        var t = new class {};
        e.showFullScreenVideoAd = function() {
            e.Info.isPreview || e.PA.showFullScreenVideoAd()
        }, e.setFullScreenVideoAdPlayCallback = function(e) {
            t.playCallback = e
        }, e.invokeFullScreenVideoAdPlayCallback = function(e) {
            var o;
            null === (o = null == t ? void 0 : t.playCallback) || void 0 === o || o.call(t, e)
        }
    }(GA || (GA = {})),
    function(e) {
        e.showInterstitialAd = function() {
            e.Info.isPreview || e.PA.showInterstitialAd()
        }
    }(GA || (GA = {})),
    function(e) {
        e.showNativeAd = function(t) {
            e.Info.isPreview || e.isPlatform([e.Platform.iOS, e.Platform.Android]) && e.PA.showNativeAd(t)
        }, e.hideNativeAd = function() {
            e.Info.isPreview || e.isPlatform([e.Platform.iOS, e.Platform.Android]) && e.PA.hideNativeAd()
        }
    }(GA || (GA = {})),
    function(e) {
        let t;
        ! function(e) {
            e[e.Default = 0] = "Default", e[e.Loading = 1] = "Loading", e[e.Loaded = 2] = "Loaded", e[e.Showing = 3] = "Showing", e[e.End = 4] = "End", e[e.Error = 5] = "Error"
        }(t || (t = {}));
        var o = new class {
            constructor() {
                this.adIds = [], this.currAdIdIdx = -1, this.ad = null, this.showOption = null, this.videoPlayTimeStamp = 0, this.status = t.Default, this.closeTip = "看完视频才能获得奖励哦", this.videoPlayCallbacks = [], this.videoPlayEndCallbacks = [], this.videoCloseCallbacks = []
            }
            init(e) {
                this.adIds = e, this.currAdIdIdx = -1, this.initNextAd()
            }
            setCloseTip(e) {
                this.closeTip = e
            }
            haveRewardVideo() {
                return this.status == t.Loaded
            }
            onLoad() {
                this.status = t.Loaded
            }
            onError(o) {
                var a, i;
                this.status = t.Error, this.showOption && (e.sentLog("VideoAdFailed", null, {
                    type: this.showOption.tag,
                    page: null !== (a = this.showOption.page) && void 0 !== a ? a : ""
                }), e.PA.showToast({
                    title: "抱歉，没有找到视频",
                    icon: "none",
                    mask: !1
                }), null === (i = this.showOption) || void 0 === i || i.result({
                    errorMsg: JSON.stringify(o),
                    reward: !1,
                    shown: !1
                })), e.isPlatform(e.Platform.OPPO) && this.ad.load(), this.showOption = null
            }
            onClose(o) {
                var a, i, n;
                o.isEnded ? (e.Info.rewardUserData.data.has(this.showOption.tag) && e.Info.rewardUserData.data.get(this.showOption.tag).currCount++, this.videoPlayEndCallbacks.forEach(e => {
                    try {
                        e()
                    } catch (e) {}
                })) : this.videoCloseCallbacks.forEach(e => {
                    try {
                        e()
                    } catch (e) {}
                }), this.status = t.End, null === (a = this.showOption) || void 0 === a || a.result({
                    reward: null == o ? void 0 : o.isEnded,
                    shown: !0,
                    ecpm: null !== (i = o.ecpm) && void 0 !== i ? i : 0
                }), e.sentLog((null == o ? void 0 : o.isEnded) ? "VideoAdEnded" : "VideoAdClosed", Math.round((Date.now() - this.videoPlayTimeStamp) / 1e3), {
                    type: this.showOption.tag,
                    page: null !== (n = this.showOption.page) && void 0 !== n ? n : ""
                }), e.isPlatform(e.Platform.OPPO) && !e.Info.isPreview && this.ad.load(), this.showOption = null, this.status = t.End, (null == o ? void 0 : o.isEnded) || this.closeTip && "" != this.closeTip && e.PA.showToast({
                    title: this.closeTip,
                    mask: !0,
                    icon: "none"
                })
            }
            initNextAd() {
                this.adIds.length > 0 && !e.isPlatform(e.Platform.Android) && (this.currAdIdIdx = (this.currAdIdIdx + 1) % this.adIds.length, this.ad = e.PA.createRewardedVideoAd({
                    adUnitId: this.adIds[this.currAdIdIdx],
                    multiton: !1
                }), this.status = t.Loading, this.ad.onLoad(() => {
                    this.onLoad()
                }), this.ad.onError(e => {
                    this.onError(e)
                }), this.ad.onClose(e => {
                    this.onClose(e)
                }), e.isPlatform([e.Platform.OPPO]) && this.ad.load())
            }
            showVideoAd(t) {
                var o;
                this.showOption ? e.log("reward video is showing with " + this.showOption.page + " - " + this.showOption.tag) : (this.showOption = t, e.sentLog("TryPlayVideoAd", null, {
                    type: this.showOption.tag,
                    page: null !== (o = this.showOption.page) && void 0 !== o ? o : ""
                }), e.Info.isPreview ? this.onClose({
                    isEnded: !0
                }) : e.isPlatform(e.Platform.QuTouTiao) ? qttGame.showVideo(e => {
                    this.onClose({
                        isEnded: 1 == e
                    })
                }) : e.isPlatform(e.Platform.Android) ? e.PA.showRewardVideoAd(t => {
                    var o;
                    e.log("reward video Android show callback:" + JSON.stringify(t)), t.shown ? this.onClose({
                        isEnded: t.reward,
                        ecpm: t.ecpm
                    }) : (this.showOption && (null === (o = this.showOption) || void 0 === o || o.result({
                        errorMsg: JSON.stringify(t),
                        reward: !1,
                        shown: !1
                    })), this.showOption = null)
                }) : e.isPlatform(e.Platform.iOS) ? e.PA.showRewardVideoAd(t => {
                    var o;
                    e.log("reward video ios show callback:" + JSON.stringify(t)), t.shown ? this.onClose({
                        isEnded: t.reward,
                        ecpm: t.ecpm
                    }) : (this.showOption && (null === (o = this.showOption) || void 0 === o || o.result({
                        errorMsg: JSON.stringify(t),
                        reward: !1,
                        shown: !1
                    })), this.showOption = null)
                }) : (null == this.ad && this.initNextAd(), this.ad.show().then(e => {
                    this.videoPlayTimeStamp = Date.now(), this.showAdResult(!0, "")
                }).catch(e => {
                    this.showAdResult(!1, JSON.stringify(e))
                })))
            }
            showAdResult(t, o) {
                var a;
                this.showOption && e.sentLog(t ? "VideoAdSuccess" : "VideoAdFailed", null, {
                    type: this.showOption.tag,
                    page: null !== (a = this.showOption.page) && void 0 !== a ? a : ""
                }), t ? this.videoPlayCallbacks.forEach(e => {
                    try {
                        e()
                    } catch (e) {}
                }) : (e.isPlatform(e.Platform.OPPO) && this.ad.load(), this.onError({
                    errCode: 1,
                    errMsg: o
                }))
            }
            addPlayCallback(e) {
                this.videoPlayCallbacks.push(e)
            }
            addPlayEndCallback(e) {
                this.videoPlayEndCallbacks.push(e)
            }
            addCloseCallback(e) {
                this.videoCloseCallbacks.push(e)
            }
            removePlayCallback(e) {
                let t = this.videoPlayCallbacks.indexOf(e);
                t >= 0 && this.videoPlayCallbacks.splice(t, 1)
            }
            removePlayEndCallback(e) {
                let t = this.videoPlayEndCallbacks.indexOf(e);
                t >= 0 && this.videoPlayEndCallbacks.splice(t, 1)
            }
            removeCloseCallback(e) {
                let t = this.videoCloseCallbacks.indexOf(e);
                t >= 0 && this.videoCloseCallbacks.splice(t, 1)
            }
        };
        e.haveRewardVideo = function() {
            return o.haveRewardVideo()
        }, e.showVideoAd = function(e) {
            o.showVideoAd(e)
        }, e.initRewardVideoAd = function(t) {
            e.Info.isPreview || o.init(t)
        }, e.addVideoPlayCallback = function(e) {
            o.addPlayCallback(e)
        }, e.addVideoEndCallback = function(e) {
            o.addPlayEndCallback(e)
        }, e.addVideoCloseCallback = function(e) {
            o.addCloseCallback(e)
        }, e.removeVideoPlayCallback = function(e) {
            o.removePlayCallback(e)
        }, e.removeVideoEndCallback = function(e) {
            o.removePlayEndCallback(e)
        }, e.removeVideoCloseCallback = function(e) {
            o.removeCloseCallback(e)
        }, e.setInterruptPlayTip = function(e) {
            o.setCloseTip(e)
        }
    }(GA || (GA = {})),
    function(e) {
        e.showSplashAd = function() {
            var t;
            e.Info.isPreview || null === (t = e.PA.showSplashAd) || void 0 === t || t.call(e.PA)
        }
    }(GA || (GA = {}));