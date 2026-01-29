! function() {
    "use strict";
    const e = new class {
        constructor() {
            this.uid = "", this.openid = "", this.isPreview = !1, this.nickName = "", this.avatar = "", this.channel = "", this.scene = "", this.appid = "", this.sceneAndSourceAppId = "", this.requestUrl = "", this.nodeList = [], this.eventQueue = []
        }
        check() {
            console.log("G is ok.")
        }
        init() {
            console.log(ProjectConfig), this.requestUrl = "krq://game.17tcw.com/default", this.isPreview || (GA.PA.onShow(() => {
                Laya.timer.resume(), console.log("回到前台")
            }), GA.PA.onHide(() => {
                console.log("切到后台"), e.uid && (GameData.onHideTime = Date.now(), GameData.save(), GameData.upload()), Laya.timer.pause()
            })), Laya.timer.loop(1e3, this, this.onUpdate, [1])
        }
        initGA(t) {
            var i;
            let a = "",
                s = null,
                o = null;
            "undefined" != typeof GPC ? (console.log("GPC:", GPC), GPC.isPreview ? (a = null !== (i = GPC.appid) && void 0 !== i ? i : "", s = GPC.platform, 
            o = GPC.uuid, this.isPreview = !0) : (a = GPC.appid, s = GPC.platform, o = GPC.uuid)) : Laya.Browser.onAndroid ? s = GA.Platform.Android : Laya.Browser.onIOS && (s = GA.Platform.iOS),
            GA.init({
                isPreview: this.isPreview,
                debugLog: !1,
                engine: GA.EngineType.LayaAir,
                appId: a,
                platform: s,
                uuid: o,
                channelKey: ProjectConfig.AppChannel,
                resolution: {
                    width: 1280,
                    height: 720
                },
                sharePath: ProjectConfig.AppChannel + "=001",
                withoutRewardVideoAd: this.isPreview,
                uploadGameTimeIntervals: 30
            }).then(() => {
                console.log("GA init success."), this.init(), this.appid || (this.appid = GA.Info.appId), this.scene = GA.Info.scene, this.channel = GA.Info.channelId, this.sceneAndSourceAppId = this.scene + "_" + this.sourceAppId, console.log('appId is "' + this.appid + '"'), console.log('Channel is "' + this.channel + '"'), console.log("scene is " + this.scene), console.log("distributionChannel is " + GA.Info.distributionChannel), console.log("Server UUID : " + o + ", UnderCheck:" + GA.Info.underCheck), console.log("SystemInfo: " + JSON.stringify(GA.PA.getSystemInfoSync()));
                let e = "",
                    i = "",
                    a = "";
                this.isAndroidOPPO() ? AdManager.initNativeAd("") : this.isOhayoMiniGame() && document.addEventListener("visibilitychange", e => {
                    "visible" == document.visibilityState ? (console.log("game show."), window.focus()) : "hidden" == document.visibilityState && console.log("game hide.")
                });
                ex.listenerOnError(), e && AdManager.initBannerAd(e), i && AdManager.initRewardVideoAd(i), a && AdManager.initInterstitialAd(a), t && t()
            }).catch(i => {
                console.log("GA init failed. " + i), e.showModal({
                    title: "提示",
                    content: "获取配置失败,点击重试",
                    showCancel: !1,
                    confirmText: "重试",
                    success: e => {
                        //this.initGA(t)
                    }
                })
            })
        }
        onUpdate(e) {
            this.onUpdateNodeTime(e)
        }
        setOpenId(e) {
            this.openid = e, GA.Info.openId = e
        }
        get underCheck() {
            return GA.Info.underCheck
        }
        get sourceAppId() {
            return GA.Info.sourceAppid
        }
        isWeChat() {
            return GA.isPlatform(GA.Platform.WeChat)
        }
        isByteDance() {
            return GA.isPlatform(GA.Platform.ByteDance)
        }
        isKwaigame() {
            return GA.isPlatform(GA.Platform.Kwaigame)
        }
        isOPPO() {
            return GA.isPlatform(GA.Platform.OPPO)
        }
        isVivo() {
            return GA.isPlatform(GA.Platform.Vivo)
        }
        isQQ() {
            return GA.isPlatform(GA.Platform.QQ)
        }
        isAndroid() {
            return GA.isPlatform(GA.Platform.Android)
        }
        isAndroidOPPO() {
            return this.isAndroid() && GA.Info.distributionChannel == GA.DistributionChannel.OPPO
        }
        isOhayoMiniGame() {
            return GA.isPlatform(GA.Platform.OhayoMiniGame)
        }
        isiOS() {
            return GA.isPlatform(GA.Platform.iOS)
        }
        isNative() {
            return e.isiOS() || e.isAndroid()
        }
        randomShare(e, t, i, a) {
            GA.randomShare({
                tag: t,
                page: e,
                result: e => {
                    e && e.reward ? (AdManager.refreshRewardScoreStrategy(t), i && i()) : a && a()
                }
            })
        }
        isNextRewardVideo(t, i) {
            return !e.isWeChat() || GA.isNextRewardVideo(t + "-" + i)
        }
        rewardOperation(t, i, a, s, o) {
            this.clickEvent(t, i, "video", o);
            let n = e.isNextRewardVideo(t, i);
            i = t + "-" + i, n ? AdManager.showVideoAd(t, i, a, s, () => {
                !this.underCheck && this.isWeChat() ? this.randomShare(t, i, a, s) : (s && s(), this.showToast({
                    title: "Sorry, no video ads"
                }))
            }) : this.randomShare(t, i, a, s)
        }
        pushEvent(e, t, i) {
            this.pushEvents([{
                eventId: e,
                detail: t,
                extraNum: i
            }])
        }
        pushEvents(e) {
            if (this.isPreview) return;
            let t = [];
            e.forEach(e => {
                t.push({
                    eventId: e.eventId,
                    detail: e.detail ? JSON.stringify(e.detail) : null,
                    extraNum: e.extraNum ? e.extraNum : 0
                })
            }), GA.sentLogs(e)
        }
        navigateToMiniProgram(e, t, i, a) {
            this.isPreview || GA.PA.navigateToMiniProgram({
                appId: t.appid,
                pkgName: t.appid,
                path: t.path,
                success: a => {
                    GA.saveRedirect(e, t.appid, t.path), i && i(a)
                },
                fail: e => {
                    try {
                        console.warn(e.errMsg)
                    } catch (e) {}
                    a && a()
                }
            })
        }
        setStorageSync(e, t) {
            try {
                GA.PA.setStorageSync(e, t)
            } catch (i) {
                console.log("GA.setStorageSync err " + e + " : " + JSON.stringify(t))
            }
        }
        getStorageSync(e) {
            try {
                return GA.PA.getStorageSync(e)
            } catch (t) {
                return console.log("GA.getStorageSync err " + e), ""
            }
        }
        clearStorage(e) {
            try {
                GA.PA.clearStorage(e)
            } catch (e) {
                console.log("GA.clearStorage err.")
            }
        }
        showToast(e) {
            this.isPreview ? console.log("showToast:" + e.title) : GA.PA.showToast({
                title: e.title,
                icon: "none",
                duration: 2e3
            })
        }
        showModal(e) {
            this.isPreview ? console.log("showModal:" + e.content) : GA.PA.showModal(e)
        }
        showLoading(t) {
            this.isPreview || e.isNative() || GA.PA.showLoading({
                title: t || "加载中...",
                mask: !0
            })
        }
        hideLoading() {
            this.isPreview || GA.PA.hideLoading({})
        }
        vibrateShort() {
            this.isPreview || GA.PA.vibrateShort({})
        }
        vibrateLong() {
            this.isPreview || GA.PA.vibrateLong({})
        }
        getMenuButtonBoundingClientRect() {
            let e = GA.PA.getMenuButtonBoundingClientRect();
            return e || {
                width: 0,
                height: 0,
                top: 0,
                right: 0,
                bottom: 0,
                left: 0
            }
        }
        compareVersion(e) {
            let t = GA.PA.getSystemInfoSync().SDKVersion.split("."),
                i = e.split(".");
            const a = Math.max(t.length, i.length);
            for (; t.length < a;) t.push("0");
            for (; i.length < a;) i.push("0");
            for (let e = 0; e < a; e++) {
                const a = parseInt(t[e]),
                    s = parseInt(i[e]);
                if (a > s) return 1;
                if (a < s) return -1
            }
            return 0
        }
        isLongScreen() {
            if (Laya.stage.width > Laya.stage.height) {
                if (Laya.stage.width / Laya.stage.height > 1.9) return !0
            } else if (Laya.stage.width < Laya.stage.height && Laya.stage.height / Laya.stage.width > 1.9) return !0;
            return !1
        }
        isLowEndDevice() {
            let e = GA.PA.getSystemInfoSync(),
                t = ["iPhone 7", "iPhone 6", "iPhone 5"];
            for (let i = 0; i < t.length; i++)
                if (e.model.indexOf(t[i]) >= 0) return !0;
            return !1
        }
        isIPhoneX() {
            let e = GA.PA.getSystemInfoSync();
            return e.model.indexOf("iPhone X") >= 0 || e.model.indexOf("iPhone 12") >= 0 || e.model.indexOf("iPhone12") >= 0
        }
        isIPhone() {
            return GA.PA.getSystemInfoSync().model.indexOf("iPhone") >= 0
        }
        isIPad() {
            return GA.PA.getSystemInfoSync().model.indexOf("iPad") >= 0
        }
        isAndroidDevice() {
            return GA.PA.getSystemInfoSync().platform.indexOf("android") >= 0
        }
        onUpdateNodeTime(e) {
            if (this.nodeList.length > 0) {
                this.nodeList[this.nodeList.length - 1].time += e
            }
        }
        addEventToQueue(e, t, i) {
            this.eventQueue.push({
                eventId: e,
                detail: t,
                extraNum: i
            })
        }
        addEventsToQueue(e) {
            e.forEach(e => {
                this.eventQueue.push(e)
            })
        }
        pushEventCallLater() {
            this.eventQueue.length > 0 && (this.pushEvents(this.eventQueue), this.eventQueue.splice(0, this.eventQueue.length))
        }
        enterPageEvent(e) {
            var t;
            if (this.nodeList.push({
                    page: e.page,
                    time: 0
                }), !e.page) return void console.error("pageName is null!");
            this.addEventToQueue("EnterPage", {
                page: e.page,
                existRedirect: e.existRedirect ? 1 : 0,
                existVideo: e.existVideo ? 1 : 0,
                existBanner: e.existBanner ? 1 : 0,
                openType: null !== (t = e.openType) && void 0 !== t ? t : 0
            }), Laya.timer.callLater(this, this.pushEventCallLater);
            let i = this.nodeList.length,
                a = this.nodeList[i - 2];
            e.page != Model.PageName.TankShop && a && a.page == Model.PageName.Lobby && AdManager.hideCustomAd(Model.AdTag.VerticalList)
        }
        closePage(e) {
            let t = this.removePage(e.page);
            t && this.pushEvent("ClosePage", {
                page: e.page
            }, t.time);
            let i = this.nodeList.length,
                a = this.nodeList[i - 1];
            if (a && a.page == Model.PageName.Lobby && this.isLongScreen() && this.isWeChat()) {
                let e = GA.PA.getSystemInfoSync(),
                    t = GA.PA.getMenuButtonBoundingClientRect().bottom;
                AdManager.showCustomAd({
                    tag: Model.AdTag.VerticalList,
                    style: {
                        top: t + 2,
                        left: e.screenWidth - 90
                    }
                })
            }
        }
        removePage(e) {
            for (let t = 0; t < this.nodeList.length; t++)
                if (this.nodeList[t].page == e) {
                    let e = this.nodeList[t];
                    return this.nodeList.splice(t, 1), e
                } return null
        }
        videoRequestEvent(e, t) {
            e || console.error("pageName is empty!");
            let i = [];
            t.forEach(t => {
                i.push({
                    eventId: "VideoRequest",
                    detail: {
                        page: e,
                        type: e + "-" + t
                    }
                })
            }), this.addEventsToQueue(i), Laya.timer.callLater(this, this.pushEventCallLater)
        }
        clickEvent(e, t, i, a) {
            if (this.nodeList && this.nodeList.length > 0) {
                e || console.error("pageName is empty!"), t = e + "-" + t;
                let s = this.nodeList[this.nodeList.length - 1],
                    o = !1;
                s.map ? s.map.get(i) || (s.map.set(i, 1), o = !0) : (s.map = new Map, s.map.set(i, 1), o = !0);
                let n = "video" == i ? t : null,
                    r = "other" != i ? s.time : 0,
                    l = {
                        page: e,
                        eventType: "click",
                        posType: i,
                        pos: n,
                        isFirstClick: o ? 1 : 0
                    };
                a && (l.classify = a), this.pushEvent(t, l, r)
            }
        }
    };
    window.G = e;
    const t = new class {
        constructor() {
            this.Debug = !1, this.NoAd = !1, this.AppName = "我坦克特牛", this.AppChannel = "krq_wtktn", this.AdConfig = null, this.ReviveButtonDelayShow = 5e3, this.AdCheck = !1, this.AdCheatConfig = null, this.AdConfig = {}, this.AdConfig.BannerUpdateTimes = 3, GA.isPlatform([GA.Platform.OPPO, GA.Platform.Vivo]) && (this.AdConfig.BannerUpdateTimes = 99999)
        }
        check() {
            console.log("ProjectConfig is ok.")
        }
    };
    window.ProjectConfig = t;
    const i = new class {
        constructor() {
            this.bannerAdID = "", this.videoAdID = null, this.bannerAD = null, this.bannerShowCount = 0, this.currVideoTag = "", this.bannerVisible = !1, this.selfBanner = null, this.closeAdBtn = null, this.videoAd = null, this.videoPageName = "", this.videoShowTime = 0, this.videoSuccess = null, this.videoFail = null, this.isVideoTryShowing = !1, this.videoIsReady = !1, this.lastShowFullVideoTime = 0, this.interstitialAd = null, this.interstitialSuccess = null, this.interstitialFail = null, this.nativeAd = null, this.nativeAdList = null, this.nativeIsReady = !1, this.nativeAdShowCount = 0, this.appBoxAd = null, this.prevAppBoxLoadTime = 0, this.blockAdID = null, this.blockStyles = new Map, this.blockAds = new Map, this.customAdIds = new Map, this.customAds = new Map, this.customAdValidTimes = new Map, this.gamePortalAd = null, this.gamePortalIsReady = !1, this.gameBannerAd = null, this.gameBannerIsReady = !1
        }
        check() {
        }
        initBannerAd(e) {
        }
        showBannerWithTimes(e) {
        }
        hideBannerWithTimes() {
        }
        showBanner(e) {
           //ShowBanner();
        }
        showCloseAdButton() {}
        hideCloseAdButton() {
        }
        createSelfBanner(e) {}
        hideBanner() {
            //HideBanner();
        }
        refreshBannerShow(e) {

        }
        refreshBannerPos(e) {

        }
        initRewardVideoAd(e) {
        }
        createRewardVideoAd() {

        }
        isVideoReady() {
            return true
        }
        showVideoAd(e, t, i, a, s) {
            ShowRewarded(i);
        }
        onShowVideoAd(e, t, i) {
            
        }
        refreshRewardScoreStrategy(e) {
        }
        onCloseVideoAd(e) {
            
        }
        onVideoAdError() {}
        reloadVideoAd() {
        }
        showFullVideoAd() {

        }
        initInterstitialAd(e) {

        }
        showInterstitialAd(e, t) {
            if(e)e();
            //ShowInter(e);
        }
        initNativeAd(e) {

        }
        isNativeReady() {
            return false
        }
        reloadNativeAd() {
            
        }
        checkReloadNativeAd() {
        }
        reportAdShow(e) {
        }
        reportAdClick(e) {
        }
        getNativeAd() {
            return null;
        }
        initAppBoxAd(e) {
            
        }
        loadAppBox(e, t) {
            
        }
        showAppBox() {
            
        }
        initBlockAd(e) {
        }
        setBlockAdStyle(e) {
            
        }
        createBlockAd(e) {
            
        }
        initCustomAd(e) {
            
        }
        setCustomAdValidTimes(e) {
            
        }
        createCustomAd(e) {
            
        }
        showCustomAd(e) {
            
        }
        hideCustomAd(e) {
        
        }
        createCustomBlockAd(e) {
            
        }
        showCustomBlockAd(e) {
        }
        hideCustomBlockAd(e) {
        }
        deleteCustomBlockAd(e) {
        }
        initGamePortalAd(e) {
            
        }
        hasGamePortal() {
            return false
        }
        showGamePortalAd() {
            this.gamePortalAd && (this.hasGamePortal() ? this.gamePortalAd.show() : (this.gamePortalAd.load(), G.showToast({
                title: "Sorry, there are no featured listings at this time."
            })))
        }
        hideGamePortalAd() {
        }
        initGameBannerAd(e) {
            
        }
        showGameBannerAd() {
            
        }
        hideGameBannerAd() {
        }
    };
    window.AdManager = i;
    window.SoundManager = new class {
        constructor() {
            this.soundMap = new Map, this.isSoundValid = !0, this.isMusicValid = !0
        }
        playSound(e, t) {
            if (G.isNative() && (this.isSoundValid = !1, console.log("SoundValid=" + this.isSoundValid)), !this.soundMap.get(e) && this.isSoundValid) {
                this.soundMap.set(e, !0);
                let i = Laya.SoundManager.playSound(e, null != t ? t : 1),
                    a = 1;
                i && i.duration > 1 && (a = i.duration), Laya.timer.once(1e3 * a, this, () => {
                    this.soundMap.set(e, !1)
                })
            }
        }
        playSoundMultiple(e) {
            this.isSoundValid && Laya.SoundManager.playSound(e)
        }
        playMusic(e, t) {
            this.isMusicValid && Laya.SoundManager.playMusic(e, null != t ? t : 0)
        }
        stopMusic() {
            this.isMusicValid && Laya.SoundManager.stopMusic()
        }
        stopSound(e) {
            Laya.SoundManager.stopSound(e)
        }
    };
    var a;
    ! function(e) {
        class t {
            constructor(e) {
                this.target = null, this.timeLine = null, this.actionTimes = 0, this.callbackMap = null, this.endCallback = null, this.target = e, this.timeLine = new Laya.TimeLine, Laya.timer.frameLoop(1, this, this.onUpdate)
            }
            get actionLabel() {
                return "action" + this.actionTimes
            }
            onUpdate() {
                ex.isValidTimerDelta() && this.target && this.target.destroyed && this.clear()
            }
            clear() {
                var e;
                null === (e = this.callbackMap) || void 0 === e || e.clear(), this.timeLine.destroy(), Laya.timer.clear(this, this.onUpdate)
            }
            countTimes() {
                this.actionTimes++
            }
            to(e, t, i) {
                return this.timeLine.addLabel(this.actionLabel, 0).to(this.target, t, e, i), this.countTimes(), this
            }
            from(e, t, i) {
                return this.timeLine.addLabel(this.actionLabel, 0).from(this.target, t, e, i), this.countTimes(), this
            }
            delay(e) {
                return this.timeLine.from(this.target, {}, e), this.countTimes(), this
            }
            call(e) {
                return this.callbackMap || (this.callbackMap = new Map, this.timeLine.on(Laya.Event.LABEL, this, this.onTimeLineLabel)), this.callbackMap.set(this.actionLabel, e), this
            }
            callEnd(e) {
                return this.endCallback = e, this
            }
            listenerEnd() {
                this.timeLine.on(Laya.Event.COMPLETE, this, this.onTimeLineComplete)
            }
            onTimeLineLabel(e) {
                let t = this.callbackMap.get(e);
                t && t()
            }
            onTimeLineComplete() {
                this.endCallback && this.endCallback(), this.clear()
            }
            start(e) {
                e || this.listenerEnd(), this.timeLine.play(0, e)
            }
        }(a || (a = {})).tween = function(e) {
            return new t(e)
        }
    }(), window.TimeLine = a;
    const s = new class {
        constructor() {
            this.battleTimes = 0, this.gold = 0, this.gem = 0, this.onHideTime = 0, this.signday = 0, this.lastsigntime = 0, this.receiveData = null, this.currTank = 1001, this.unlockTankId = 1001, this.seatList = [], this.tankList = [], this.currUAV = 0, this.uavList = [], this.playVideoTimes = 0, this.duanStar = 0, this.duanMax = 0, this.lastGameTime = 0
        }
        check() {
            console.log("GameData is ok.")
        }
        initWithData(e) {
            var t, i;
            try {
                if (null == e || "" == e) {
                    this.gold = null !== (t = GameConfig.GameConf.gold) && void 0 !== t ? t : 0, this.gem = null !== (i = GameConfig.GameConf.diamonds) && void 0 !== i ? i : 0;
                    for (let e = 0; e < GameModel.SEAT_COUNT; e++) this.seatList.push(0);
                    return void(this.seatList[0] = GameConfig.TankMinID)
                }
                let a = JSON.parse(e);
                a.onHideTime && (this.onHideTime = a.onHideTime), a.gold && (this.gold = Math.round(a.gold)), a.gem && (this.gem = Math.round(a.gem)), a.battleTimes && (this.battleTimes = a.battleTimes), a.signday && (this.signday = a.signday), a.lastsigntime && (this.lastsigntime = a.lastsigntime), a.receiveData && (this.receiveData = a.receiveData), a.currTank && (this.currTank = a.currTank), a.unlockTankId && (this.unlockTankId = a.unlockTankId), a.seatList && (this.seatList = a.seatList), a.tankList && (this.tankList = a.tankList), a.currUAV && (this.currUAV = a.currUAV), a.uavList && (this.uavList = a.uavList), a.playVideoTimes && (this.playVideoTimes = a.playVideoTimes), a.duanStar && (this.duanStar = a.duanStar), a.duanMax && (this.duanMax = a.duanMax)
            } catch (e) {
                console.warn(e)
            }
        }
        initTestOpenIdData() {
            (ProjectConfig.NoAd || G.isPreview && !G.isOhayoMiniGame()) && (this.gold = 1e5, this.gem = 1200, this.currUAV = 2001, this.uavList.push({
                type: this.currUAV,
                level: 10,
                fighttimes: 4,
                lastfighttime: Date.now()
            }))
        }
        save() {
            try {
                this.lastGameTime = Date.now(), G.setStorageSync("GameData", JSON.stringify(this))
            } catch (e) {
                console.warn(e)
            }
        }
        upload() {
            this.lastGameTime = Date.now();
            let e = JSON.stringify(this),
                t = GameConfig.getCurrentDuanInfo().rank;
            API.request({
                path: "game/reqSaveUser",
                params: {
                    userId: G.uid,
                    data: e,
                    rank: t
                },
                success: e => {}
            })
        }
        saveAndUpload() {
            G.isPreview && !G.isOhayoMiniGame() || Laya.timer.callLater(this, this.callLaterSaveAndUpload)
        }
        callLaterSaveAndUpload() {
            this.save(), G.isPreview || this.upload()
        }
        addGold(e) {
            (e = Math.round(e)) > 0 && (this.gold += e, this.saveAndUpload())
        }
        payGold(e) {
            return this.gold >= e && (this.gold -= e, this.saveAndUpload(), !0)
        }
        addGem(e) {
            e > 0 && (this.gem += e, this.saveAndUpload())
        }
        payGem(e) {
            return this.gem >= e && (this.gem -= e, this.saveAndUpload(), !0)
        }
        addPlayeVideoTimes() {
            this.playVideoTimes++, this.saveAndUpload()
        }
        passLevel() {
            this.battleTimes < 20 && this.battleTimes++, this.saveAndUpload()
        }
        signIn() {
            this.signday < 6 && (this.signday++, 6 == this.signday && (this.signday = 0)), this.lastsigntime = Date.now(), this.saveAndUpload()
        }
        receiveGold(e) {
            this.addGold(e), this.receiveData ? (this.receiveData.goldtimes++, this.receiveData.lastgettime = Date.now()) : this.receiveData = {
                goldtimes: 1,
                gemtimes: 0,
                lastgettime: Date.now()
            }
        }
        receiveGem(e) {
            this.addGem(e), this.receiveData ? (this.receiveData.gemtimes++, this.receiveData.lastgettime = Date.now()) : this.receiveData = {
                goldtimes: 0,
                gemtimes: 1,
                lastgettime: Date.now()
            }
        }
        getReceiveGoldTimes() {
            return this.receiveData ? this.receiveData.goldtimes : 0
        }
        getReceiveGemTimes() {
            return this.receiveData ? this.receiveData.gemtimes : 0
        }
        resetReceiveData() {
            this.receiveData = {
                goldtimes: 0,
                gemtimes: 0,
                lastgettime: Date.now()
            }
        }
        getTankData(e) {
            for (let t = 0; t < this.tankList.length; t++)
                if (this.tankList[t].tankId == e) return this.tankList[t];
            return null
        }
        getBuyTimes(e) {
            var t, i;
            return null !== (i = null === (t = this.getTankData(e)) || void 0 === t ? void 0 : t.buytimes) && void 0 !== i ? i : 0
        }
        buyTank(e) {
            let t = this.getTankData(e);
            t ? t.buytimes++ : this.tankList.push({
                tankId: e,
                buytimes: 1
            }), this.saveAndUpload()
        }
        changeUseTank(e) {
            this.currTank = e
        }
        unlockTank(e) {
            this.unlockTankId = e
        }
        getUAV(e) {
            for (let t = 0; t < this.uavList.length; t++)
                if (this.uavList[t].type == e) return this.uavList[t];
            let t = {
                type: e,
                level: 0,
                lastfighttime: 0,
                fighttimes: 0
            };
            return this.uavList.push(t), this.saveAndUpload(), t
        }
        hasUAV(e) {
            let t = this.getUAV(e);
            return !!t && t.level > 0
        }
        buyUAV(e) {
            this.getUAV(e).level = 1, this.saveAndUpload()
        }
        gradeUAV(e) {
            this.getUAV(e).level++, this.saveAndUpload()
        }
        getUAVLevel(e) {
            if (e > 0) {
                return this.getUAV(e).level
            }
            return 0
        }
        changeUseUAV(e) {
            this.currUAV = e
        }
        uavGoToWar(e) {
            let t = this.getUAV(e);
            t.fighttimes++, t.lastfighttime = Date.now(), this.saveAndUpload()
        }
        updateUseUAVTime(e) {
            this.getUAV(e).lastfighttime = Date.now(), this.saveAndUpload()
        }
        restoreUAV(e) {
            let t = this.getUAV(e);
            t.fighttimes = 0, t.lastfighttime = 0, this.saveAndUpload()
        }
        addStar() {
            this.duanStar++, this.saveAndUpload()
        }
        subStar() {
            this.duanStar > 0 && (this.duanStar--, this.saveAndUpload())
        }
        unlockDuan(e) {
            return e > this.duanMax && (this.duanMax = e, this.saveAndUpload(), !0)
        }
    };
    window.GameData = s;
    const o = new class {
        constructor() {
            this.delta = 2914840472
        }
        longArrayToString(e, t) {
            let i = e.length,
                a = i - 1 << 2;
            if (t) {
                let t = e[i - 1];
                if (t < a - 3 || t > a) return null;
                a = t
            }
            for (let t = 0; t < i; ++t) e[t] = String.fromCharCode(255 & e[t], e[t] >>> 8 & 255, e[t] >>> 16 & 255, e[t] >>> 24 & 255);
            return t ? e.join("").substring(0, a) : e.join("")
        }
        stringToLongArray(e, t) {
            let i = e.length,
                a = [];
            for (let t = 0; t < i; t += 4) a[t >> 2] = e.charCodeAt(t) | e.charCodeAt(t + 1) << 8 | e.charCodeAt(t + 2) << 16 | e.charCodeAt(t + 3) << 24;
            return t && (a[a.length] = i), a
        }
        encrypt(e, t) {
            if ("" === e) return "";
            if ("undefined" == typeof Buffer) return "";
            e = new Buffer.from(e).toString("base64");
            let i, a, s, o = this.stringToLongArray(e, !0),
                n = this.stringToLongArray(t, !1),
                r = o.length - 1,
                l = o[r],
                h = o[0],
                d = Math.floor(6 + 52 / (r + 1)),
                c = 0;
            for (n.length < 4 && (n.length = 4); 0 <= --d;) {
                for (a = (c = c + this.delta & 4294967295) >>> 2 & 3, s = 0; s < r; ++s) i = (l >>> 5 ^ (h = o[s + 1]) << 2) + (h >>> 3 ^ l << 4) ^ (c ^ h) + (n[3 & s ^ a] ^ l), l = o[s] = o[s] + i & 4294967295;
                i = (l >>> 5 ^ (h = o[0]) << 2) + (h >>> 3 ^ l << 4) ^ (c ^ h) + (n[3 & s ^ a] ^ l), l = o[r] = o[r] + i & 4294967295
            }
            return this.longArrayToString(o, !1)
        }
        decrypt(e, t) {
            if ("" === e) return "";
            if ("undefined" == typeof Buffer) return "";
            let i = this.stringToLongArray(e, !1),
                a = this.stringToLongArray(t, !1);
            a.length < 4 && (a.length = 4);
            let s, o, n, r = i.length - 1,
                l = i[r - 1],
                h = i[0],
                d = Math.floor(6 + 52 / (r + 1)) * this.delta & 4294967295;
            for (; 0 !== d;) {
                for (o = d >>> 2 & 3, n = r; n > 0; --n) s = ((l = i[n - 1]) >>> 5 ^ h << 2) + (h >>> 3 ^ l << 4) ^ (d ^ h) + (a[3 & n ^ o] ^ l), h = i[n] = i[n] - s & 4294967295;
                s = ((l = i[r]) >>> 5 ^ h << 2) + (h >>> 3 ^ l << 4) ^ (d ^ h) + (a[3 & n ^ o] ^ l), h = i[0] = i[0] - s & 4294967295, d = d - this.delta & 4294967295
            }
            return new Buffer.from(this.longArrayToString(i, !0), "base64").toString()
        }
    };
    window.xxtea = o;
    const n = new class {
        request(e) {
            var t = G.requestUrl;
            null != e.url && (t = e.url);
            let i = "";
            if (i = 0 == t.endsWith("/") ? t + "/" + e.path : t + e.path, G.isWeChat() || G.isByteDance() || G.isQQ()) GA.request({
                url: i,
                method: e.method ? e.method : "POST",
                header: {
                    appid: G.appid,
                    "content-type": "application/json"
                },
                data: e.params,
                success(t) {
                    if (t && t.data) {
                        if (e.success) {
                            let i = t.data;
                            "object" == typeof i && (i.responseIsSuccess = function() {
                                return 0 == i.code
                            }), e.success(i)
                        }
                    } else e.fail && e.fail(t)
                },
                fail(i) {
                    e.fail && e.fail(i)
                }
            });
            else {
                let i = new XMLHttpRequest;
                i.onload = function() {
                    let t = i.responseText,
                        s = {
                            stateCode: i.status,
                            header: {},
                            data: {}
                        };
                    if (i.status >= 200 && i.status < 300 || 304 == i.status) try {
                        var o = JSON.parse(t);
                        s.data = o, e.success && (o.responseIsSuccess = function() {
                            return 0 == o.code
                        }, e.success(o))
                    } catch (t) {
                        console.warn(a, t), e.fail && e.fail(s)
                    } else e.fail && e.fail(null)
                }, i.onerror = function() {
                    console.log("onerror"), e.fail && e.fail(null)
                }, i.onabort = function() {
                    console.log("onabort"), e.fail && e.fail(null)
                }, i.ontimeout = function() {
                    console.log("ontimeout"), e.fail && e.fail(null)
                };
                let a = n.convertParams(t, e);
                i.open(e.method ? e.method : "POST", a, !0), i.timeout = 1e4, i.setRequestHeader("appid", G.appid), i.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
                try {
                    e.params ? i.send(JSON.stringify(e.params)) : i.send()
                } catch (e) {
                    console.error(a), console.error(e)
                }
            }
        }
        convertParams(e, t) {
            let i = "";
            if (i = 0 == e.endsWith("/") ? e + "/" + t.path : e + t.path, "GET" == t.method && t.params) {
                let e = "";
                for (let i in t.params) {
                    e += "" == e ? "?" : "&";
                    let a = t.params[i];
                    void 0 === a && (a = ""), e += i + "=" + a
                }
                i += e
            }
            return i
        }
        uploadCheatShow(e) {
            this.request({
                url: G.requestUrl,
                path: "cheatClick/triger",
                params: {
                    userId: G.uid,
                    position: e
                },
                success: e => {
                    e.responseIsSuccess() && (GameInfo.cheatInfo = e.data)
                }
            })
        }
        uploadCheatScore(e) {
            this.request({
                url: G.requestUrl,
                path: "cheatClick/action",
                params: {
                    userId: G.uid,
                    action: e,
                    scene: G.scene
                },
                success: e => {
                    e.responseIsSuccess() && (GameInfo.cheatInfo = e.data)
                }
            })
        }
    };
    var r, l, h;
    window.API = n,
        function(e) {
            let t;
            ! function(e) {
                e.WHITE = v4(1, 1, 1, 1), e.BLACK = v4(0, 0, 0, 1), e.RED = v4(1, 0, 0, 1), e.BLUE = v4(0, 0, 1, 1), e.GREEN = v4(0, 1, 0, 1), e.YELLOW = v4(1, 235 / 255, 4 / 255, 1), e.ORANGE = v4(1, 127 / 255, 0, 1), e.MAGENTA = v4(1, 0, 1, 1), e.CYAN = v4(0, 1, 1, 1), e.TRANSPARENT = v4(0, 0, 0, 0), e.TRANSLUCENT = v4(0, 0, 0, .5)
            }(t = e.Color4F || (e.Color4F = {})), e.hexToColor = function(e) {
                e = e.replace(/^#?/, "0x");
                var t = parseInt(e),
                    i = t >> 16 & 255,
                    a = t >> 8 & 255,
                    s = 255 & t;
                return new Laya.Vector3(i / 255, a / 255, s / 255)
            }, e.hexToColor4F = function(e) {
                e = e.replace(/^#?/, "0x");
                var t = parseInt(e);
                if (t > 16777215) {
                    var i = t >> 24 & 255,
                        a = t >> 16 & 255,
                        s = t >> 8 & 255,
                        o = 255 & t;
                    return new Laya.Vector4(i / 255, a / 255, s / 255, o / 255)
                }
                return i = t >> 16 & 255, a = t >> 8 & 255, s = 255 & t, new Laya.Vector4(i / 255, a / 255, s / 255, 1)
            }, e.v2 = function(e = 0, t = 0) {
                return "number" == typeof e ? new Laya.Vector2(e, t) : new Laya.Vector2(e.x, e.y)
            }, e.rect = function(e = 0, t = 0, i = 0, a = 0) {
                return {
                    x: e,
                    y: t,
                    width: i,
                    height: a
                }
            }, e.tmpVector2 = e.v2(0, 0);
            const i = e.v2(0, 0);
            e.v2temp = function(e = 0, t = 0) {
                return "number" == typeof e ? (i.x = e, i.y = t) : (i.x = e.x, i.y = e.y), i
            }, e.v2Zero = function(e) {
                return e.x = e.y = 0, e
            }, e.v3 = function(e = 0, t = 0, i = 0) {
                return "number" == typeof e ? new Laya.Vector3(e, t, i) : new Laya.Vector3(e.x, e.y, e.z)
            }, e.tmpVector3 = e.v3(0, 0, 0);
            const a = e.v3(0, 0, 0);

            function v4(e = 0, t = 0, i = 0, a = 0) {
                return new Laya.Vector4(e, t, i, a)
            }
            e.v3temp = function(e = 0, t = 0, i = 0) {
                return "number" == typeof e ? (a.x = e, a.y = t, a.z = i) : (a.x = e.x, a.y = e.y, a.z = e.z), a
            }, e.v3Zero = function(e) {
                return e.x = e.y = e.z = 0, e
            }, e.v4 = v4;
            const s = e.v4(0, 0, 0, 0);
            e.v4temp = function(e = 0, t = 0, i = 0, a = 0) {
                return "number" == typeof e ? (s.x = e, s.y = t, s.z = i, s.w = a) : (s.x = e.x, s.y = e.y, s.z = e.z, s.w = e.w), s
            }, e.pAdd = function(t, i, a) {
                return (a = a || e.v2()).x = t.x + i.x, a.y = t.y + i.y, a
            }, e.pSub = function(t, i, a) {
                return (a = a || e.v2()).x = t.x - i.x, a.y = t.y - i.y, a
            }, e.pMult = function(t, i, a) {
                return (a = a || e.v2()).x = t.x * i, a.y = t.y * i, a
            }, e.isZero = function(e) {
                return 0 == e.x && 0 == e.y
            }, e.pLength = function(t) {
                return Math.sqrt(e.pLengthSQ(t))
            }, e.pLengthSQ = function(t) {
                return e.pDot(t, t)
            }, e.pDot = function(e, t) {
                return e.x * t.x + e.y * t.y
            }, e.pCenter = function(t, i, a) {
                return (a = a || e.v2()).x = (t.x + i.x) / 2, a.y = (t.y + i.y) / 2, a
            }, e.pDistance = function(t, a) {
                return e.pSub(t, a, i), e.pLength(i)
            }, e.pForAngle = function(t, i) {
                return (i = i || e.v2()).x = Math.cos(t), i.y = Math.sin(t), i
            }, e.pToAngle = function(e) {
                return Math.atan2(e.y, e.x)
            }, e.pNormalize = function(e) {
                let t = e.x * e.x + e.y * e.y;
                return 1 == t ? e : (t = Math.sqrt(t)) < 2e-37 ? void 0 : (t = 1 / t, e.x *= t, e.y *= t, e)
            }, e.pAddv3 = function(e, t, i) {
                return Laya.Vector3.add(e, t, i), i
            }, e.pSubv3 = function(e, t, i) {
                return Laya.Vector3.subtract(e, t, i), i
            }, e.pMultv3 = function(t, i, a) {
                return (a = a || e.v3()).x = t.x * i, a.y = t.y * i, a.z = t.z * i, a
            }, e.pDistancev3 = function(e, t) {
                return Laya.Vector3.distance(e, t)
            }, e.v2ToV3 = function(e, t) {
                return t.x = e.x, t.y = 0, t.z = e.y, t
            }, e.v3ToV2 = function(e, t) {
                return t.x = e.x, t.y = e.z, t
            };
            const o = e.v2(),
                n = e.v2();
            e.getVec2Distance = function(t, i) {
                return e.vector3ToVector2(t, o), e.vector3ToVector2(i, n), e.pDistance(o, n)
            }, e.containPoint = function(e, t) {
                return t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height
            }, e.vector3ToVector2 = function(e, t) {
                t.x = e.x, t.y = e.z
            }, e.convertToRotate = function(e) {
                return 180 / Math.PI * e
            }, e.convertToRadian = function(e) {
                return Math.PI / 180 * e
            }, e.formatRotation = function(e) {
                return (e %= 360) > 180 ? e -= 360 : e < -180 && (e += 360), e
            }, e.rand = function(e, t) {
                let i = Math.floor(e + Math.random() * (t - e + 1));
                return i = Math.min(i, t), i = Math.max(i, e)
            }, e.randFloat = function(e, t) {
                return e + Math.random() * (t - e)
            }, e.formatNumber = function(e, t) {
                for (var i = ""; t > 0;) e < Math.pow(10, t - 1) && (i += "0"), t--;
                return e > 0 ? i + e : i
            }, e.formatSecondToMinute = function(e) {
                var t = Math.floor(e / 60),
                    i = Math.floor(e % 60);
                return this.formatNumber(t, 2) + ":" + this.formatNumber(i, 2)
            }, e.shuffle = function(e) {
                let t = e.length;
                for (; t;) {
                    let i = Math.floor(Math.random() * t--);
                    [e[i], e[t]] = [e[t], e[i]]
                }
            }, e.printVector = function(e, t) {
                t instanceof Laya.Vector2 ? console.log(e, t.x.toFixed(4), t.y.toFixed(4)) : console.log(e, t.x.toFixed(4), t.y.toFixed(4), t.z.toFixed(4))
            }, e.htmlEncode = function(e) {
                let t = "";
                return e && 0 != e.length ? t = (t = (t = e.replace("<", "&lt;")).replace(">", "&gt;")).replace("&", "*") : ""
            }, e.listenerOnError = function() {
                window.onerror = function(e, t, i, a, s) {
                    let o = `${e}\n${t}:${i}:${a}\n${s}`;
                    return console.warn(o), !1
                }
            }, e.isValidTimerDelta = function() {
                return Laya.timer.delta < 1e3
            }, e.changeThreeDecimal = function(e) {
                return isNaN(e) ? (console.warn("function:changeTwoDecimal->parameter error"), 0) : Math.round(1e3 * e) / 1e3
            }, e.isToday = function(e) {
                let t = new Date(e),
                    i = new Date;
                return t.getFullYear() == i.getFullYear() && t.getMonth() == i.getMonth() && t.getDate() == i.getDate()
            }
        }(r || (r = {})), window.ex = r,
        function(e) {
            e.indexOfStringList = function(e, t) {
                for (let i = 0; i < t.length; i++)
                    if (e.indexOf(t[i]) >= 0) return !0;
                return !1
            }, e.checkInTheScreen = function(e) {
                return e.x > 0 && e.x < Laya.stage.width && e.y > 0 && e.y < Laya.stage.height
            };
            const t = new Laya.Point(0, 0);

            function showTipsLabel(e, t, i, a) {
                let s = Laya.Pool.getItemByClass("tipsLbl", Laya.Label);
                s.text = e, s.color = "#FF0000", s.font = t, s.fontSize = 20, s.pos(i.x, i.y), Laya.stage.addChild(s), Laya.Tween.to(s, {
                    y: s.y - 100
                }, 800, null, Laya.Handler.create(null, () => {
                    s.removeSelf(), Laya.Pool.recover("tipsLbl", s), a && a()
                }))
            }
            e.localToGlobal = function(e, i, a) {
                let s = e;
                return t.setTo(i, a), s.localToGlobal(t)
            }, e.rotateToTarget = function(e, t, i) {
                let a = e,
                    s = t;
                return s == a ? a : (a * s < 0 && (a < 0 ? s - a > 180 && (s -= 360) : s < 0 && Math.abs(s - a) > 180 && (s += 360)), s > a ? (a += i) > s && (a = s) : s < a && (a -= i) < s && (a = s), ex.formatRotation(a))
            }, e.changeParticleRenderMode = function(t) {
                if (t && t instanceof Laya.ShuriKenParticle3D) {
                    let e = t,
                        i = e.name,
                        a = e.particleRenderer.material;
                    i.indexOf("_Alpha") >= 0 ? a.renderMode = Laya.ShurikenParticleMaterial.RENDERMODE_ALPHABLENDED : (i.indexOf("_Add"), a.renderMode = Laya.ShurikenParticleMaterial.RENDERMODE_ADDTIVE)
                }
                for (let i = 0; i < t.numChildren; i++) e.changeParticleRenderMode(t.getChildAt(i))
            }, e.playParticle = function(t, i) {
                for (let a = 0; a < t.numChildren; a++) {
                    let s = t.getChildAt(a);
                    if (s.active = !0, i) {
                        let e = s.transform.localRotationEuler;
                        i.cloneTo(e), s.transform.localRotationEuler = e
                    }
                    e.playSubParticle(s)
                }
            }, e.playSubParticle = function(t) {
                t && t instanceof Laya.ShuriKenParticle3D && t.particleSystem.play();
                for (let i = 0; i < t.numChildren; i++) e.playSubParticle(t.getChildAt(i))
            }, e.stopParticle = function(t) {
                t && t instanceof Laya.ShuriKenParticle3D && t.particleSystem.stop();
                for (let i = 0; i < t.numChildren; i++) e.stopParticle(t.getChildAt(i))
            }, e.clearRes = function(e) {
                Object.keys(Laya.Loader.loadedMap).forEach(t => {
                    if (t.indexOf(e) >= 0) {
                        let e = Laya.loader.getRes(t);
                        e && (e.destroy && e.destroy(), Laya.loader.clearRes(t))
                    }
                })
            }, e.loadBitmapFont = function(e, t, i) {
                let a = new Laya.BitmapFont;
                a.loadFont(e, Laya.Handler.create(null, e => {
                    e ? (Laya.Text.registerBitmapFont(t, e), e.setSpaceWidth(5), i && i(t), console.log("load font success:", t)) : console.log("load font fail:", t)
                }, [a]))
            }, e.showRewardGoldAnimation = function(e) {
                var t = this;
                let i = 0,
                    a = 0,
                    s = G.getMenuButtonBoundingClientRect().top * GA.PA.getSystemInfoSync().designPixelRatio,
                    o = function() {
                        if (++i > 20) return void Laya.timer.clear(t, o);
                        let n = Laya.Pool.getItemByClass("imgGold", Laya.Image);
                        n.skin = "resources/lobby/reward/gold.png";
                        let r = Laya.stage.width / 2 + ex.rand(1, 100) - 50,
                            l = Laya.stage.height / 2 + ex.rand(1, 100) - 50;
                        n.pos(r, l), Laya.stage.addChild(n), Laya.Tween.to(n, {
                            x: 180,
                            y: s + 15
                        }, 500, null, Laya.Handler.create(t, () => {
                            n.removeSelf(), Laya.Pool.recover("imgGold", n), e && e({
                                isEnd: ++a >= 20
                            })
                        }), 300)
                    };
                Laya.timer.loop(30, this, o)
            }, e.showRewardGemAnimation = function(e) {
                var t = this;
                let i = 0,
                    a = 0,
                    s = G.getMenuButtonBoundingClientRect().top * GA.PA.getSystemInfoSync().designPixelRatio,
                    o = function() {
                        if (++i > 20) return void Laya.timer.clear(t, o);
                        let n = Laya.Pool.getItemByClass("imgGem", Laya.Image);
                        n.skin = "resources/lobby/reward/diamond.png";
                        let r = Laya.stage.width / 2 + ex.rand(1, 100) - 50,
                            l = Laya.stage.height / 2 + ex.rand(1, 100) - 50;
                        n.pos(r, l), Laya.stage.addChild(n), Laya.Tween.to(n, {
                            x: 410,
                            y: s + 15
                        }, 500, null, Laya.Handler.create(t, () => {
                            n.removeSelf(), Laya.Pool.recover("imgGem", n), e && e({
                                isEnd: ++a >= 20
                            })
                        }), 300)
                    };
                Laya.timer.loop(30, this, o)
            }, e.showTipsNumber = function(e, t, i, a) {
                showTipsLabel((e > 0 ? "+" : "") + e, t, i, a)
            }, e.showTipsLabel = showTipsLabel, e.delayShow = function(e, t) {
                e ? t > 0 && !G.underCheck ? (e.visible = !1, Laya.timer.once(t, this, () => {
                    e.visible = !0
                })) : e.visible = !0 : console.log("node is null.")
            }
        }(l || (l = {})), window.Utils = l,
        function(e) {
            class t {
                constructor() {
                    this.actions = []
                }
                static get instance() {
                    return null == this._instance && (this._instance = new t), this._instance
                }
                addAction(e) {
                    this.actions.push(e)
                }
                removeAction(e, t) {
                    if (e instanceof Laya.Sprite3D)
                        if (t) {
                            for (let e = 0; e < this.actions.length; e++)
                                if (this.actions[e][1] == t) {
                                    this.actions[e][1].cleared || this.actions[e][1].destroy(), this.actions.splice(e, 1);
                                    break
                                }
                        } else
                            for (let t = 0; t >= 0 && t < this.actions.length; t++) this.actions[t][0] == e && (this.actions[t][1].cleared || this.actions[t][1].destroy(), this.actions.splice(t, 1), t--);
                    else
                        for (let e = 0; e < this.actions.length; e++)
                            if (this.actions[e][1] == t) {
                                this.actions[e][1].cleared || this.actions[e][1].destroy(), this.actions.splice(e, 1);
                                break
                            }
                }
            }
            t._instance = null;
            class i extends Laya.Script {
                constructor() {
                    super(), this.parent = null, this.target = null, this.progress = 0, this.cleared = !1
                }
                startWithTarget(e, t) {
                    this.parent = t, this.target = e, this.progress = 1, this.cleared = !1, this.frameLoop(1, this, this.update), this.afterStart()
                }
                afterStart() {}
                update() {
                    if (this.target.destroyed || !this.target.displayedInStage) this.actionEnd();
                    else try {
                        this.actionUpdate()
                    } catch (e) {}
                }
                actionEnd() {
                    this.progress = 2, this.clearTimer(this, this.update), this.parent ? this.parent.destroyed && this.destroy() : this.destroy()
                }
                destroy() {
                    this.destroyChildren(), super.destroy(), this.cleared = !0, t.instance.removeAction(this.target, this)
                }
                destroyChildren() {}
                frameLoop(e, t, i) {
                    Laya.timer.frameLoop(e, t, i)
                }
                clearTimer(e, t) {
                    Laya.timer.clear(e, t)
                }
            }
            class a extends i {
                constructor() {
                    super(), this.duration = 0
                }
            }
            class s extends a {
                constructor(e) {
                    super(), this.spentTime = 0, this.duration = 1e3 * e
                }
                static create(e) {
                    return new s(e)
                }
                afterStart() {
                    this.spentTime = 0
                }
                actionUpdate() {
                    this.target && 1 == this.progress && (this.spentTime += Laya.timer.delta, this.spentTime < this.duration || this.actionEnd())
                }
            }
            e.delayTime = s;
            class o extends a {
                constructor(e, t) {
                    super(), this.deltaScale = new Laya.Vector3, this.startScale = new Laya.Vector3, this.targetScale = new Laya.Vector3, this.spentTime = 0, e.cloneTo(this.deltaScale), this.duration = 1e3 * t
                }
                static create(e, t) {
                    return new o(e, t)
                }
                afterStart() {
                    this.target.transform.scale.cloneTo(this.startScale), Laya.Vector3.add(this.startScale, this.deltaScale, this.targetScale), this.spentTime = 0
                }
                actionUpdate() {
                    if (this.target && 1 == this.progress)
                        if (this.spentTime += Laya.timer.delta, this.spentTime < this.duration) {
                            let e = Laya.timer.delta / this.duration;
                            this.target.transform.localScaleX += this.deltaScale.x * e, this.target.transform.localScaleY += this.deltaScale.y * e, this.target.transform.localScaleZ += this.deltaScale.z * e
                        } else this.target.transform.scale = this.targetScale.clone(), this.actionEnd()
                }
            }
            e.scaleBy = o;
            e.scaleTo = class extends o {
                constructor(e, t) {
                    super(e, t), e.cloneTo(this.targetScale)
                }
                afterStart() {
                    this.target.transform.scale.cloneTo(this.startScale), Laya.Vector3.subtract(this.targetScale, this.startScale, this.deltaScale), this.spentTime = 0
                }
            };
            class n extends a {
                constructor(e, t) {
                    super(), this.deltaRotation = new Laya.Vector3, this.startRotation = new Laya.Vector3, this.targetRotation = new Laya.Vector3, this.spentTime = 0, e.cloneTo(this.deltaRotation), this.duration = 1e3 * t
                }
                static create(e, t) {
                    return new n(e, t)
                }
                afterStart() {
                    this.target.transform.localRotationEuler.cloneTo(this.startRotation), Laya.Vector3.add(this.startRotation, this.deltaRotation, this.targetRotation), this.spentTime = 0
                }
                actionUpdate() {
                    if (this.target && 1 == this.progress)
                        if (this.spentTime += Laya.timer.delta, this.spentTime < this.duration) {
                            let e = Laya.timer.delta / this.duration,
                                t = this.target.transform.localRotationEuler;
                            t.x += this.deltaRotation.x * e, t.y += this.deltaRotation.y * e, t.z += this.deltaRotation.z * e, this.target.transform.localRotationEuler = t
                        } else this.target.transform.localRotationEuler = this.targetRotation.clone(), this.actionEnd()
                }
            }
            e.rotateBy = n;
            class r extends n {
                constructor(e, t) {
                    super(e, t), e.cloneTo(this.targetRotation)
                }
                static create(e, t) {
                    return new r(e, t)
                }
                afterStart() {
                    this.target.transform.localRotationEuler.cloneTo(this.startRotation), Laya.Vector3.subtract(this.targetRotation, this.startRotation, this.deltaRotation), this.spentTime = 0
                }
            }
            e.rotateTo = r;
            class l extends a {
                constructor(e, t) {
                    super(), this.deltaPos = new Laya.Vector3, this.startPosition = new Laya.Vector3, this.targetPosition = new Laya.Vector3, this.spentTime = 0, e.cloneTo(this.deltaPos), this.duration = t, this.duration *= 1e3
                }
                static create(e, t) {
                    return new l(e, t)
                }
                afterStart() {
                    this.target.transform.position.cloneTo(this.startPosition), Laya.Vector3.add(this.startPosition, this.deltaPos, this.targetPosition), this.spentTime = 0
                }
                actionUpdate() {
                    if (!this.target.destroyed && 1 == this.progress)
                        if (this.spentTime += Laya.timer.delta, this.spentTime < this.duration) {
                            let e = Laya.timer.delta / this.duration;
                            this.target.transform.translate(ex.v3temp(this.deltaPos.x * e, this.deltaPos.y * e, this.deltaPos.z * e), !1)
                        } else this.target.transform.position = this.targetPosition.clone(), this.actionEnd()
                }
            }
            e.moveBy = l;
            class h extends l {
                constructor(e, t) {
                    super(e, t), e.cloneTo(this.targetPosition)
                }
                static create(e, t) {
                    return new h(e, t)
                }
                afterStart() {
                    this.target.transform.position.cloneTo(this.startPosition), Laya.Vector3.subtract(this.targetPosition, this.startPosition, this.deltaPos), this.spentTime = 0
                }
            }
            e.moveTo = h;
            class d extends a {
                constructor(e) {
                    super(), this.actions = [];
                    let t = e instanceof Array ? e : arguments;
                    for (let e = 0; e < t.length; e++) this.actions.push(t[e])
                }
                static create(e) {
                    return new d(e)
                }
                afterStart() {
                    this.actions.forEach(e => {
                        e.startWithTarget(this.target, this)
                    })
                }
                actionUpdate() {
                    if (this.target && 1 == this.progress)
                        if (this.actions && this.actions.length > 0) {
                            let e = !0;
                            for (let t = 0; t < this.actions.length; t++)
                                if (2 != this.actions[t].progress) {
                                    e = !1;
                                    break
                                } e && this.actionEnd()
                        } else this.actionEnd()
                }
                destroyChildren() {
                    this.actions.forEach(e => {
                        e.destroy()
                    })
                }
            }
            e.spawn = d;
            class c extends a {
                constructor(e) {
                    super(), this.actions = [], this.currActionIndex = 0;
                    let t = e instanceof Array ? e : arguments;
                    for (let e = 0; e < t.length; e++) this.actions.push(t[e])
                }
                static create(e) {
                    return new c(e)
                }
                afterStart() {
                    this.currActionIndex = 0, this.actions.forEach(e => {
                        e.progress = 0
                    })
                }
                actionUpdate() {
                    if (this.target && 1 == this.progress)
                        if (this.actions && this.currActionIndex <= this.actions.length - 1) {
                            let e = this.actions[this.currActionIndex];
                            0 == e.progress ? e.startWithTarget(this.target, this) : 1 == e.progress || 2 == e.progress && (this.currActionIndex += 1)
                        } else this.actionEnd()
                }
                destroyChildren() {
                    this.actions.forEach(e => {
                        e.destroy()
                    })
                }
            }
            e.sequence = c;
            e.repeat = class extends i {
                constructor(e, t) {
                    super(), this.remainTimes = 0, this.action = null, this.remainTimes = e, this.action = t
                }
                afterStart() {}
                actionUpdate() {
                    this.target && 1 == this.progress && (0 != this.remainTimes && this.action ? (this.remainTimes > 0 && (this.remainTimes -= 1), 1 != this.action.progress && this.action.startWithTarget(this.target, this)) : this.actionEnd())
                }
                destroyChildren() {
                    this.action.destroy()
                }
            };
            class u extends i {
                constructor(e) {
                    super(), this.callback = null, this.callback = e
                }
                static create(e) {
                    return new u(e)
                }
                afterStart() {
                    try {
                        this.callback()
                    } catch (e) {}
                    this.actionEnd()
                }
                actionUpdate() {}
            }
            e.callFunc = u, e.runAction = function(e, i) {
                i.startWithTarget(e), t.instance.addAction([e, i])
            }, e.stopAction = function(e, i) {
                t.instance.removeAction(e, i)
            }, e.stopAllActions = function(e) {
                t.instance.removeAction(e)
            }
        }(h || (h = {})), window.Action3D = h;
    window.MSGEvent = new class {
        constructor() {
            this.UPDATE_USERINFO = "UPDATE_USERINFO", this.UNLOCK_TANK = "UNLOCK_TANK", this.ITEM_CLICK = "ITEM_CLICK", this.SIGNIN = "SIGNIN", this.NEWUSER_GIFT = "NEWUSER_GIFT", this.eventMap = new Map
        }
        on(e, t, i) {
            let a = this.eventMap.get(e);
            a ? a.push({
                action: t,
                callback: i
            }) : (a = [{
                action: t,
                callback: i
            }], this.eventMap.set(e, a)), Laya.stage.on(t, Laya.stage, i)
        }
        offAll(e) {
            let t = this.eventMap.get(e);
            t && (t.forEach(e => {
                Laya.stage.off(e.action, Laya.stage, e.callback)
            }), this.eventMap.delete(e))
        }
        sendEvent(e, t) {
            Laya.stage.event(e, [t])
        }
    };
    const d = window.GameInfo = new class {
        constructor() {
            this.isNewUser = !1, this.cheatInfo = null, this.clickValid = !0, this.clickMap = new Map, this.launchTime = Date.now(), this.lastShowRewardVideoTime = 0, this.lastShowFullVideoTime = 0
        }
        getLeftCheatTimes(e) {
            var t;
            if (!G.underCheck && !ProjectConfig.AdCheck && (null === (t = ProjectConfig.AdCheatConfig) || void 0 === t ? void 0 : t.AdCheatSwitch) && this.cheatInfo && !ProjectConfig.NoAd)
                for (let t = 0; t < this.cheatInfo.postionLimitList.length; t++)
                    if (this.cheatInfo.postionLimitList[t].position == e) return this.cheatInfo.postionLimitList[t].count;
            return 0
        }
        cheatButtonClick(e, t) {
            var i, a;
            if (!this.clickValid) return !0;
            let s = null !== (i = this.clickMap.get(e)) && void 0 !== i ? i : 0;
            if ((G.isPreview || G.isWeChat()) && 0 == s) {
                if (this.clickMap.set(e, 1), d.getLeftCheatTimes(e) > 0) return this.clickValid = !1, Laya.timer.once(null === (a = ProjectConfig.AdCheatConfig) || void 0 === a ? void 0 : a.ClickAfterDelayShowBannerTime, this, () => {
                    var i;
                    API.uploadCheatShow(e), AdManager.showBannerWithTimes(), this.clickValid = !0, t && Laya.timer.once(null === (i = ProjectConfig.AdCheatConfig) || void 0 === i ? void 0 : i.CheatButtonDelayMoveShowTime, this, () => {
                        t && t.run()
                    })
                }), !0
            }
            return !1
        }
        checkShowBannerCheat(e) {
            let t = d.getLeftCheatTimes(e);
            return console.log(e + " leftCheatTimes=" + t), !!((G.isPreview || G.isWeChat()) && t > 0) && (this.clickMap.set(e, 0), !0)
        }
        isShowNativedAd() {
            if (ProjectConfig.AdConfig.NativeAdSwitch && !G.underCheck) {
                if (GA.isPlatform([GA.Platform.OPPO, GA.Platform.Vivo])) return !0;
                if (G.isAndroid() && GA.Info.distributionChannel == GA.DistributionChannel.OPPO) return !0
            }
            return !1
        }
        checkShowFullVideo() {
            let e = Date.now();
            if (this.isNewUser) {
                if (e - this.launchTime <= ProjectConfig.AdConfig.xinyonghu_time) return !1
            } else if (e - this.launchTime <= ProjectConfig.AdConfig.laoyonghu_time) return !1;
            return e - this.lastShowFullVideoTime > ProjectConfig.AdConfig.fullvideoad_time && e - this.lastShowRewardVideoTime > ProjectConfig.AdConfig.rewardvideoad_time && (this.lastShowFullVideoTime = e, !0)
        }
        rewardAdShown() {
            this.lastShowRewardVideoTime = Date.now()
        }
    };
    window.GuideUtils = new class {
        constructor() {
            this.showStep = 0, this.guideContainer = null, this.interactionArea = null, this.hitArea = null
        }
        createGuide() {
            console.log("createGuide");
            let e = new Laya.Sprite;
            e.width = Laya.stage.width, e.height = Laya.stage.height, e.cacheAs = "bitmap", Laya.stage.addChild(e), this.guideContainer = e
        }
        createMask() {
            let e = this.guideContainer,
                t = new Laya.Sprite;
            t.alpha = .7, t.graphics.drawRect(0, 0, e.width, e.height, "#000000"), e.addChild(t);
            let i = new Laya.Sprite;
            i.blendMode = "destination-out", e.addChild(i), this.interactionArea = i;
            let a = new Laya.HitArea;
            a.hit.drawRect(0, 0, Laya.stage.width, Laya.stage.height, "#ff0000"), e.hitArea = a, e.mouseEnabled = !0, this.hitArea = a
        }
        createCircle(e, t, i) {
            this.interactionArea.graphics.clear(), this.interactionArea.graphics.drawCircle(e, t, i, "#ff0000"), this.hitArea.unHit.clear(), this.hitArea.unHit.drawCircle(e, t, i, "#ff0000")
        }
        createBox(e, t, i, a) {
            this.interactionArea.graphics.clear(), this.interactionArea.graphics.drawRect(e, t, i, a, "#ff0000"), this.hitArea.unHit.clear(), this.hitArea.unHit.drawRect(e, t, i, a, "#ff0000")
        }
        createRoundedBox(e, t, i, a, s) {
            this.interactionArea.graphics.clear();
            var o = [
                ["moveTo", s, 0],
                ["lineTo", i - s, 0],
                ["arcTo", i, 0, i, s, s],
                ["lineTo", i, a - s],
                ["arcTo", i, a, i - s, a, s],
                ["lineTo", s, a],
                ["arcTo", 0, a, 0, a - s, s],
                ["lineTo", 0, s],
                ["arcTo", 0, 0, s, 0, s]
            ];
            this.interactionArea.graphics.drawPath(e, t, o, {
                fillStyle: "#ff0000"
            }), this.hitArea.unHit.clear(), this.hitArea.unHit.drawRect(e, t, i, a, "#ff0000")
        }
        playHandAni(e) {
            TimeLine.tween(e).to(500, {
                scaleX: .9,
                scaleY: .9
            }).to(300, {
                scaleX: 1,
                scaleY: 1
            }).start(!0)
        }
        showClickHand(e, t, i, a) {
            this.showRoundedBoxGuide(e - 20, t - 20, i + 40, a + 40, 20);
            let s = new Laya.Sprite;
            s.loadImage("resources/common/guide_hand.png"), s.pos(e + i - 50, t + 50), this.guideContainer.addChild(s), this.playHandAni(s)
        }
        showStartGame(e, t, i, a) {
            this.showStep = Model.GuideStep.StartGame, this.showClickHand(e, t, i, a)
        }
        showBackHome(e, t, i, a) {
            this.showStep = Model.GuideStep.BackHome, this.showClickHand(e, t, i, a)
        }
        showBuyTank(e, t, i, a) {
            this.showStep = Model.GuideStep.Buy, this.showClickHand(e, t, i, a)
        }
        showMergeTank(e, t, i, a) {
            this.showStep = Model.GuideStep.Merge;
            this.showRoundedBoxGuide(e - 20, t - 20, i + 40, a + 40, 20);
            let s = new Laya.Sprite;
            s.loadImage("resources/common/guide_hand.png"), s.pos(e + i - 50, t + 50), this.guideContainer.addChild(s), Laya.Tween.to(s, {
                x: s.x - 200
            }, 1e3).repeat = 0
        }
        showRoundedBoxGuide(e, t, i, a, s) {
            this.guideContainer || (this.createGuide(), this.createMask()), this.createRoundedBox(e, t, i, a, s)
        }
        showGuide(e, t, i) {
            this.guideContainer || (this.createGuide(), this.createMask()), this.createRoundedBox(e, t, 160, 80, 10)
        }
        showMove(e, t) {
            this.showStep = Model.GuideStep.Move, this.guideContainer || this.createGuide();
            let i = new Laya.Image("resources/common/guide_move.png");
            i.anchorX = i.anchorY = .5, i.pos(e, t), this.guideContainer.addChild(i);
            let a = new Laya.Sprite;
            a.loadImage("resources/common/guide_hand.png"), a.pos(e - 100, t + 80), this.guideContainer.addChild(a), TimeLine.tween(a).to(1e3, {
                x: a.x + 200
            }).to(1e3, {
                x: a.x
            }).start(!0)
        }
        showAttack(e, t) {
            this.showStep = Model.GuideStep.AttackShown, this.guideContainer || this.createGuide();
            let i = new Laya.Sprite;
            i.loadImage("resources/common/guide_hand.png"), i.pos(e, t), this.guideContainer.addChild(i), this.playHandAni(i)
        }
        isShow() {
            return this.showStep > Model.GuideStep.None && this.showStep < Model.GuideStep.End
        }
        destroy() {
            this.guideContainer && (this.guideContainer.destroy(), this.guideContainer = null, this.showStep++)
        }
    };
    var c;
    ! function(e) {
        class t {}
        e.Node = t;
        e.Astar = class {
            constructor(e, t) {
                this.MAP_WIDTH = 128, this.MAP_HEIGHT = 128, this.MAP_SIZE_1 = 127, this.nodeVersion = 0, this.mapVersion = 0, this.isPrune = !0, this.MAP_WIDTH = e, this.MAP_HEIGHT = t, this.MAP_SIZE_1 = e - 1
            }
            createMap(e) {
                this.mapVersion++;
                var i = 0;
                let a = 0,
                    s = 0,
                    o = 0;
                var n;
                if (!this.map)
                    for (this.map = new Array(this.MAP_WIDTH * this.MAP_HEIGHT), i = this.map.length, a = 0; a < i; a++) n = new t, s = a % this.MAP_WIDTH, o = Math.floor(a / this.MAP_WIDTH), n.x = s, n.y = o, n.links = new Array(4), this.map[a] = n, e[o][s] && (this.map[a].block = this.mapVersion);
                this.refreshMap()
            }
            isBlock(e, t) {
                let i = this.map[t * this.MAP_WIDTH + e];
                return !i || !!i.block
            }
            refreshMap() {
                let e, t, i = 0,
                    a = 0,
                    s = 0,
                    o = this.map.length;
                for (let n = 0; n < o; n++)(e = this.map[n]).block !== this.mapVersion && (t = e.links, i = e.x, a = e.y, s = 0, Math.floor((n & this.MAP_WIDTH) / this.MAP_WIDTH) ^ 1 & n ? (a > 0 && this.map[(a - 1) * this.MAP_WIDTH + i].block !== this.mapVersion && (t[s] = this.map[(a - 1) * this.MAP_WIDTH + i], s++), a < this.MAP_SIZE_1 && this.map[(a + 1) * this.MAP_WIDTH + i].block !== this.mapVersion && (t[s] = this.map[(a + 1) * this.MAP_WIDTH + i], s++), i < this.MAP_SIZE_1 && this.map[a * this.MAP_WIDTH + (i + 1)].block !== this.mapVersion && (t[s] = this.map[a * this.MAP_WIDTH + (i + 1)], s++), i > 0 && this.map[a * this.MAP_WIDTH + (i - 1)].block !== this.mapVersion && (t[s] = this.map[a * this.MAP_WIDTH + (i - 1)], s++)) : (i < this.MAP_SIZE_1 && this.map[a * this.MAP_WIDTH + (i + 1)].block !== this.mapVersion && (t[s] = this.map[a * this.MAP_WIDTH + (i + 1)], s++), i > 0 && this.map[a * this.MAP_WIDTH + (i - 1)].block !== this.mapVersion && (t[s] = this.map[a * this.MAP_WIDTH + (i - 1)], s++), a > 0 && this.map[(a - 1) * this.MAP_WIDTH + i].block !== this.mapVersion && (t[s] = this.map[(a - 1) * this.MAP_WIDTH + i], s++), a < this.MAP_SIZE_1 && this.map[(a + 1) * this.MAP_WIDTH + i].block !== this.mapVersion && (t[s] = this.map[(a + 1) * this.MAP_WIDTH + i], s++)), e.linksLength = s)
            }
            search(e, t, i, a) {
                var s, o, n, r, l = this.map[t * this.MAP_WIDTH + e],
                    h = this.map[a * this.MAP_WIDTH + i];
                if (l.block === this.mapVersion || h.block === this.mapVersion) return this.path = [], null;
                var d, c, u, m = Math.abs(i - e) + Math.abs(a - t),
                    g = new Array(2);
                for (g[0] = l, l.pre = l.next = null, l.version = ++this.nodeVersion, l.nowCost = 0;;) {
                    if (d = g[0], g[0] = d.next, g[0] && (g[0].pre = null), d === h) return this.isPrune ? this.prunePath(l, d) : this.buildPath(l, d), this.path;
                    for (u = d.links, o = d.linksLength, s = 0; s < o; s++) c = u[s], n = d.nowCost + 1, c.version !== this.nodeVersion ? (c.version = this.nodeVersion, c.parent = d, c.nowCost = n, c.dist = Math.abs(i - c.x) + Math.abs(a - c.y), n += c.dist, c.mayCost = n, n = n - m >> 1, c.pre = null, c.next = g[n], g[n] && (g[n].pre = c), g[n] = c) : c.nowCost > n && (c.pre && (c.pre.next = c.next), c.next && (c.next.pre = c.pre), g[1] === c && (g[1] = c.next), c.parent = d, c.nowCost = n, c.mayCost = n + c.dist, c.pre = null, c.next = g[0], g[0] && (g[0].pre = c), g[0] = c);
                    if (!g[0]) {
                        if (!g[1]) break;
                        r = g[0], g[0] = g[1], g[1] = r, m += 2
                    }
                }
                return this.path = [], null
            }
            prunePath(e, t) {
                if (this.path = [t], t !== e)
                    for (var i, a, s, o, n = t.parent, r = n.x - t.x, l = n.y - t.y;;) {
                        if (n === e) return void(this.path[this.path.length] = n);
                        s = n.parent, i = n.x, a = n.y, s !== e && (o = s.parent, 1 === Math.abs(o.x - i) && 1 === Math.abs(o.y - a) && this.map[a * this.MAP_WIDTH + o.x].block !== this.mapVersion && this.map[o.y * this.MAP_WIDTH + i].block !== this.mapVersion && (s = o)), s.x - i === r && s.y - a === l ? n = s : (r = s.x - i, l = s.y - a, this.path[this.path.length] = n, n = s)
                    }
            }
            buildPath(e, t) {
                for (this.path = [t]; t !== e;) t = t.parent, this.path[this.path.length] = t
            }
        }
    }(c || (c = {})), window.FastAstar = c;
    const u = window.MapManager = new class {
            constructor() {
                this.fastAstar = null, this.width = 0, this.height = 0, this.BlockWidth = .5, this.scene3d = null, this.m_HitResult = new Laya.HitResult, this.tempVector1 = ex.v3(), this.tempVector2 = ex.v3()
            }
            createMap(e, t) {
                this.scene3d = t;
                let i = null;
                if (GA.isPlatform([GA.Platform.iOS, GA.Platform.Android, GA.Platform.OhayoMiniGame])) {
                    let t = Laya.Loader.getRes(e);
                    this.width = t.length, this.height = t.length, i = t
                } else {
                    let t = Laya.Loader.getRes(e);
                    this.width = t.width, this.height = t.height, i = this.createGridFromAStarMap(t)
                }
                this.fastAstar = new FastAstar.Astar(this.width, this.height), console.log("width=", this.width, "height=", this.height), this.generalAStarMap(i), this.fastAstar.createMap(i)
            }
            findPath(e, t, i, a, s, o = 0) {
                let n = this.fastAstar.search(t, i, a, s);
                if (n) {
                    let t = [];
                    for (let e = n.length; e--;) {
                        let i = n[e];
                        t.push(this.convertTo3DPos(i.x, i.y))
                    }
                    return t[0].x = e.x, t[0].y = e.z, this.generalPoint(t), t
                }
                if (0 == o)
                    if (this.fastAstar.isBlock(a, s)) {
                        let n = this.findValidPoint(a, s);
                        if (n) return console.warn("find path end point error.", t, i, "newPoint", n.x, n.y), this.findPath(e, t, i, n.x, n.y, ++o)
                    } else if (this.fastAstar.isBlock(t, i)) {
                    let n = this.findValidPoint(t, i);
                    if (n) return console.warn("find path start point error:", t, i, ", newPoint:", n.x, n.y), this.findPath(e, n.x, n.y, a, s, ++o)
                }
                return null
            }
            findValidPoint(e, t) {
                let i = 0,
                    a = this.fastAstar;
                for (;;) {
                    if (i++, !a.isBlock(e - i, t)) return {
                        x: e - i,
                        y: t
                    };
                    if (!a.isBlock(e + i, t)) return {
                        x: e + i,
                        y: t
                    };
                    if (!a.isBlock(e, t - i)) return {
                        x: e,
                        y: t - i
                    };
                    if (!a.isBlock(e, t + i)) return {
                        x: e,
                        y: t + i
                    };
                    if (i > this.width) break
                }
                return null
            }
            raycastWall(e, t, i) {
                return i = GameModel.CollisionGroupWall, this.scene3d.physicsSimulation.raycastFromTo(e, t, this.m_HitResult, Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER, i), !!this.m_HitResult.succeeded
            }
            generalPoint(e) {
                if (e.length < 2) return;
                let t = 0,
                    i = 2;
                for (; !(i >= e.length);) {
                    let a = e[t],
                        s = e[i];
                    if (ex.v2ToV3(a, this.tempVector1), ex.v2ToV3(s, this.tempVector2), this.raycastWall(this.tempVector1, this.tempVector2)) i = (t = i - 1) + 2;
                    else {
                        if (!(i < e.length)) break;
                        e.splice(i - 1, 1)
                    }
                }
            }
            convertTo3DPos(e, t) {
                return {
                    x: e * this.BlockWidth - GameModel.HalfMapWidth + this.BlockWidth / 2,
                    y: t * this.BlockWidth - GameModel.HalfMapWidth + this.BlockWidth / 2,
                    blockX: e,
                    blockY: t
                }
            }
            isBlock(e, t) {
                return this.fastAstar.isBlock(e, t)
            }
            convertBlockPos(e) {
                let t = 100 * this.BlockWidth,
                    i = Math.round(100 * (e - this.BlockWidth / 2 + GameModel.HalfMapWidth) / t);
                return i = Math.max(i, 0), i = Math.min(i, u.width - 1)
            }
            changeMap(e) {
                let t = this.fastAstar.map;
                if (t && e) {
                    let i, a, s = this.fastAstar.MAP_WIDTH;
                    for (let o = 0; o < e.length; o++) t[i = (a = e[o]).y * s + a.x].block = a.block;
                    this.fastAstar.refreshMap()
                }
            }
            createGridFromAStarMap(e) {
                let t = e.width,
                    i = e.height,
                    a = e.getPixels(0, 0, t, i),
                    s = [],
                    o = 0;
                for (let e = 0; e < t; e++) {
                    let t = s[e] = [];
                    for (let e = 0; e < i; e++) {
                        let i = a[o++],
                            s = a[o++],
                            n = a[o++],
                            r = a[o++];
                        t[e] = 255 == i && 255 == s && 255 == n && 255 == r ? 0 : 1
                    }
                }
                return s
            }
            generalAStarMap(e) {
                for (let t = 0; t < this.width; t++)
                    for (let i = 0; i < this.height; i++)
                        if (1 == e[i][t]) {
                            let a = 2;
                            for (; a-- > 0;) this.changeBlock(t - a, i, e), this.changeBlock(t - a, i - a, e), this.changeBlock(t - a, i + a, e), this.changeBlock(t, i - a, e), this.changeBlock(t, i + a, e), this.changeBlock(t + a, i, e), this.changeBlock(t + a, i - a, e), this.changeBlock(t + a, i + a, e)
                        }
            }
            changeBlock(e, t, i) {
                e >= 0 && e < this.width && t >= 0 && t < this.height && 0 == i[t][e] && (i[t][e] = 2)
            }
        },
        m = window.RecorderManager = new class {
            constructor() {
                this.videoRecorder = null, this.videoPath = null, this.isShowFailTips = !1, this.startTime = 0, this.videoTime = 0, this.clipStartTime = 0, this.pulishSuccess = null
            }
            check() {
                console.log("RecorderManager is ok.")
            }
            init() {
                GA.isPlatform([GA.Platform.ByteDance, GA.Platform.Kwaigame]) && (G.isByteDance() ? (this.videoRecorder = GA.PA.getGameRecorderManager(), this.videoRecorder.onStart(() => {
                    console.log("Recorder onStart"), this.startTime = Date.now()
                }), this.videoRecorder.onStop(e => {
                    console.log("Recorder onStop"), Date.now() - this.startTime < 3e3 && this.isShowFailTips ? G.showToast({
                        title: "Screen recording error: Screen recording duration is less than 3 seconds."
                    }) : this.clipVideo(e.videoPath) || (this.videoTime = Date.now() - this.startTime, console.log("Recorder Time:" + this.videoTime), this.videoPath = e.videoPath)
                }), this.videoRecorder.onError(e => {
                    console.log("Recorder Error: " + e.errMsg)
                })) : G.isKwaigame() && (this.videoRecorder = GA.PA.getGameRecorder(), this.videoRecorder.on("start", e => {
                    console.log("Recorder onStart"), this.startTime = Date.now()
                }), this.videoRecorder.on("stop", e => {
                    this.videoTime = Date.now() - this.startTime, console.log("Recorder Time:" + this.videoTime), !this.isValidVideo() && this.isShowFailTips && G.showToast({
                        title: "Screen recording error: Screen recording duration is less than 3 seconds."
                    })
                }), this.videoRecorder.on("error", e => {
                    console.log("Recorder Error: " + e.message)
                })))
            }
            clipVideo(e) {
                if (this.clipStartTime > 0) {
                    let t = Date.now(),
                        i = Math.floor((t - this.clipStartTime) / 1e3);
                    if (i >= 3) {
                        return this.videoRecorder.clipVideo({
                            path: e,
                            timeRange: [i, 0],
                            clipRange: null,
                            success: e => {
                                console.log("clip video success."), this.videoTime = 1e3 * i, console.log("Recorder Time:" + this.videoTime), this.videoPath = e.videoPath
                            },
                            fail(e) {
                                console.warn(e)
                            }
                        }), !0
                    }
                }
                return !1
            }
            isValidVideo() {
                return this.videoTime >= 3e3
            }
            start() {
                GA.isPlatform([GA.Platform.ByteDance, GA.Platform.Kwaigame]) && (console.log("Recorder start"), this.isShowFailTips = !0, this.videoTime = 0, this.clipStartTime = 0, this.videoRecorder && this.videoRecorder.start({
                    duration: 300
                }))
            }
            stop() {
                try {
                    console.log("Recorder stop"), this.videoRecorder && this.videoRecorder.stop()
                } catch (e) {
                    console.warn(e)
                }
            }
            interrupt() {
                console.log("Recorder interrupt"), this.isShowFailTips = !1, this.stop()
            }
            recordClipTime() {
                0 == this.clipStartTime && (this.clipStartTime = Date.now() - 5e3)
            }
            shareVideo(e) {
                GA.isPlatform([GA.Platform.ByteDance, GA.Platform.Kwaigame]) && (this.pulishSuccess = (() => {
                    e && e()
                }), m.isValidVideo() ? G.isByteDance() ? this.sharePublishVideo() : G.isKwaigame() && this.publishVideo() : (G.showModal({
                    title: "Hint",
                    content: "Screen recording time is too short and cannot be shared"
                })))
            }
            showPublishCancel() {
                
            }
            sharePublishVideo() {
                G.showLoading("分享准备中");
                let e = ProjectConfig.AppChannel + "=10002",
                    t = "openid=" + G.openid + "&tm=" + Date.now() + "&" + e;
                GA.PA.shareAppMessage({
                    channel: "video",
                    title: ProjectConfig.AppName,
                    desc: "",
                    templateId: "",
                    query: t,
                    extra: {
                        withVideoId: !0,
                        videoPath: m.videoPath,
                        videoTopics: [ProjectConfig.AppName],
                        createChallenge: !1
                    },
                    success: e => {
                        G.hideLoading(), this.pulishSuccess && this.pulishSuccess()
                    },
                    fail: e => {
                        G.hideLoading(), this.showPublishCancel()
                    }
                })
            }
            publishVideo() {
                G.showLoading("分享准备中"), this.videoRecorder.publishVideo({
                    mouldId: "2300001263",
                    callback: e => {
                        G.hideLoading(), e ? (console.log("Recorder Error: " + JSON.stringify(e)), this.showPublishCancel()) : (console.log("分享录屏成功"), this.pulishSuccess && this.pulishSuccess())
                    }
                })
            }
        };
    var g;
    ! function(e) {
        let t, i, a, s, o, n, r, l, h, d, c, u, m, g, p, f;
        ! function(e) {
            e[e.Shell = 1] = "Shell"
        }(t = e.MeshType || (e.MeshType = {})),
        function(e) {
            e.Scene = "Scene", e.TankShadow = "TankShadow", e.TankBase = "TankBase", e.TankTurret = "TankTurret", e.Ef_PaoDan = "Ef_PaoDan", e.Aerocraft = "Aerocraft", e.Aerocraft_PaoDan = "Aerocraft_PaoDan", e.Ef_QiangKou = "Ef_QiangKou", e.Ef_QiangKou2 = "Ef_QiangKou2", e.Ef_Hit = "Ef_Hit", e.Ef_Burst = "Ef_Burst", e.Ef_Skill_tanke = "Ef_Skill_tanke", e.Ef_Skill_wurenji = "Ef_Skill_wurenji", e.Ef_Frozen = "Ef_Frozen", e.Ef_Electromagnetic = "Ef_Electromagnetic"
        }(i = e.Sprite3DType || (e.Sprite3DType = {})), e.WHITE_GOLD = "WHITE_GOLD", e.GRAY_GOLD = "GRAY_GOLD", e.SIGNIN_FONT = "SIGNIN_FONT", e.MATCH_LOAD = "MATCH_LOAD", e.TIMER_WHITE = "TIMER_WHITE", e.TIMER_RED = "TIMER_RED", e.TIMER_REVIVE = "TIMER_REVIVE", e.OVER_FONT = "OVER_FONT", e.BLOOD_DOUBLE = "BLOOD_DOUBLE", e.BLOOD_WHITE = "BLOOD_WHITE", e.SKILL_FONT = "SKILL_FONT", e.SceneCount = 4, e.CameraDefaultPos = ex.v3(-0, 13, 9), e.CameraDefaultRotation = ex.v3(-60, -0, 0), e.CameraPreviewPos = ex.v3(-0, 65, 36), e.CameraPreviewRotation = ex.v3(-65, -0, 0), e.CameraLobbyPos = ex.v3(-0, 2, 4.3), e.CameraLobbyRotation = ex.v3(-17, -0, 0), e.Scene3DZIndex = 1, e.MapWidth = 70, e.HalfMapWidth = e.MapWidth / 2, e.TankWidth = 1.7, e.HalfTankWidth = e.TankWidth / 2, e.BulletWidth = .3, e.HalfBulletWidth = e.BulletWidth / 2, e.TankRefreshDistance = 10, e.CollisionGroupWall = Laya.Physics3DUtils.COLLISIONFILTERGROUP_DEFAULTFILTER, e.CollisionGroupTank = Laya.Physics3DUtils.COLLISIONFILTERGROUP_CUSTOMFILTER2, e.SEAT_MAP_ROW = 3, e.SEAT_MAP_COL = 4, e.SEAT_COUNT = e.SEAT_MAP_ROW * e.SEAT_MAP_COL, e.DUAN_STAR = 3, e.UAV_COUNT = 4, e.UAV_SPEED = 18, e.UAV_ROCKET_ATTACK_RANGE = 10, e.UAVList = [2001, 2002, 2003, 2004, 2005],
            function(e) {
                e[e.Normal = 1] = "Normal", e[e.Double = 2] = "Double", e[e.Consecutive = 3] = "Consecutive", e[e.Flame = 4] = "Flame", e[e.Rebound = 5] = "Rebound", e[e.Multiple = 6] = "Multiple", e[e.Electromagnetic = 7] = "Electromagnetic", e[e.Rocket = 8] = "Rocket", e[e.Laser = 9] = "Laser", e[e.Frozen = 10] = "Frozen", e[e.Track = 11] = "Track", e[e.Divide = 12] = "Divide"
            }(a = e.TankType || (e.TankType = {})),
            function(e) {
                e[e.Normal = 1] = "Normal", e[e.Flame = 4] = "Flame", e[e.Rebound = 5] = "Rebound", e[e.Multiple = 6] = "Multiple", e[e.Electromagnetic = 7] = "Electromagnetic", e[e.Rocket = 8] = "Rocket", e[e.Laser = 9] = "Laser", e[e.Frozen = 10] = "Frozen", e[e.Track = 11] = "Track", e[e.Divide = 12] = "Divide"
            }(s = e.BulletType || (e.BulletType = {})),
            function(e) {
                e[e.Ready = 1] = "Ready", e[e.Move = 2] = "Move", e[e.Attack = 3] = "Attack", e[e.Death = 4] = "Death"
            }(o = e.TankState || (e.TankState = {})),
            function(e) {
                e[e.Ready = 1] = "Ready", e[e.Move = 2] = "Move", e[e.Follow = 3] = "Follow", e[e.Shown = 4] = "Shown", e[e.Stop = 5] = "Stop", e[e.Clear = 6] = "Clear"
            }(n = e.BulletState || (e.BulletState = {})),
            function(e) {
                e[e.Ready = 1] = "Ready", e[e.Move = 2] = "Move", e[e.Attack = 3] = "Attack", e[e.Death = 4] = "Death"
            }(r = e.UAVState || (e.UAVState = {})),
            function(e) {
                e[e.ZhiYaun = 2001] = "ZhiYaun", e[e.LiangZi = 2002] = "LiangZi", e[e.ShouHu = 2003] = "ShouHu", e[e.FuZhu = 2004] = "FuZhu", e[e.HongZha = 2005] = "HongZha"
            }(l = e.UAVType || (e.UAVType = {})),
            function(e) {
                e[e.ZhuangJiaXiuFu = 2101] = "ZhuangJiaXiuFu", e[e.LiangZiLiChang = 2102] = "LiangZiLiChang", e[e.XiangWeiZhuanYi = 2103] = "XiangWeiZhuanYi", e[e.XieTongZuoZhan = 2104] = "XieTongZuoZhan", e[e.QuYuHongZha = 2105] = "QuYuHongZha"
            }(h = e.SkillType || (e.SkillType = {})),
            function(e) {
                e[e.MoveSpeed = 0] = "MoveSpeed", e[e.Attack = 1] = "Attack", e[e.AttackSpeed = 2] = "AttackSpeed", e[e.SlowdownAttackSpeed = 3] = "SlowdownAttackSpeed", e[e.RecoveryBlood = 4] = "RecoveryBlood", e[e.Shield = 5] = "Shield", e[e.Invincible = 6] = "Invincible", e[e.Frozen = 7] = "Frozen"
            }(d = e.SkillBuffType || (e.SkillBuffType = {})),
            function(e) {
                e[e.Gold = 1] = "Gold", e[e.Gem = 2] = "Gem"
            }(c = e.RewardType || (e.RewardType = {})),
            function(e) {
                e[e.Gold = 1] = "Gold", e[e.Gem = 2] = "Gem"
            }(u = e.CurrencyType || (e.CurrencyType = {})),
            function(e) {
                e[e.Normal = 1] = "Normal", e[e.Double = 2] = "Double"
            }(m = e.AirdropType || (e.AirdropType = {})),
            function(e) {
                e[e.Video = 1] = "Video", e[e.Gem = 2] = "Gem", e[e.Sign = 3] = "Sign"
            }(g = e.UAVUnlockType || (e.UAVUnlockType = {})),
            function(e) {
                e.None = "None", e.Ready = "Ready", e.Running = "Running", e.Pause = "Pause", e.End = "End"
            }(p = e.GameState || (e.GameState = {})),
            function(e) {
                e[e.Bronze = 1] = "Bronze", e[e.Silver = 2] = "Silver", e[e.Gold = 3] = "Gold", e[e.Platinum = 4] = "Platinum", e[e.Diamond = 5] = "Diamond", e[e.Master = 6] = "Master", e[e.King = 7] = "King", e[e.King2 = 8] = "King2"
            }(f = e.DuanType || (e.DuanType = {})), e.TankDescribeList = 
            ["The most basic type, the most common method of attack",
"Improved tank that can fire two projectiles simultaneously",
"Tank type with extremely high attack speed, capable of firing three projectiles in a row",
"Tank type that can spray flames, dealing high damage at close range",
"Tank type that can launch projectiles, catching unsuspecting targets off guard",
"Tank type that can fire multiple projectiles simultaneously, with a very wide attack range",
"Tank type that launches electromagnetic cannons to disrupt enemy actions, with strong explosive force",
"Tank type that emits RPGs, with a long attack range to deal damage from a distance",
"Tank type that emits lasers, capable of penetrating all objects in its path",
"Tank type that launches a frozen cannon, freezing the enemy and preventing their actions.",
"Tank type that launches a tracking bomb, leaving the targeted enemy nowhere to hide",
"Tank type that fires splitting bombs, able to split into multiple projectiles to attack more targets",
"Tank type with extremely high attack speed, able to release three projectiles in a row",
"Tank type that can spray flames, dealing high damage at close range",
"Tank type that can launch projectiles, catching unsuspecting targets off guard",
"Tank type that can fire multiple projectiles simultaneously, with a very wide attack range",
"Tank type that launches electromagnetic cannons to disrupt enemy actions, with strong explosive force",
"Tank type that emits RPGs, with a long attack range to deal damage from a distance",
"Tank type that emits lasers, capable of penetrating all objects in its path",
"Tank type that launches a frozen cannon, freezing the enemy and preventing their actions.",
"Tank type that launches a tracking bomb, leaving the targeted enemy nowhere to hide",
"Tank type that fires splitting bombs, able to split into multiple projectiles to attack more targets",
"Tank type with extremely high attack speed, able to release three projectiles in a row",
"Tank type that can spray flames, dealing high damage at close range",
"Tank type that can launch projectiles, catching unsuspecting targets off guard",
"Tank type that can fire multiple projectiles simultaneously, with a very wide attack range",
"Tank type that launches electromagnetic cannons to disrupt enemy actions, with strong explosive force",
"Tank type that emits RPGs, with a long attack range to deal damage from a distance",
"Tank type that emits lasers, capable of penetrating all objects in its path",
"Tank type that launches a frozen cannon, freezing the enemy and preventing their actions.",
"Tank type that launches a tracking bomb, leaving the targeted enemy nowhere to hide",
"Tank type that launches splitting bombs, which can split into multiple projectiles to attack more targets"], e.UAVSkillList = [{
                name: "Armor repair",
                describe: "The drone restores the tank a certain amount of HP per second"
            }, {
                name: "Quantum force field",
                describe: "Drones apply a damage-neutral shield to the tank."
            }, {
                name: "Phase shift",
                describe: "Triggered when the tank receives fatal damage, invulnerability for a certain period of time"
            }, {
                name: "Cooperation",
                describe: "Gives additional HP and attack to the tank during battle"
            }, {
                name: "Bombing of the area",
                describe: "Deals damage to the target over a large area"
            }]
    }(g || (g = {})), window.GameModel = g;
    const p = window.GameConfig = new class {
        constructor() {
            this.DEBUG = !1, this.GameConf = null, this.TankList = null, this.Ailogic = null, this.UAVList = null, this.UAVSkillList = null, this.DuanList = null, this.PlayerTotal = 0, this.UAVTotal = 0, this.TankMinID = 0, this.TankMaxID = 0, this.UAVMinType = 0, this.DuanMaxID = 0, this.DuanStarMax = 0, this.trialTank = 0, this.currFightUAV = 0, this.winTimes = 0, this.startGameTime = 0, this.continueCancelRestoreUAVTimes = 0, this.showInterstitialAdTime = 0, this.signed = !1, this.baseRewardGold = 0
        }
        get usingTank() {
            return this.trialTank > 0 ? this.trialTank : GameData.currTank
        }
        initUserData() {
            var e;
            GameData.initTestOpenIdData(), GameData.signday < 6 && (this.signed = ex.isToday(GameData.lastsigntime)), GameData.receiveData && !ex.isToday(GameData.receiveData.lastgettime) && GameData.resetReceiveData();
            let t = null !== (e = ProjectConfig.AdConfig.CustomAdUpdateTimes) && void 0 !== e ? e : 3;
            if (AdManager.setCustomAdValidTimes(new Map([
                    [Model.AdTag.VerticalList, t],
                    [Model.AdTag.LeftList, t],
                    [Model.AdTag.RightList, t],
                    [Model.AdTag.SingleCustom, 1]
                ])), this.PlayerTotal = 9, this.UAVTotal = 5, GA.isPlatform([GA.Platform.OhayoMiniGame]) && (this.PlayerTotal = 6, this.UAVTotal = 2), G.isIPhone()) G.isLowEndDevice() && (this.PlayerTotal = 6, this.UAVTotal = 3);
            else {
                let e = GA.PA.getSystemInfoSync();
                e && e.benchmarkLevel && (-1 == e.benchmarkLevel || e.benchmarkLevel <= 8 || e.benchmarkLevel <= 15 || e.benchmarkLevel)
            }
        }
        setAdConfig(e) {
            let t = this.csvToJSON(e);
            if (t && t.length > 0) {
                let e = t[0];
                ProjectConfig.AdConfig = e
            }
        }
        setGameConfig(e) {
            let t = this.csvToJSON(e);
            if (t && t.length > 0) {
                let e = t[0];
                e.rebox && (e.rebox = this.parseReBox(e.rebox)), this.GameConf = e
            }
        }
        setTankGrow(e) {
            let t = this.csvToJSON(e);
            t.forEach((e, t) => {
                e.level = t + 1, e.describe = GameModel.TankDescribeList[t], e.debuff && (e.debuff = this.parseDebuff(e.debuff))
            }), this.TankList = t, this.TankMinID = t[0].id, this.TankMaxID = t[t.length - 1].id
        }
        setAilogic(e) {
            let t = this.csvToJSON(e);
            this.Ailogic = t
        }
        setTankCoin(e) {
            this.csvToJSON(e).forEach((e, t) => {
                let i = this.TankList[t];
                i && e && e.id && (i.buy = this.parseJsonList(e.buy), i.buyadd = e.buyadd, i.profit = e.profit, i.sell = e.sell, i.goldcount = e.goldcount)
            })
        }
        setUAV(e) {
            let t = this.csvToJSON(e);
            t.forEach(e => {
                e.typeNum = e.type % 2e3, e.upprice && (e.upprice = this.parseTypeAndCount(e.upprice)), e.recovery && (e.recovery = this.parseUAVRecovery(e.recovery)), e.unlock && (e.unlock = this.parseTypeAndCount(e.unlock))
            }), this.UAVList = t, this.UAVMinType = t[0].type
        }
        setUAVSkill(e) {
            let t = this.csvToJSON(e);
            this.UAVSkillList = t
        }
        setDuan(e) {
            let t = this.csvToJSON(e);
            t.forEach(e => {
                e.tank && (e.tank = this.parseJsonList(e.tank)), e.uav && (e.uav = this.parseJsonList(e.uav)), e.aiaction && (e.aiaction = this.parseJsonList(e.aiaction))
            }), this.DuanList = t, this.DuanMaxID = t[t.length - 1].id, this.DuanStarMax = t.length
        }
        getAilogicInfo(e) {
            for (let t = 0; t < this.Ailogic.length; t++)
                if (this.Ailogic[t].id == e) return this.Ailogic[t];
            return this.Ailogic[0]
        }
        getTankInfo(e) {
            for (let t = 0; t < this.TankList.length; t++)
                if (this.TankList[t].id == e) return this.TankList[t];
            return null
        }
        getTankPrice(e) {
            var t;
            let i = this.getTankInfo(e),
                a = i.buy,
                s = null !== (t = GameData.getBuyTimes(e)) && void 0 !== t ? t : 0;
            for (; --s >= 0;) a *= i.buyadd / 100;
            return a
        }
        getUAVInfo(e) {
            for (let t = 0; t < this.UAVList.length; t++)
                if (this.UAVList[t].id == e) return this.UAVList[t];
            return null
        }
        getUAVInfoWithLevel(e, t) {
            if (e <= 0) return null;
            t <= 0 && (t = 1);
            for (let i = 0; i < this.UAVList.length; i++)
                if (this.UAVList[i].type == e && this.UAVList[i].level == t) return this.UAVList[i];
            return null
        }
        getUAVRestoreLeftTime(e) {
            let t = GameData.getUAV(e),
                i = this.getUAVInfoWithLevel(e, t.level);
            if (t.fighttimes >= i.recovery.validtimes) {
                let a = Date.now() - t.lastfighttime,
                    s = i.recovery.cdtime - a;
                if (s > 0) return s;
                GameData.restoreUAV(e)
            }
            return 0
        }
        getSkillInfo(e) {
            if (e <= 0) return null;
            for (let t = 0; t < this.UAVSkillList.length; t++)
                if (this.UAVSkillList[t].id == e) return this.UAVSkillList[t];
            return null
        }
        getDuanInfo(e) {
            for (let t = 0; t < this.DuanList.length; t++)
                if (this.DuanList[t].id == e) return this.DuanList[t];
            return null
        }
        getDuanInfoWithType(e) {
            for (let t = 0; t < this.DuanList.length; t++)
                if (this.DuanList[t].ranktype == e) return this.DuanList[t];
            return null
        }
        getNextRewardDuan() {
            let e = GameData.duanMax > 0 ? this.getDuanInfo(GameData.duanMax) : this.getCurrentDuanInfo();
            for (let t = 0; t < this.DuanList.length; t++)
                if (this.DuanList[t].ranktype > e.ranktype) return this.DuanList[t];
            return null
        }
        getCurrentDuanInfo() {
            return this.getDuanInfoWithStar(GameData.duanStar)
        }
        getDuanStar(e) {
            return (e = null != e ? e : GameData.duanStar) <= 0 ? 0 : e > this.DuanStarMax ? GameModel.DUAN_STAR : (e - 1) % 3 + 1
        }
        getDuanInfoWithStar(e) {
            let t = e - 1;
            return t < 0 ? this.DuanList[0] : t >= this.DuanList.length ? this.DuanList[this.DuanList.length - 1] : this.DuanList[t]
        }
        showParseFail(e, t) {
            p.DEBUG && (G.showModal({
                title: "提示",
                showCancel: !1,
                content: (null != t ? t : "") + "配置字段格式错误:" + e
            }), console.error((null != t ? t : "") + "配置字段格式错误:" + e))
        }
        csvToJSON(e) {
            let t = Papa.parse(e, {
                dynamicTyping: !0,
                header: !0
            }).data;
            return G.isOhayoMiniGame() && t.pop(), t
        }
        parseWeight(e) {
            try {
                let t = [],
                    i = JSON.parse(e);
                for (let e = 0; e < i.length; e++) {
                    let a = i[e].split("-");
                    a && a.length >= 2 && t.push({
                        type: parseInt(a[0]),
                        weight: parseInt(a[1])
                    })
                }
                return t
            } catch (t) {
                this.showParseFail(e), console.warn(t)
            }
            return null
        }
        parseCountWeight(e) {
            try {
                let t = [],
                    i = JSON.parse(e);
                for (let e = 0; e < i.length; e++) {
                    let a = i[e].split("-");
                    a && a.length >= 2 && t.push({
                        count: parseInt(a[0]),
                        weight: parseInt(a[1])
                    })
                }
                return t
            } catch (t) {
                this.showParseFail(e), console.warn(t)
            }
            return null
        }
        parseTimeSection(e) {
            let t = JSON.parse(e);
            return t.length >= 2 ? {
                cdmin: t[0],
                cdmax: t[1]
            } : null
        }
        parseTypeAndCount(e) {
            let t = JSON.parse(e);
            return t.length >= 2 ? {
                type: t[0],
                count: t[1]
            } : (this.showParseFail(e), null)
        }
        parseReBox(e) {
            let t = JSON.parse(e);
            return t.length >= 2 ? {
                tankId: t[0],
                refreshtime: t[1]
            } : null
        }
        parseDebuff(e) {
            let t = JSON.parse(e);
            return t.length >= 2 ? {
                percent: t[0],
                continued: t[1]
            } : null
        }
        parseUAVRecovery(e) {
            let t = JSON.parse(e);
            return t.length >= 2 ? {
                validtimes: t[0],
                cdtime: t[1]
            } : null
        }
        parseJsonList(e) {
            return JSON.parse(e)
        }
    };
    var f;
    ! function(e) {
        let t, i, a, s, o, n, r;
        e.check = function() {
                console.log("Model check.")
            },
            function(e) {
                e.GetOpenId = "GotOpenId", e.LaunchScene = "LaunchScene", e.HomeStartGame = "HomeStartGame", e.PlayGame = "PlayGame", e.GameOver = "GameEnd", e.VideoAdStart = "TryPlayVideoAd", e.VideoAdSuccess = "VideoAdSuccess", e.VideoAdFailure = "VideoAdFailed", e.VideoAdMidClose = "VideoAdClosed", e.VideoAdEndClose = "VideoAdEnded", e.TryShareVideo = "TryShareVideo", e.ShareVideoSuccess = "ShareVideoSuccess", e.ShareVideoFailed = "ShareVideoFailed"
            }(t = e.LoginLogType || (e.LoginLogType = {})),
            function(e) {
                e.GameStart = "GameStart", e.GameSuccess = "GameSuccess", e.GameFailed = "GameFailed"
            }(i = e.EventType || (e.EventType = {})),
            function(e) {
                e.Lobby = "大厅", e.TankShop = "坦克工厂"
            }(a = e.PageName || (e.PageName = {})),
            function(e) {
                e.CheatBox = "CheatBox", e.GameOver = "GameOver", e.RewardTips = "RewardTips", e.GiftNode = "GiftNode", e.FreeGold = "FreeGold", e.FreeGem = "FreeGem", e.RoleUpgrade = "RoleUpgrade", e.GameUI = "GameUI"
            }(s = e.CheatPos || (e.CheatPos = {})),
            function(e) {
                e.SingleCustom = "SingleCustom", e.HorizontalList = "HorizontalList", e.VerticalList = "VerticalList", e.LeftList = "LeftList", e.RightList = "RightList"
            }(o = e.AdTag || (e.AdTag = {})),
            function(e) {
                e[e.None = 0] = "None", e[e.StartGame = 1] = "StartGame", e[e.Move = 2] = "Move", e[e.Attack = 3] = "Attack", e[e.AttackShown = 4] = "AttackShown", e[e.BackHome = 5] = "BackHome", e[e.Buy = 6] = "Buy", e[e.Merge = 7] = "Merge", e[e.End = 8] = "End"
            }(n = e.GuideStep || (e.GuideStep = {})),
            function(e) {
                e.BgmLobby = "subremote/music/bgm_lobby.mp3", 
                e.BgmGame = "subremote/music/bgm.mp3", 
                e.Click = "resources/music/click.mp3", 
                e.Buy = "resources/music/buy.mp3", 
                e.GoldEnough = "resources/music/gold_enough.mp3", 
                e.Merge = "resources/music/merge.mp3", 
                e.Flip = "resources/music/flip.mp3", 
                e.Unlock = "resources/music/unlock.mp3", 
                e.StartGame = "resources/music/startgame.mp3", 
                e.GameOver = "resources/music/gameover.mp3", 
                e.DuanGrade = "resources/music/duan_grade.mp3", 
                e.Bomb = "resources/music/bomb.mp3"
            }(r = e.AudioUrl || (e.AudioUrl = {})), e.ExcelConfigUrls = [{
                key: "Config",
                version: "1"
            }, {
                key: "GameConfig",
                version: "1"
            }, {
                key: "TankGrow",
                version: "1"
            }, {
                key: "UAVGrow",
                version: "1"
            }, {
                key: "UAVSkill",
                version: "1"
            }, {
                key: "Ailogic",
                version: "1"
            }, {
                key: "TankCoin",
                version: "1"
            }, {
                key: "Duan",
                version: "1"
            }], e.FontAssets = [{
                url: "resources/font/white_gold/font_num.fnt",
                fontName: GameModel.WHITE_GOLD
            }, {
                url: "resources/font/gray_gold/font_num.fnt",
                fontName: GameModel.GRAY_GOLD
            }, {
                url: "resources/font/signin_font/font_num.fnt",
                fontName: GameModel.SIGNIN_FONT
            }, {
                url: "resources/font/match_load/font_num.fnt",
                fontName: GameModel.MATCH_LOAD
            }, {
                url: "resources/font/red_timer/font_num.fnt",
                fontName: GameModel.TIMER_RED
            }, {
                url: "resources/font/white_timer/font_num.fnt",
                fontName: GameModel.TIMER_WHITE
            }, {
                url: "resources/font/revive_timer/font_num.fnt",
                fontName: GameModel.TIMER_REVIVE
            }, {
                url: "resources/font/over_font/font_num.fnt",
                fontName: GameModel.OVER_FONT
            }, {
                url: "resources/font/blood_double/font_num.fnt",
                fontName: GameModel.BLOOD_DOUBLE
            }, {
                url: "resources/font/blood_white/font_num.fnt",
                fontName: GameModel.BLOOD_WHITE
            }, {
                url: "resources/font/skill_font/font_num.fnt",
                fontName: GameModel.SKILL_FONT
            }], e.GameResUrl = "krq://glyx.17tcw.com/GameRes/wotanketeniu/"
    }(f || (f = {})), window.Model = f;
    class y extends Laya.Script {
        constructor() {
            super(...arguments), this.root = null, this.content = null, this.btnClose = null, this.btnShowAd = null, this.adButton = null
        }
        onAwake() {
            var e;
            this.root = this.owner, this.root.width = Laya.stage.width, this.root.height = Laya.stage.height;
            let t = this.root.getChildByName("bg");
            t && (t.width = this.root.width, t.height = this.root.height);
            let i = this.root.getChildByName("content");
            i && (/*i.pos(this.root.width / 2, this.root.height / 2), */
            i.scale(0, 0), Laya.Tween.to(i, {
                scaleX: 1,
                scaleY: 1
            }, 300, Laya.Ease.backOut), this.content = i);
            let a = null !== (e = i.getChildByName("btn_close")) && void 0 !== e ? e : this.root.getChildByName("btn_close");
            a && (a.clickHandler = new Laya.Handler(this, this.onCloseClick), this.btnClose = a, G.isWeChat() && (a.y = this.root.height - (105 * GA.PA.getSystemInfoSync().designPixelRatio + 15)))
        }
        setCheatButtonPosition(e) {
            if (this.btnClose) {
                let t = e ? 150 : 290,
                    i = Math.max(this.btnClose.height, 32),
                    a = this.root.height - t - i;
                this.btnClose.y = a
            }
        }
        enterPage(e, t = !0) {
            var i, a;
            (e = null != e ? e : {}).page = null !== (i = e.page) && void 0 !== i ? i : this.pageName, e.existBanner = null === (a = e.existBanner) || void 0 === a || a, G.enterPageEvent(e), e.existBanner && t && AdManager.showBannerWithTimes()
        }
        close() {
            AdManager.hideBannerWithTimes(), AdManager.checkReloadNativeAd(), G.closePage({
                page: this.pageName
            }), MSGEvent.offAll(this.pageName), this.root.destroy()
        }
        onCloseClick() {
            this.close(), G.clickEvent(this.pageName, "关闭按钮", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        initOPPO() {
            if (this.adButton = this.content.getChildByName("adButton"), !this.adButton) return;
            if (this.adButton.clickHandler = new Laya.Handler(this, this.onShowAdClick), this.btnShowAd = this.content.getChildByName("btn_show"), this.btnShowAd.clickHandler = new Laya.Handler(this, this.onShowAdClick), this.adButton.getChildByName("btn_ad_close").clickHandler = new Laya.Handler(this, this.onCloseAdClick), AdManager.isNativeReady() && !G.underCheck) {
                this.adButton.visible = this.btnShowAd.visible = !0;
                try {
                    let e = AdManager.getNativeAd();
                    AdManager.reportAdShow(e.adId), e.imgUrlList.length > 0 ? this.adButton.skin = e.imgUrlList[0] : e.iconUrlList.length > 0 && (this.adButton.skin = e.iconUrlList[0])
                } catch (e) {}
            } else this.adButton.visible = this.btnShowAd.visible = !1, G.underCheck || AdManager.reloadNativeAd()
        }
        hasNativeAd() {
            return !!this.adButton
        }
        onShowAdClick() {
            if (this.adButton.visible) {
                G.clickEvent(this.pageName, "去看看", "other");
                let e = AdManager.getNativeAd();
                e && AdManager.reportAdClick(e.adId)
            }
        }
        onCloseAdClick() {
            this.adButton.visible = this.btnShowAd.visible = !1
        }
    }
    class k extends y {
        constructor() {
            super(...arguments), this.isGem = !1, this.rewardNum = 0
        }
        static show(e) {
            let t = "prefab";
            GameInfo.isShowNativedAd() && (t = "oppo");
            let i = t + "/FreeGold.prefab";
            Laya.loader.load(i, Laya.Handler.create(this, t => {
                if (t) {
                    let i = new Laya.Prefab;
                    i.json = t;
                    let a = i.create();
                    a.zOrder = 1, a.getComponent(k).setData(e), Laya.stage.addChild(a)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e) {
            var t;
            this.isGem = !!e && (null !== (t = e.isGem) && void 0 !== t && t)
        }
        onAwake() {
            super.onAwake(), Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0;
            let e = !0;
            this.tipsLabel.centerX = 0;            
            if (this.isGem) {
                this.pageName = "获取钻石", this.title.skin = "resources/prefab/title_gem.png", this.rewardIcon.skin = "resources/prefab/icon_gem.png";
                let e = GameData.receiveData ? GameData.receiveData.gemtimes : 0;
                this.tipsLabel.text = "Daily delivery " + e + "/" + GameConfig.GameConf.diamondsnum + " times", this.rewardNum = 100, this.btnGet.disabled = e >= GameConfig.GameConf.diamondsnum
            } else {
                this.pageName = "获取金币", this.title.skin = "resources/prefab/title_gold.png", this.rewardIcon.skin = "resources/prefab/icon_gold.png";
                let t = GameData.receiveData ? GameData.receiveData.goldtimes : 0;
                this.tipsLabel.text = "Daily delivery " + t + "/" + GameConfig.GameConf.goldnum + " times";
                let i = Math.max(GameData.unlockTankId - 3, GameConfig.TankMinID),
                    a = GameConfig.getTankInfo(i);
                this.rewardNum = 2 * a.buy, this.btnGet.disabled = t >= GameConfig.GameConf.goldnum, e = 1 == ProjectConfig.AdConfig.FreeGoldBannerSwitch
            }
            this.enterPage({
                page: this.pageName,
                existBanner: e
            }), this.numLabel.text = GA.formatNumber(this.rewardNum), this.numLabel.font = GameModel.GRAY_GOLD, this.btnGet.clickHandler = new Laya.Handler(this, this.onGetClick), this.btnGet.tag = "领取";
            let t = this.btnGet.getChildAt(0);
            if (G.isWeChat()) {
                let e = G.isNextRewardVideo(this.pageName, this.btnGet.tag) ? "video" : "share";
                t.skin = `resources/prefab/icon_${e}.png`
            } else t.skin = "resources/prefab/icon_video_tt.png";
            G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_continue.png", this.btnClose.y = this.root.height - 116), this.initOPPO();
            let i = GA.PA.getSystemInfoSync();
            AdManager.showCustomAd({
                tag: Model.AdTag.LeftList,
                style: {
                    top: 25,
                    left: i.screenWidth / 2 - 180 - 70
                }
            }), AdManager.showCustomAd({
                tag: Model.AdTag.RightList,
                style: {
                    top: 25,
                    left: i.screenWidth / 2 + 180
                }
            })
        }
        close() {
            super.close(), AdManager.hideCustomAd(Model.AdTag.LeftList), AdManager.hideCustomAd(Model.AdTag.RightList)
        }
        onCloseClick() {
            super.onCloseClick(), ProjectConfig.AdConfig.mianfeijinbi_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd()
        }
        onGetClick() {
            G.rewardOperation(this.pageName, this.btnGet.tag, () => {
                this.requestReward()
            })
        }
        requestReward() {
            this.isGem ? (GameData.receiveGem(this.rewardNum), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gem
            }), G.showToast({
                title: `поздравления ${this.rewardNum}алмаз`
            })) : (GameData.receiveGold(this.rewardNum), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gold
            }), G.showToast({
                title: `поздравления ${this.rewardNum}золото`
            })), this.close()
        }
    }
    class v extends y {
        constructor() {
            super(...arguments), this.tankId = null, this.closeCallback = null, this.second = 0, this.isEnd = !1
        }
        static show(e, t) {
            Laya.loader.load("oppo/RewardNative.prefab", Laya.Handler.create(this, i => {
                if (i) {
                    let a = new Laya.Prefab;
                    a.json = i;
                    let s = a.create();
                    s.zOrder = 1, s.getComponent(v).setData(e, t), Laya.stage.addChild(s)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e, t) {
            this.tankId = e, this.closeCallback = t
        }
        onAwake() {
            this.pageName = "坦克试用计时", this.enterPage({
                page: this.pageName
            }), super.onAwake();
            let e = GameConfig.getTankInfo(this.tankId);
            this.iconTank.skin = `resources/lobby/tank/${e.level}.png`, this.btnTrial.tag = "试用", this.btnTrial.clickHandler = new Laya.Handler(this, this.onTrialClick), this.btnEmpty.visible = this.timeLabel.visible = !0, this.btnTrial.visible = !1, this.initOPPO(), this.second = 15, this.refreshTimeLabel(), Laya.timer.loop(1e3, this, this.onTimeUpdate)
        }
        refreshTimeLabel() {
            this.timeLabel.text = `${this.second}S`
        }
        onTimeUpdate() {
            this.second > 0 ? (this.second--, this.refreshTimeLabel()) : (this.btnEmpty.visible = this.timeLabel.visible = !1, this.btnTrial.visible = !0, Laya.timer.clear(this, this.onTimeUpdate))
        }
        close() {
            Laya.timer.clear(this, this.onTimeUpdate), super.close(), this.closeCallback && this.closeCallback({
                isEnd: this.isEnd
            })
        }
        onTrialClick() {
            console.log("trial tankId:", this.tankId), G.clickEvent(this.pageName, this.btnTrial.tag, "other"), this.isEnd = !0, this.close()
        }
    }
    const A = "试用";
    class T extends y {
        constructor() {
            super(...arguments), this.trialList = null, this.closeCallback = null, this.items = []
        }
        static show(e) {
            let t = this.randomTrialList();
            if (t) {
                let i = "prefab/FreeTrial.prefab";
                Laya.loader.load(i, Laya.Handler.create(this, i => {
                    if (i) {
                        let a = new Laya.Prefab;
                        a.json = i;
                        let s = a.create();
                        s.zOrder = 1, s.getComponent(T).setData(t, e), Laya.stage.addChild(s)
                    }
                }), null, Laya.Loader.JSON)
            } else e()
        }
        static randomTrialList() {
            if (GameData.duanStar <= 0 || GameData.unlockTankId >= GameConfig.TankMaxID) return null;
            let e = Math.min(GameData.unlockTankId + 1, GameConfig.TankMaxID),
                t = Math.min(GameData.unlockTankId + 6, GameConfig.TankMaxID),
                i = [];
            if (t - e < 3)
                for (let a = e; a <= t; a++) i.push(a);
            else
                for (;;) {
                    let a = ex.rand(e, t);
                    if (!i.includes(a) && (i.push(a), i.length >= 3)) break
                }
            return i
        }
        setData(e, t) {
            this.trialList = e, this.closeCallback = t
        }
        onAwake() {
            this.pageName = "坦克试用", this.enterPage({
                page: this.pageName
            }), super.onAwake();
            let e = G.isNextRewardVideo(this.pageName, A),
                t = 0;
            for (let i = 0; i < 3; i++) {
                let a = this.hbox.getChildByName("item" + (i + 1)),
                    s = a.getChildByName("icon"),
                    o = a.getChildByName("btn_trial");
                o.clickHandler = new Laya.Handler(this, this.onTrialClick, [i]);
                let n = o.getChildAt(0);
                if (this.items.push({
                        icon: s
                    }), t = a.width, i < this.trialList.length) {
                    a.visible = !0;
                    let t = this.trialList[i],
                        o = GameConfig.getTankInfo(t);
                    if (s.skin = "resources/lobby/tank/" + o.level + ".png", G.isWeChat()) {
                        let t = e ? "video" : "share";
                        n.skin = `resources/prefab/icon_${t}.png`
                    } else n.skin = "resources/prefab/icon_video_tt.png"
                } else a.visible = !1
            }
            G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_entergame.png", this.btnClose.y = this.root.height - 116);
            let i = this.trialList.length;
            this.hbox.width = t * i + this.hbox.space * (i - 1), this.hbox.x = (this.content.width - this.hbox.width) / 2, this.hbox.refresh()
        }
        close() {
            this.closeCallback && this.closeCallback(), super.close()
        }
        onTrialClick(e) {
            let t = this.trialList[e];
            console.log("trial tankId:", t), GA.isPlatform([GA.Platform.OPPO, GA.Platform.Vivo]) ? (G.clickEvent(this.pageName, A, "other", "" + t), v.show(t, e => {
                e.isEnd && (GameConfig.trialTank = t), this.close()
            })) : G.rewardOperation(this.pageName, A, () => {
                GameConfig.trialTank = t, this.close()
            }, null, "" + t)
        }
    }
    class b extends y {
        constructor() {
            super(...arguments), this.mUAVType = null
        }
        static show(e) {
            let t = "prefab";
            GameInfo.isShowNativedAd() && (t = "oppo");
            let i = t + "/RewardTips.prefab";
            Laya.loader.load(i, Laya.Handler.create(this, t => {
                if (t) {
                    let i = new Laya.Prefab;
                    i.json = t;
                    let a = i.create();
                    a.zOrder = 1, a.getComponent(b).setData(e), Laya.stage.addChild(a)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e) {
            this.mUAVType = e
        }
        onAwake() {
            this.pageName = "获得无人机", this.enterPage({
                page: this.pageName
            }), super.onAwake(), Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0;
            let e = GameConfig.getUAVInfoWithLevel(this.mUAVType, 1);
            this.uavIcon.skin = `resources/lobby/uav/${e.typeNum}.png`, this.initOPPO()
        }
    }
    class S extends y {
        constructor() {
            super(...arguments), this.mUAVType = null, this.closeCallback = null
        }
        static show(e, t) {
            let i = "prefab";
            GameInfo.isShowNativedAd() && (i = "oppo");
            let a = i + "/UAVRestore.prefab";
            Laya.loader.load(a, Laya.Handler.create(this, i => {
                if (i) {
                    let a = new Laya.Prefab;
                    a.json = i;
                    let s = a.create();
                    s.zOrder = 1, s.getComponent(S).setData(e, t), Laya.stage.addChild(s)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e, t) {
            this.mUAVType = e, this.closeCallback = t
        }
        onAwake() {
            this.pageName = "燃料不足", this.enterPage({
                page: this.pageName,
                existBanner: !1
            }), super.onAwake(), Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0;
            let e = GameConfig.getUAVInfoWithLevel(this.mUAVType, 1);
            this.uavIcon.skin = `resources/lobby/uav/${e.typeNum}.png`, this.onTimeUpdate(), this.btnRestore.clickHandler = new Laya.Handler(this, this.onRestoreClick);
            let t = this.btnRestore.getChildAt(0);
            G.isWeChat() ? t.skin = "resources/prefab/icon_video.png" : t.skin = "resources/prefab/icon_video_tt.png", G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_signle.png", this.btnClose.y = this.root.height - 116), this.initOPPO(), Laya.timer.loop(1e3, this, this.onTimeUpdate)
        }
        onTimeUpdate() {
            let e = GameConfig.getUAVRestoreLeftTime(this.mUAVType);
            this.tipsLabel.text = e > 0 ? "燃料充满所需时间\n" + GA.formatTime(e / 1e3) : "燃料充满所需时间\n00:00"
        }
        close() {
            this.closeCallback && this.closeCallback(), super.close(), Laya.timer.clear(this, this.onTimeUpdate)
        }
        onCloseClick() {
            super.onCloseClick(), GameConfig.continueCancelRestoreUAVTimes++
        }
        onRestoreClick() {
            G.rewardOperation(this.pageName, "恢复", () => {
                this.requestReward(), this.close()
            })
        }
        requestReward() {
            GameConfig.continueCancelRestoreUAVTimes = 0, GameConfig.currFightUAV = GameData.currUAV, GameData.restoreUAV(this.mUAVType)
        }
    }
    class L extends y {
        constructor() {
            super(...arguments), this.lobbyNode = null, this.mCloseCallback = null, this.bulletBg = null, this.goldBg = null, this.mSelectedType = 0, this.mTankSelectedIndex = 0, this.currTankInfo = null, this.currUAVInfo = null, this.selectedUAVInfo = null, this.attributeList = []
        }
        static show(e, t) {
            Laya.loader.load("prefab/RoleNode.prefab", Laya.Handler.create(this, i => {
                if (i) {
                    let a = new Laya.Prefab;
                    a.json = i;
                    let s = a.create();
                    s.zOrder = 1, s.getComponent(L).setData(e, t), Laya.stage.addChild(s)
                }
                G.hideLoading()
            }), null, Laya.Loader.JSON), G.showLoading()
        }
        setData(e, t) {
            this.lobbyNode = e, this.mCloseCallback = t
        }
        onAwake() {
            this.pageName = "坦克工厂", this.enterPage({
                page: this.pageName,
                existBanner: !1
            }), super.onAwake(), this.bulletBg = this.bulletIcon.parent, 
            this.goldBg = this.goldIcon.parent, this.btnTank.clickHandler = new Laya.Handler(this, this.onTankClick), 
            this.btnUAV.clickHandler = new Laya.Handler(this, this.onUAVClick), 
            this.btnUse.clickHandler = new Laya.Handler(this, this.onUseClick), 
            this.btnUnlock.clickHandler = new Laya.Handler(this, this.onUnlockClick), 
            this.btnGetFuel.clickHandler = new Laya.Handler(this, this.onGetFuelClick), 
            this.uidLabel.text = "", 
            this.initAttribute(), this.initData()
        }
        initData() {
            if (this.currTankInfo = GameConfig.getTankInfo(GameData.currTank), this.mTankSelectedIndex = this.currTankInfo.level - 1, GameData.currUAV > 0) {
                let e = GameData.getUAVLevel(GameData.currUAV);
                this.currUAVInfo = GameConfig.getUAVInfoWithLevel(GameData.currUAV, e)
            }
            this.listView.vScrollBarSkin = "", this.listView.renderHandler = new Laya.Handler(this, this.updateItem), this.listView.selectEnable = !0, this.listView.selectHandler = new Laya.Handler(this, this.selectItem), this.changeRoleList(1), this.listView.scrollTo(this.mTankSelectedIndex)
        }
        updateItem(e, t) {
            1 == this.mSelectedType ? e.updateItem(t, this.listView.selectedIndex) : e.updateUAVItem(t, this.listView.selectedIndex)
        }
        selectItem(e) {
            if (this.mTankSelectedIndex = e, 1 == this.mSelectedType) {
                GameConfig.TankList[e].id > GameData.unlockTankId ||
                GameConfig.TankList[e].id == GameData.currTank ? 
                this.btnUse.disabled = !0 : this.btnUse.disabled = !1,
                GameConfig.TankList[e].id <= GameData.unlockTankId && this.refreshTankAttribute()
            } else this.refreshUAVAttribute()
        }
        onTankClick() {
            this.changeRoleList(1), G.clickEvent(this.pageName, "坦克按钮", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onUAVClick() {
            this.changeRoleList(2), G.clickEvent(this.pageName, "无人机按钮", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        changeRoleList(e) {
            if (e != this.mSelectedType) {
                this.mSelectedType = e;
                let t = null;
                1 == e ? (this.btnTank.selected = !0, 
                    this.btnUAV.selected = !1, 
                    t = GameConfig.TankList, 
                    this.mTankSelectedIndex = this.currTankInfo.level - 1,
                    this.listView.selectedIndex = this.mTankSelectedIndex, 
                    this.refreshTankAttribute()) : (this.btnTank.selected = !1, 
                    this.btnUAV.selected = !0, t = GameModel.UAVList, 
                    this.mTankSelectedIndex = 0, this.listView.selectedIndex = this.mTankSelectedIndex, 
                    this.refreshUAVAttribute()), this.listView.array = t, this.listView.refresh()
            }
        }
        initAttribute() {
            for (let e = 0; e < 6; e++) {
                let t = this.attributePrefab.create();
                t.pos(160, 40 + 70 * e), this.rightBg.addChild(t);
                let i = t.getChildByName("value_label"),
                    a = t.getChildByName("up_label"),
                    s = t.getChildByName("icon_up");
                i.font = GameModel.WHITE_GOLD, a.font = GameModel.WHITE_GOLD, this.attributeList.push({
                    bg: t,
                    value: i,
                    up_value: a,
                    up_icon: s
                })
            }
        }
        onUseClick() {
            if (1 == this.mSelectedType) {
                let e = GameConfig.TankList[this.mTankSelectedIndex];
                GameData.changeUseTank(e.id), this.currTankInfo = e, this.btnUse.disabled = !0, this.refreshTankAttribute(), G.showToast({
                    title: "Successful battle"
                }), G.clickEvent(this.pageName, "更换坦克", "other", "" + e.id)
            } else {
                let e = GameModel.UAVList[this.mTankSelectedIndex],
                    t = GameData.getUAVLevel(e),
                    i = GameConfig.getUAVInfoWithLevel(e, t);
                GameData.changeUseUAV(i.type), this.currUAVInfo = i, this.btnUse.disabled = !0, this.refreshUAVAttribute(), G.showToast({
                    title: "Successful battle"
                }), G.clickEvent(this.pageName, "更换无人机", "other", "" + i.type)
            }
            SoundManager.playSound(Model.AudioUrl.Click)
        }
        onGetFuelClick() {
            this.selectedUAVInfo && S.show(this.selectedUAVInfo.type)
        }
        onUnlockClick() {
            let e = GameModel.UAVList[this.mTankSelectedIndex],
                t = GameData.getUAVLevel(e),
                i = GameConfig.getUAVInfoWithLevel(e, t);
            t > 0 ? i.upprice.type == GameModel.CurrencyType.Gold ? GameData.payGold(i.upprice.count) ? (GameData.gradeUAV(e), this.refreshUAVAttribute(), this.listView.refresh(), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gold
            }), G.showToast({
                title: "обновление успешно"
            })) : k.show() : GameData.payGem(i.upprice.count) ? (GameData.gradeUAV(e), this.refreshUAVAttribute(), this.listView.refresh(), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gem
            }), G.showToast({
                title: "обновление успешно"
            })) : k.show({
                isGem: !0
            }) : i.unlock.type == GameModel.UAVUnlockType.Video ? GameData.playVideoTimes >= i.unlock.count ? (GameData.buyUAV(e), this.refreshUAVAttribute(), this.listView.refresh(), b.show(e), G.showToast({
                title: "Разблокировано успешно"
            })) : G.showToast({
                title: "Недостаточно видео"
            }) : i.unlock.type == GameModel.UAVUnlockType.Gem && (GameData.payGem(i.unlock.count) ? (GameData.buyUAV(e), this.refreshUAVAttribute(), this.listView.refresh(), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gem
            }), b.show(e), G.showToast({
                title: "Разблокировано успешно"
            })) : k.show({
                isGem: !0
            }))
        }
        refreshTankAttribute() {
            let e = this.currTankInfo,
                t = GameConfig.TankList[this.mTankSelectedIndex];
            this.bulletIcon.skin = `resources/lobby/bullet/${t.type}.png`, 
            this.nameLabel.text = t.name, this.describeLabel.visible = !0, 
            this.describeLabel.align = "left", 
            this.describeLabel.text = "";
            let i = [{
                alias: "hp",
                value: t.hp,
                diff: t.hp - e.hp
            }, {
                alias: "attack",
                value: t.atk,
                diff: t.atk - e.atk
            }, {
                alias: "atk_speed",
                value: t.atkspeed,
                diff: t.atkspeed - e.atkspeed
            }, {
                alias: "atk_dis",
                value: t.atkdistance,
                diff: t.atkdistance - e.atkdistance
            }, {
                alias: "critical",
                value: (t.critical / 100).toFixed(2),
                diff: ((t.critical - e.critical) / 100).toFixed(2)
            }, {
                alias: "move_speed",
                value: t.move,
                diff: t.move - e.move
            }];
            this.attributeList.forEach((e, t) => {
                let a = i[t];
                e.bg.visible = !0, e.bg.skin = "resources/prefab/tank_" + a.alias + ".png", e.value.text = "" + a.value, a.diff > 0 ? (e.up_value.visible = e.up_icon.visible = !0, e.up_value.text = "+" + a.diff, e.up_icon.skin = "resources/prefab/icon_up.png") : a.diff < 0 ? (e.up_value.visible = e.up_icon.visible = !0, e.up_value.text = "" + a.diff, e.up_icon.skin = "resources/prefab/icon_down.png") : e.up_value.visible = e.up_icon.visible = !1
            }), this.lobbyNode.showRoleTank(t.id), this.bulletBg.visible = !0, this.uavNode.visible = !1, this.btnUse.visible = !0
        }
        refreshUAVAttribute() {
            var e, t, i, a;
            let s = this.currUAVInfo,
                o = GameModel.UAVList[this.mTankSelectedIndex],
                n = GameData.getUAVLevel(o),
                r = GameConfig.getUAVInfoWithLevel(o, n),
                l = ["attack", "atk_speed", "atk_dis", "critical"],
                h = [{
                    alias: "attack",
                    value: r.atk,
                    diff: r.atk - (null !== (e = null == s ? void 0 : s.atk) && void 0 !== e ? e : 0)
                }, {
                    alias: "atk_speed",
                    value: r.atkspeed,
                    diff: r.atkspeed - (null !== (t = null == s ? void 0 : s.atkspeed) && void 0 !== t ? t : 0)
                }, {
                    alias: "atk_dis",
                    value: r.atkdistance,
                    diff: r.atkdistance - (null !== (i = null == s ? void 0 : s.atkdistance) && void 0 !== i ? i : 0)
                }, {
                    alias: "critical",
                    value: (r.critical / 100).toFixed(2),
                    diff: ((r.critical - (null !== (a = null == s ? void 0 : s.critical) && void 0 !== a ? a : 0)) / 100).toFixed(2)
                }],
                d = h.length;
            this.attributeList.forEach((e, t) => {
                if (t < d) {
                    e.bg.visible = !0, e.bg.skin = "resources/prefab/tank_" + l[t] + ".png";
                    let i = h[t];
                    e.value.text = "" + i.value, i.diff > 0 ? (e.up_value.visible = e.up_icon.visible = !0, e.up_value.text = "+" + i.diff, e.up_icon.skin = "resources/prefab/icon_up.png") : i.diff < 0 ? (e.up_value.visible = e.up_icon.visible = !0, e.up_value.text = "" + i.diff, e.up_icon.skin = "resources/prefab/icon_down.png") : e.up_value.visible = e.up_icon.visible = !1
                } else e.bg.visible = !1
            }), this.lobbyNode.hideRoleTank(), this.bulletBg.visible = !1, this.uavNode.visible = !0, this.uavIcon.skin = `resources/lobby/uav/${r.typeNum}.png`;
            var skillInfos = 
            ["Активно используйте компакт-диск в течение 45 секунд\n/ Ремонтируйте броню танка каждую секунду в течение 5 секунд\nLv.1 Восстановление 4% в секунду (разблокировка 10 уровня)\nLv.2 Восстановление 6% в секунду (разблокировка на 20 уровне)\nLv.3 Восстанавливайте 8% в секунду (уровень разблокировки 30)",
            "Компакт-диск с активными навыками: 45 секунд\nЗащитите резервуар от повреждений в течение 10 секунд\nLv.1 Сопротивление 20% урона (разблокирован 10 уровень)\nLv.2 Сопротивление 30% урона (разблокирован 20-й уровень)\nLv.3 Сопротивление 40% урона (разблокирован 30 уровень)",
            "Пассивный навык \"Срабатывает 1 раз за бой \n* Непобедим при смертельном ранении\nLv.1 Длится 1 секунду (разблокирован 10-й уровень)\nLv.2 Длится 2 секунды (разблокирован 20-й уровень)\nLv.3 Длится 3 секунды (уровень 30 разблокирован)",
            "Пассивные навыки\n|Дополнительная танковая атака и броня\nLv.1 Увеличен на 10% (разблокирован на 10 уровне)\nLv.2 Увеличено на 20% (разблокировано на 20 уровне)\nLv.3 Увеличено на 30% (разблокировано на 30 уровне)",
            "Активно используйте компакт-диск в течение 60 секунд\nНанести ущерб обширной территории\nLv.1 наносит 500 единиц урона (разблокирован 10-й уровень)\nLv.2 Наносит 1000 урона (разблокирован 20-й уровень)\nLv.3 Наносит 1500 единиц урона (разблокирован 30-й уровень)"]
            //this.skillIcon.text = skillInfos[this.mTankSelectedIndex];
            let c = GameConfig.getSkillInfo(r.skill),
                u = c ? c.level : 0,
                m = GameModel.UAVSkillList[this.mTankSelectedIndex];
            if (this.skillNameLabel.text = m.name + "\nlv." + u, this.describeLabel.visible = !1, this.goldBg.visible = !0, this.btnUnlock.disabled = !1, n > 0) this.btnUnlock.skin = "resources/prefab/btn_uav_grade.png", r.upprice.type == GameModel.CurrencyType.Gold ? this.goldIcon.skin = "resources/prefab/icon_gold_s.png" : this.goldIcon.skin = "resources/prefab/icon_gem_s.png", r.nextid > 0 ? (this.goldLabel.text = "" + GA.formatNumber(r.upprice.count), this.btnUnlock.disabled = !1) : (this.goldLabel.text = "满级", this.btnUnlock.disabled = !0);
            else if (this.btnUnlock.skin = "resources/prefab/btn_unlock.png", r.unlock.type == GameModel.UAVUnlockType.Sign) this.describeLabel.visible = !0, this.describeLabel.align = "center", 
            this.describeLabel.text = "Login on day six to unlock", this.btnUnlock.disabled = !0, this.goldBg.visible = !1;
            else if (r.unlock.type == GameModel.UAVUnlockType.Video) {
                this.describeLabel.visible = !0, this.describeLabel.align = "center", 
                this.describeLabel.text = `Number of rewarded videos watched (${GameData.playVideoTimes}/${r.unlock.count})`;
                let e = GameData.playVideoTimes >= r.unlock.count;
                this.btnUnlock.disabled = !e, this.goldBg.visible = !1
            } else this.goldIcon.skin = "resources/prefab/icon_gem_s.png", this.goldLabel.text = "" + r.unlock.count;
            if (this.btnUse.visible = !0, this.btnGetFuel.visible = !1, 
                this.btnUse.skin = "resources/prefab/btn_use.png", GameData.hasUAV(r.type)) {
                GameData.currUAV == r.type ? this.btnUse.disabled = !0 : this.btnUse.disabled = !1, GameConfig.getUAVRestoreLeftTime(r.type) > 0 && (this.btnGetFuel.visible = !0)
            } else this.btnUse.visible = !1;
            this.selectedUAVInfo = r
        }
        onUpdate() {
            if (this.uavNode.visible && this.btnGetFuel.visible && this.selectedUAVInfo) {
                let e = GameConfig.getUAVRestoreLeftTime(this.selectedUAVInfo.type);
                e > 0 ? this.timeLabel.text = GA.formatTime(e / 1e3) : this.btnGetFuel.visible = !1
            }
        }
        close() {
            super.close(), this.mCloseCallback && this.mCloseCallback();
            Laya.timer.loop(100,this.lobbyNode, this.lobbyNode.onTankRefresh);
        }
    }
    const w = [50, 0, 100, 150, 200, 250];
    class C extends y {
        constructor() {
            super(...arguments), this.lobbyNode = null, this.bRewardUAV = !1, this.bRewardDouble = !1, this.signNodes = []
        }
        static show(e) {
            Laya.loader.load("prefab/SignInNode.prefab", Laya.Handler.create(this, t => {
                if (t) {
                    let i = new Laya.Prefab;
                    i.json = t;
                    let a = i.create();
                    a.zOrder = 1, a.getComponent(C).setData(e), Laya.stage.addChild(a)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e) {
            this.lobbyNode = e
        }
        onAwake() {
            this.pageName = "签到", this.enterPage({
                page: this.pageName,
                existBanner: !1
            }), super.onAwake(), this.bRewardDouble = !0, this.bRewardUAV = !GameData.hasUAV(GameModel.UAVType.ZhiYaun);
            for (let e = 0; e < 6; e++) {
                let t = e + 1,
                    i = this.content.getChildByName("day" + t);
                console.log(i.width, i.height);
                let a = this.content.getChildByName("label_day" + t);
                this.signNodes.push({
                    bg: i,
                    rewardLabel: a
                });
                let s = w[e];
                s > 0 ? this.bRewardUAV && 6 == t ? a.text = "Support fighter" : a.text = "Diamond +" + s : a.text = "Delivery package", t <= GameData.signday && this.createCoverNode(t)
            }
            if (this.signTipsbg.visible = !GameConfig.signed, 5 == GameData.signday && (this.signTipsbg.visible = !1), this.signTipsbg.visible) {
                let e = this.signNodes[GameData.signday];
                this.signTipsbg.pos(e.bg.x, e.bg.y), this.signTipsbg.size(e.bg.width + 20, e.bg.height + 20)
            }
            this.bRewardUAV && (this.day6Reward.skin = "resources/lobby/uav/1.png", GameConfig.signed || 5 != GameData.signday || (this.bRewardDouble = !1));
            let e = GameData.signday + 1;
            if (0 == w[e - 1] && (this.bRewardDouble = !1), this.btnGet.clickHandler = new Laya.Handler(this, this.onGetClick), this.btnDoubleGet.clickHandler = new Laya.Handler(this, this.onDoubleGetClick), this.btnGet.visible = this.btnDoubleGet.visible = !GameConfig.signed, this.bRewardDouble) {
                let e = this.btnDoubleGet.getChildAt(0);
                G.isWeChat() ? e.skin = "resources/prefab/icon_video.png" : e.skin = "resources/prefab/icon_video_tt.png"
            } else this.btnDoubleGet.skin = "resources/prefab/btn_get.png", this.btnGet.visible = !1
        }
        createCoverNode(e) {
            let t = this.signNodes[e - 1].bg,
                i = new Laya.Image;
            6 == e ? i.skin = "resources/prefab/singed6_bg.png" : (i.sizeGrid = "20,20,20,20", i.skin = "resources/prefab/singed_bg.png"), i.size(t.width, t.height), i.anchorX = i.anchorY = .5, i.pos(t.x, t.y), this.content.addChild(i);
            let a = new Laya.Image("resources/prefab/signed.png");
            a.anchorX = a.anchorY = .5, a.pos(t.x, t.y), this.content.addChild(a)
        }
        onGetClick() {
            this.requestSign(1)
        }
        onDoubleGetClick() {
            let e = this.bRewardDouble ? "双倍领取" : "领取";
            G.rewardOperation(this.pageName, e, () => {
                this.requestSign(2)
            })
        }
        requestSign(e) {
            let t = GameData.signday + 1,
                i = w[t - 1];
            i > 0 ? this.bRewardUAV && 6 == t ? (GameData.buyUAV(GameModel.UAVType.ZhiYaun), b.show(GameModel.UAVType.ZhiYaun)) : (i *= e, GameData.addGem(i), MSGEvent.sendEvent(MSGEvent.UPDATE_USERINFO, {
                type: GameModel.RewardType.Gem
            }), G.showToast({
                title: `congratulations${i}diamond`
            })) : (this.lobbyNode.randomAirDrop(!1), G.showToast({
                title: "Congratulations on receiving your login reward."
            })), this.createCoverNode(t), this.signTipsbg.visible = !1, GameConfig.signed = !0, GameData.signIn(), this.btnGet.visible = this.btnDoubleGet.visible = !GameConfig.signed
        }
    }
    class M extends y {
        constructor() {
            super(...arguments), this.info = null, this.spine = null
        }
        static show() {
            let e = "prefab";
            GameInfo.isShowNativedAd() && (e = "oppo");
            let t = e + "/Unlock.prefab";
            Laya.loader.load(t, Laya.Handler.create(this, e => {
                if (e) {
                    let t = new Laya.Prefab;
                    t.json = e;
                    let i = t.create();
                    i.zOrder = 1, Laya.stage.addChild(i)
                }
            }), null, Laya.Loader.JSON)
        }
        onAwake() {
            this.pageName = "解锁坦克", this.enterPage({
                page: this.pageName
            }), super.onAwake(), this.content.visible = !1, this.info = GameConfig.getTankInfo(GameData.unlockTankId), this.showUnlockSpine(this.info.level - 1, () => {
                this.showUI()
            }), this.initOPPO();
            let e = GA.PA.getSystemInfoSync();
            AdManager.showCustomAd({
                tag: Model.AdTag.LeftList,
                style: {
                    top: 25,
                    left: e.screenWidth / 2 - 180 - 70
                }
            }), AdManager.showCustomAd({
                tag: Model.AdTag.RightList,
                style: {
                    top: 25,
                    left: e.screenWidth / 2 + 180
                }
            })
        }
        showUnlockSpine(e, t) {
            let i = "resources/lobby/tank/" + e + ".png";
            Laya.loader.load(i, Laya.Handler.create(this, () => {
                let e = new Laya.Skeleton;
                e.load("resources/spine/unlock/skeleton.sk", Laya.Handler.create(this, () => {
                    e.pos(Laya.stage.width / 2, Laya.stage.height / 2), this.root.addChild(e), e.play(0, !1), e.player.on(Laya.Event.STOPPED, this, () => {
                        console.log("STOPPED"), e.play(1, !0);
                        let i = Utils.localToGlobal(this.content, this.light.x, this.light.y);
                        e.pos(i.x, i.y), t && t()
                    });
                    let a = Laya.Loader.getRes(i);
                    e.setSlotSkin("tank1", a), e.setSlotSkin("tank2", a), SoundManager.playSound(Model.AudioUrl.Unlock)
                }), 1), this.spine = e
            }))
        }
        close() {
            this.spine && this.spine.templet && (this.spine.stop(), this.spine.templet.destroy(), console.log("clear spine.")), AdManager.hideCustomAd(Model.AdTag.LeftList), AdManager.hideCustomAd(Model.AdTag.RightList), super.close()
        }
        showUI() {
            this.content.visible = !0, Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0, this.levelLabel.text = this.info.level + "级坦克", this.iconTank.skin = "resources/lobby/tank/" + this.info.level + ".png"
        }
        onCloseClick() {
            super.onCloseClick(), ProjectConfig.AdConfig.jiesuotanke_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd()
        }
        onClick(e) {
            e && e.target instanceof Laya.Button ? console.log("event.target", e.target.name) : this.content.visible && this.onCloseClick()
        }
    }
    class P extends Laya.Script {
        constructor() {
            super(...arguments), this.root = null, this.lobbyNode = null
        }
        onAwake() {
            this.pageName = "坦克商店", this.root = this.owner, this.initData(), this.initListener(), this.root.visible = !1
        }
        initListener() {
            MSGEvent.on(this.pageName, MSGEvent.ITEM_CLICK, e => {
                let t = GameConfig.TankList[e];
                this.lobbyNode.buy(t.id) && this.listView.refresh()
            })
        }
        onDisable() {
            MSGEvent.offAll(this.pageName)
        }
        show() {
            this.root.visible = !0, G.enterPageEvent({
                page: this.pageName
            }), this.listView.refresh();
            let e = Math.max(GameData.unlockTankId % GameConfig.TankMinID - 6, 0);
            this.listView.scrollTo(e)
        }
        hide() {
            this.root.visible = !1, G.closePage({
                page: this.pageName
            })
        }
        setLobbyNode(e) {
            this.lobbyNode = e
        }
        initData() {
            this.listView.hScrollBarSkin = "", this.listView.renderHandler = new Laya.Handler(this, this.updateItem), this.listView.array = GameConfig.TankList
        }
        updateItem(e, t) {
            e.updateItem(t)
        }
        onMouseDown(e) {
            let t = Laya.stage.mouseY;
            this.root.visible && (t < Laya.stage.height - 157 && this.hide(), e.stopPropagation())
        }
    }
    class D extends Laya.Script {
        constructor() {
            super(...arguments), this.gameUI = null, this.root = null, this.content = null, this.tankShop = null, this.tankTitle = null, this.buyBtnRect = null, this.starList = [], this.currBuyTank = 0, this.goldScaling = !1
        }
        static show(e) {
            Laya.loader.load("prefab/LobbyNode.prefab", Laya.Handler.create(this, t => {
                if (t) {
                    let i = new Laya.Prefab;
                    i.json = t;
                    let a = i.create();
                    a.getComponent(D).setData(e), e.addChildAt(a, GameModel.Scene3DZIndex)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e) {
            this.gameUI = e
        }
        onAwake() {
            this.pageName = "大厅", G.enterPageEvent({
                page: this.pageName
            }), D.instance = this, this.root = this.owner, this.root.width = Laya.stage.width, this.root.height = Laya.stage.height;
            let e = this.root.getChildByName("bg");
            e && (e.width = this.root.width, e.height = this.root.height);
            let t = this.root.getChildByName("watermark");
            if (t.width = 230 * (Math.ceil(this.root.width / 230) + 1), 
            t.height = 239 * (Math.ceil(this.root.height / 239) + 1), 
            t.y = -239, TimeLine.tween(t).to(15e3, {
                    x: -230,
                    y: 0
                }).start(!0), this.content = this.root.getChildByName("content"), 
                //this.content.pos((this.root.width - this.content.width) / 2, (this.root.height - this.content.height) / 2), 
                this.initSprite(), this.initListener(), GameConfig.startGameTime > 0) {
                let e = Math.round((Date.now() - GameConfig.startGameTime) / 5e3),
                    t = 0;
                GameData.seatList.forEach(e => {
                    if (e > 0) {
                        let i = GameConfig.getTankInfo(e);
                        t += i.profit
                    }
                });
                let i = e * t;
                console.log("game profit gold:", i), GameData.addGold(i)
            }
            this.goldLabel.font = GameModel.WHITE_GOLD, this.gemLabel.font = GameModel.WHITE_GOLD;
            for (let e = 0; e < 3; e++) {
                let t = this.duanBg.getChildByName("star" + (e + 1));
                this.starList.push(t)
            }
            this.ohayoLogo = this.content.getChildByName("ohayoLogo"),
            this.refreshGoldLabel(), this.refreshGemLabel(), this.refreshStar(), 
            this.goldLabel.parent.on(Laya.Event.CLICK, this, this.onShowGoldClick),
            this.gemLabel.parent.on(Laya.Event.CLICK, this, this.onShowGemClick), 
            this.priceLabel.font = GameModel.WHITE_GOLD, this.btnStart.clickHandler = new Laya.Handler(this, 
            this.onStartClick), this.btnSignin.clickHandler = new Laya.Handler(this, this.onShowSignClick), 
            this.btnUAV.clickHandler = new Laya.Handler(this, this.onUAVClick), 
            this.btnBuy.clickHandler = new Laya.Handler(this, this.onBuyClick), 
            this.btnShop.clickHandler = new Laya.Handler(this, this.onShopClick),
            GameConfig.trialTank = 0, GameConfig.currFightUAV = 0,this.refreshLobbyTank(), 
            this.mergeNode.initialize(this), 
            this.refreshBuyIcon(!1);
            let i = Utils.localToGlobal(this.content, this.btnBuy.x, this.btnBuy.y);
            if (this.buyBtnRect = new Laya.Rectangle(i.x, i.y, this.btnBuy.width, this.btnBuy.height), this.tankShop = this.root.getChildByName("TankShop").getComponent(P), this.tankShop.setLobbyNode(this), GameInfo.isNewUser) {
                let e = Utils.localToGlobal(this.btnStart.parent, this.btnStart.x, this.btnStart.y);
                GuideUtils.showStartGame(e.x, e.y, this.btnStart.width, this.btnStart.height)
            } else if (GuideUtils.showStep == Model.GuideStep.Buy) {
                let e = Utils.localToGlobal(this.btnBuy.parent, this.btnBuy.x, this.btnBuy.y);
                GuideUtils.showBuyTank(e.x, e.y, this.btnBuy.width, this.btnBuy.height)
            } else GameConfig.startGameTime > 0 && this.showInterstitialAd();
            Laya.timer.loop(100, this, this.onTankRefresh)
        }
        onTankRefresh(){
            if(ex.x != 0)
                this.refreshLobbyTank();
        }
        ohayoLogoClick(){
            var url = (window.location != window.parent.location)
            ? document.referrer
            : document.location.href;
            if(url.includes("/games/")){
                url = url.split("/games/")[0];
                window.open(url + "/games/developer?name=Ohayo");
            }else if(/^((?!chrome|android).)*safari/i.test(navigator.userAgent)){ // is Safari
                var lang = window.navigator.userLanguage || window.navigator.language;
                if(lang.includes('ru-RU')){
                    window.open("https://yandex.ru/games/developer?name=Ohayo");
                }else{
                    window.open("https://yandex.com/games/developer?name=Ohayo");
                }
            }
            else{
                window.open(url + "games/developer?name=Ohayo");
            }
        }
        initSprite() {
            let e = this.tankTitlePrefab.create();
            e.pos(this.duanIcon.x + 200, this.duanIcon.y + 150), 
            Laya.stage.addChild(e);
            let t = G.getMenuButtonBoundingClientRect().left * GA.PA.getSystemInfoSync().designPixelRatio;
            0 == t && (t = this.root.width - 200);
            let i = this.goldLabel.parent,
                a = this.gemLabel.parent;
            a.right = 10 + a.width, i.right = a.right + 20 + i.width;
            let s = e.getChildByName("bullet_icon"),
                o = e.getChildByName("name_label");
            this.tankTitle = {
                root: e,
                bulletIcon: s,
                nameLabel: o
            };
            let n = this.content.getChildByName("btn_moregame"),
                r = !1;
            GA.isPlatform([GA.Platform.QQ, GA.Platform.OPPO]) ? r = !0 : G.isAndroidOPPO() && (r = !0), r ? (n.clickHandler = new Laya.Handler(this, this.onMoreGameClick), G.isAndroidOPPO() && (n.size(63, 138), n.skin = "resources/lobby/btn_moreoppo.png"), n.x = this.content.width - n.width + (this.root.width - this.content.width) / 2) : n.visible = !1, SoundManager.playMusic(Model.AudioUrl.BgmLobby, 0)
        }
        initListener() {
            MSGEvent.on(this.pageName, MSGEvent.UPDATE_USERINFO, e => {
                e.type == GameModel.RewardType.Gem ? this.refreshGemLabel() : e.type == GameModel.RewardType.Gold && this.showGetGoldAni()
            }), MSGEvent.on(this.pageName, MSGEvent.UNLOCK_TANK, () => {
                this.refreshBuyIcon(!1), this.refreshLobbyTank(), M.show()
            })
        }
        refreshGoldLabel() {
            this.goldLabel.text = GA.formatNumber(GameData.gold)
        }
        refreshGemLabel() {
            this.gemLabel.text = "" + GameData.gem
        }
        refreshStar() {
            let e = GameConfig.getCurrentDuanInfo();
            this.duanIcon.skin = "resources/gameover/duan/0" + e.ranktype + ".png", 
            this.duanNameLabel.skin = "resources/gameover/duan/" + e.ranktype + ".png";
            let t = GameConfig.getDuanStar();
            this.starList.forEach((e, i) => {
                e.skin = t > i ? "resources/lobby/star_full.png" : "resources/lobby/star_empty.png"
            })
        }
        refreshBuyIcon(e) {
            let t = Math.max(GameData.unlockTankId - 5, GameConfig.TankMinID),
                i = Math.max(GameData.unlockTankId - 3, GameConfig.TankMinID);
            this.currBuyTank < t ? this.currBuyTank = i : e && (this.currBuyTank++, this.currBuyTank > i && (this.currBuyTank = t));
            let a = GameConfig.getTankInfo(this.currBuyTank);
            this.iconTank.skin = "resources/lobby/tank/" + a.level + ".png";
            let s = GameConfig.getTankPrice(this.currBuyTank);
            this.priceLabel.text = GA.formatNumber(s)
        }
        refreshLobbyTank() {
            var pos = new Laya.Vector3(this.btnStart.x+150,this.btnStart.y-100,0);
            var _translate = new Laya.Vector3(0, 0, 0);
            this.gameUI.scene3d._cameraPool[0].convertScreenCoordToOrthographicCoord(pos, _translate)
            if (GameInfo.isNewUser) {
                let e = new Laya.Sprite;
                e.loadImage("resources/lobby/tank_01.png"), e.pos(140, 240), this.content.addChild(e)
            } else this.gameUI.showTank(GameData.currTank, !0, _translate);
            let e = GameConfig.getTankInfo(GameData.currTank);
            this.tankTitle && (this.tankTitle.nameLabel.text = e.name, this.tankTitle.bulletIcon.skin = `resources/lobby/bullet/${e.type}.png`)
        }
        close() {
            this.tankTitle && this.tankTitle.root.destroy(), this.root.destroy(), this.destroy(), MSGEvent.offAll(this.pageName);
            try {
                SoundManager.stopMusic()
            } catch (e) {}
            G.closePage({
                page: this.pageName
            }), Utils.clearRes("resources/lobby"), Utils.clearRes("resources/prefab"), Utils.clearRes("subgame/Tank_Show")
        }
        onShowGoldClick() {
            k.show(), G.clickEvent(this.pageName, "显示金币", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onShowGemClick() {
            k.show({
                isGem: !0
            }), G.clickEvent(this.pageName, "显示钻石", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onShowSignClick() {
            C.show(this), G.clickEvent(this.pageName, "签到", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        checkShowRestoreUAV() {
            if (GameData.currUAV > 0) {
                let e = GameData.currUAV;
                if (GameConfig.getUAVRestoreLeftTime(e) > 0) {
                    if (GameConfig.continueCancelRestoreUAVTimes <= 2) return S.show(e, () => {
                        this.startGame()
                    }), !0
                } else GameConfig.currFightUAV = e, GameData.uavGoToWar(e)
            }
            return !1
        }
        onStartClick() {
            GuideUtils.showStep == Model.GuideStep.StartGame && GuideUtils.destroy(), this.checkShowRestoreUAV() || T.show(() => {
                this.startGame()
            }), SoundManager.playSound(Model.AudioUrl.Click);
        }
        startGame() {
            GameConfig.startGameTime = Date.now(), this.gameUI.onStartGame(), this.close()
        }
        onUAVClick() {
            this.content.visible = this.mergeNode.visible = !1, this.tankTitle && (this.tankTitle.root.visible = !1), this.gameUI.hideTank(), L.show(this, () => {
                this.content.visible = this.mergeNode.visible = !0, this.tankTitle && (this.tankTitle.root.visible = !0), this.refreshLobbyTank(), this.showInterstitialAd()
            }), G.clickEvent(this.pageName, "坦克工厂", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onBuyClick() {
            GuideUtils.showStep == Model.GuideStep.Buy && (GuideUtils.destroy(), GuideUtils.showMergeTank(this.root.width / 2 - 30, 120, 270, 120)), this.buy(this.currBuyTank)
        }
        onShopClick() {
            this.tankShop.show(), G.clickEvent(this.pageName, "坦克商店", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onMoreGameClick() {
            G.isOPPO() ? AdManager.showGamePortalAd() : G.isAndroidOPPO() ? GA.PA.jumpLeisureSubject() : G.isQQ() ? AdManager.showAppBox() : G.isByteDance() && (console.log("showMoreGamesModal"), GA.PA.showMoreGamesModal({
                appLaunchOptions: [{
                    appId: G.appid
                }]
            }))
        }
        buy(e) {
            return !!this.mergeNode.buy(e) && (this.refreshBuyIcon(!0), this.refreshGoldLabel(), SoundManager.playSoundMultiple(Model.AudioUrl.Buy), !0)
        }
        showGetGoldAni() {
            this.refreshGoldLabel(), this.goldScaling || (this.goldScaling = !0, Laya.Tween.to(this.goldLabel, {
                scaleX: 1.5,
                scaleY: 1.5
            }, 200, null, Laya.Handler.create(this, () => {
                Laya.Tween.to(this.goldLabel, {
                    scaleX: 1,
                    scaleY: 1
                }, 200, null, Laya.Handler.create(this, () => {
                    this.goldScaling = !1
                }))
            })))
        }
        randomShowAirDrop(e, t, i) {
            let a = Math.max(GameData.unlockTankId - 5, GameConfig.TankMinID),
                s = Math.max(GameData.unlockTankId - 3, GameConfig.TankMinID),
                o = [];
            for (; t-- > 0;) o.push(ex.rand(a, s));
            this.mergeNode.showAirDropList(o, e, i)
        }
        randomAirDrop(e) {
            this.randomShowAirDrop(GameModel.AirdropType.Normal, 8, e)
        }
        randomFreeBox(e) {
            this.randomShowAirDrop(e, 1, !1)
        }
        showSellButton(e) {
            let t = GameConfig.getTankPrice(e.id);
            this.priceLabel.text = GA.formatNumber(t * (e.sell / 100)), this.iconTank.visible = !1, this.btnBuy.skin = "resources/lobby/btn_sell.png"
        }
        hideSellButton() {
            let e = GameConfig.getTankPrice(this.currBuyTank);
            this.priceLabel.text = GA.formatNumber(e), this.iconTank.visible = !0, this.btnBuy.skin = "resources/lobby/btn_buy.png"
        }
        containsSell(e, t) {
            return !!this.buyBtnRect && this.buyBtnRect.contains(e, t)
        }
        showRoleTank(e) {
            Laya.timer.clear(this, this.onTankRefresh);
            this.gameUI.showTank(e, !1, ex.v3(0, 0, -.4))
        }
        hideRoleTank() {
            this.gameUI.hideTank()
        }
        showInterstitialAd() {
            if (1 == ProjectConfig.AdConfig.InterstitialAdSwitch) {
                let e = Date.now();
                G.isWeChat() ? e - GameConfig.showInterstitialAdTime >= 4e4 && (GameConfig.showInterstitialAdTime = e, AdManager.showInterstitialAd()) : G.isNative() ? GA.PA.showInterstitialAd() : AdManager.showInterstitialAd()
            }
        }
    }
    class x extends Laya.Script3D {
        constructor() {
            super(...arguments), this.root = null, this.info = null, this.subpackage = null, this.baseNode = null, this.turretNode = null, this.screenNode = null, this.uavNode = null, this.currUAV = 0, this.isShowUAV = !1, this.directionAni = -1, this.startPosY = 0, this.propeller = null, this.tankMaterial = null, this.m_TouchBegan = !1, this.mMoved = !1, this.mLastPointX = 0
        }
        get position() {
            return this.root.transform.position
        }
        set position(e) {
            let t = this.position;
            e.cloneTo(t), this.root.transform.position = t, this.screenNode && (this.screenNode.transform.position = t)
        }
        onAwake() {
            console.log("LobbyTank onAwake");
            let e = "" + ex.formatNumber(this.info.level, 2);
            this.loadTurret(this.subpackage, e), this.loadYingzi(), 
            this.loadMaterial(), G.isOhayoMiniGame() || this.loadUIShow(), 
            this.loadUAV(), 29 == this.info.level && this.loadScreen(), 
            this.baseNode = this.owner.getChildAt(0), this.baseNode.meshRenderer.material = this.tankMaterial;
        }
        loadTurret(e, t) {
            let i = e + "/Tanke_Model/PaoTai/LayaScene_Muzzle_" + t + "/Conventional/" + t + ".lh";
            Laya.Sprite3D.load(i, Laya.Handler.create(this, e => {
                e && (this.owner.addChild(e), this.turretNode = e.getChildAt(0), this.turretNode.meshRenderer.material = this.tankMaterial)
            }))
        }
        loadYingzi() {
            Laya.Sprite3D.load("subgame/sprite3d/LayaScene_Yingzi/Conventional/Yingzi.lh", Laya.Handler.create(this, e => {
                e && (e.transform.position = ex.v3(0, .01, 0), this.owner.addChild(e))
            }))
        }
        loadUIShow() {
            let e = "Ef_UI_Show";
            this.info.level >= 17 && (e = `Ef_Tanke${this.info.level}_Show`);
            let t = "subgame/Tank_Show/LayaScene_" + e + "/Conventional/" + e + ".lh";
            Laya.Sprite3D.load(t, Laya.Handler.create(this, e => {
                e && (this.owner.addChild(e), Utils.changeParticleRenderMode(e))
            }))
        }
        loadScreen() {
            Laya.Sprite3D.load("subgame/Tank_Show/LayaScene_Screen/Conventional/Screen.lh", Laya.Handler.create(this, e => {
                e && !this.destroyed && (this.owner.parent.addChild(e), e.transform.position = this.root.transform.position, e.transform.rotate(ex.v3temp(0, -40, 0), !1, !1), this.screenNode = e, Utils.changeParticleRenderMode(e))
            }))
        }
        loadUAV() {
            if (this.currUAV > 0) {
                let e = "subgame/uav/Aerocraft/" + `Aerocraft${this.currUAV%2e3}` + ".lh";
                Laya.Sprite3D.load(e, Laya.Handler.create(this, e => {
                    if (e && !this.destroyed) {
                        console.log("UAV loaded.");
                        let t = e.clone();
                        this.owner.parent.addChild(t), 
                        t.transform.translate(ex.v3temp(-1.4 * Laya.stage.width / 1000, 1.6, 0), !1), 
                        t.transform.rotate(ex.v3temp(0, -30, 0), !1, !1), 
                        t.transform.localScale = ex.v3temp(.7, .7, .7), 
                        this.startPosY = t.transform.position.y, 
                        t.active = this.isShowUAV, this.uavNode = t, 
                        this.propeller = t.getChildAt(0).getChildByName("Aerocraft1_2"), 
                        Laya.timer.callLater(e, e.destroy)
                    }
                }))
            }
        }
        loadMaterial() {
            let e = 0,
                t = "subgame/materials/tank0" + (e = this.info.level <= 12 ? 1 : this.info.level <= 22 ? 2 : 3) + ".png";
            this.tankMaterial = new Laya.BlinnPhongMaterial, Laya.loader.load(t, Laya.Handler.create(this, e => {
                e && (this.tankMaterial.albedoTexture = Laya.Loader.getRes(t), 
                this.tankMaterial.albedoIntensity = 1.3, 
                this.tankMaterial.shininess = .3)
            }))
        }
        setShowUAV(e, t) {
            this.isShowUAV = e, this.uavNode && (this.uavNode.active = e), GameData.currUAV != this.currUAV && (this.uavNode && this.uavNode.destroy(), this.propeller && this.propeller.destroy(), this.currUAV = GameData.currUAV, t && this.loadUAV())
        }
        onUpdate() {
            if (!ex.isValidTimerDelta()) return;
            if (!this.m_TouchBegan) {
                let e = 10 * (Laya.timer.delta / 1e3);
                this.root.transform.rotate(ex.v3temp(0, e, 0), !1, !1)
            }
            let e = Laya.timer.delta / 1e3;
            this.propeller && this.propeller.transform.rotate(ex.v3temp(0, 20 * e, 0), !1, !0), this.uavNode && !this.uavNode.destroyed && (this.uavNode.transform.translate(ex.v3temp(0, .25 * this.directionAni * e, 0), !1), -1 == this.directionAni ? this.uavNode.transform.position.y < this.startPosY - .2 && (this.directionAni = 1) : 1 == this.directionAni && this.uavNode.transform.position.y > this.startPosY && (this.directionAni = -1))
        }
        touchStart(e, t) {
            e < Laya.stage.width / 2 && (this.m_TouchBegan = !0, this.mMoved = !1, this.mLastPointX = e)
        }
        touchMove(e, t) {
            if (this.m_TouchBegan) {
                let t = .5 * (e - this.mLastPointX);
                this.root.transform.rotate(ex.v3temp(0, t, 0), !0, !1), this.mLastPointX = e, this.mMoved = !0
            }
        }
        touchEnd() {
            if (this.m_TouchBegan && !this.mMoved) {
                let e = Laya.stage.mouseY;
                e >= 210 && e <= 510 && D.instance.onUAVClick()
            }
            this.m_TouchBegan = !1
        }
        clear() {
            console.log("clear lobby tank."), this.screenNode && this.screenNode.destroy(), this.uavNode && this.uavNode.destroy(), this.root.destroy()
        }
    }
    var I, E = Laya.Scene,
        B = Laya.ClassUtils.regClass;
    ! function(e) {
        ! function(e) {
            class t extends E {
                constructor() {
                    super()
                }
                createChildren() {
                    super.createChildren(), this.loadScene("scene/GameScene")
                }
            }
            e.GameSceneUI = t, B("ui.scene.GameSceneUI", t);
            class i extends E {
                constructor() {
                    super()
                }
                createChildren() {
                    super.createChildren(), this.loadScene("scene/LoadScene")
                }
            }
            e.LoadSceneUI = i, B("ui.scene.LoadSceneUI", i)
        }(e.scene || (e.scene = {}))
    }(I || (I = {}));
    class V extends Laya.Script3D {
        constructor() {
            super(), this.root = null, this.manager = null, this._followAtTarget = null, this.bCameraPreview = !1, this.previewEndCallback = null, this.previewPosition = ex.v3(), this.previewRotation = ex.v3(), this.defaultPos = ex.v3(), this.defaultRotation = ex.v3(), this.targetPos = ex.v3(), this.targetRotation = ex.v3(), this.lerpAmount = 0, V.instance = this
        }
        onAwake() {
            this.root = this.owner, this.root.transform.position.cloneTo(this.defaultPos), this.root.transform.rotationEuler.cloneTo(this.defaultRotation), this.defaultPos.cloneTo(this.targetPos), this.defaultRotation.cloneTo(this.targetRotation)
        }
        get position() {
            return this.root.transform.position
        }
        set position(e) {
            let t = this.position;
            e.cloneTo(t), e.cloneTo(this.targetPos), this.root.transform.position = t
        }
        get localRotationEuler() {
            return this.root.transform.localRotationEuler
        }
        set localRotationEuler(e) {
            let t = this.localRotationEuler;
            e.cloneTo(t), this.root.transform.localRotationEuler = t
        }
        get followAtTarget() {
            return this._followAtTarget
        }
        set followAtTarget(e) {
            this._followAtTarget = e
        }
        set orthographic(e) {
            this.root.orthographic = e
        }
        onLateUpdate() {
            ex.isValidTimerDelta() && (this.bCameraPreview ? this.followAtTarget && this.followAtTarget.transform && this.followPreviewCamera() : this.followAtTarget && this.followCamera())
        }
        followCamera() {
            let e = Laya.timer.delta / 1e3;
            if (this.manager && this.manager.isGameRunning() && this.root) {
                let t = this.root.transform.position;
                ex.pAddv3(this.followAtTarget.transform.position, this.defaultPos, t), this.targetPos.x = Laya.MathUtil.lerp(this.targetPos.x, t.x, e * this.lerpAmount), this.targetPos.z = Laya.MathUtil.lerp(this.targetPos.z, t.z, e * this.lerpAmount), this.root.transform.position = this.targetPos
            }
        }
        followPreviewCamera() {
            this.manager && this.manager.isGameReady() && (this.root.transform.position = this.previewPosition, this.root.transform.rotationEuler = this.previewRotation)
        }
        restorePosition() {
            GameModel.CameraDefaultPos.cloneTo(this.defaultPos), GameModel.CameraDefaultRotation.cloneTo(this.defaultRotation), this.position = this.defaultPos, this.localRotationEuler = this.defaultRotation, this.defaultPos.cloneTo(this.targetPos), this.defaultRotation.cloneTo(this.targetRotation), this.lerpAmount = 8, this.bCameraPreview = !1
        }
        startGameCameraFollow() {
            this.bCameraPreview = !1, GameModel.CameraDefaultPos.cloneTo(this.defaultPos), GameModel.CameraDefaultRotation.cloneTo(this.defaultRotation), this.position.cloneTo(this.targetPos), this.localRotationEuler.cloneTo(this.targetRotation), this.lerpAmount = 8
        }
        changeCamera(e, t, i) {
            e.cloneTo(this.defaultPos), t && t.cloneTo(this.defaultRotation), i && (this.lerpAmount = i)
        }
        showLobby() {
            console.log("camera changeCamera"), this.root.transform.position = GameModel.CameraLobbyPos, this.root.transform.rotationEuler = GameModel.CameraLobbyRotation
        }
        showPreview(e) {
            this.previewEndCallback = e, GameModel.CameraPreviewPos.cloneTo(this.defaultPos), GameModel.CameraPreviewRotation.cloneTo(this.defaultRotation), this.position = this.defaultPos, this.localRotationEuler = this.defaultRotation
        }
        startPreviewAnimation() {
            this.defaultPos.cloneTo(this.previewPosition), this.defaultRotation.cloneTo(this.previewRotation);
            let e = ex.pAddv3(this.followAtTarget.transform.position, GameModel.CameraDefaultPos, ex.v3temp()),
                t = ex.v3(GameModel.CameraDefaultRotation);
            Laya.Tween.to(this.previewPosition, {
                x: e.x,
                y: e.y,
                z: e.z
            }, 2e3, null, null, 1e3), Laya.Tween.to(this.previewRotation, {
                x: t.x,
                y: t.y,
                z: t.z
            }, 2e3, null, Laya.Handler.create(this, () => {
                this.startGameCameraFollow(), this.previewEndCallback && this.previewEndCallback()
            }), 1e3), this.bCameraPreview = !0
        }
        viewportProject(e, t) {
            this.root.viewport.project(e, this.root.projectionViewMatrix, t)
        }
    }
    V.instance = null;
    class U extends Laya.Script3D {
        constructor() {
            super(), this.root = null, this.manager = null, this.manager = V.instance.manager
        }
        get position() {
            return this.root.transform.position
        }
        set position(e) {
            let t = this.position;
            e.cloneTo(t), this.root.transform.position = t
        }
        setPosition(e) {
            this.position = e
        }
        onAwake() {
            this.root = this.owner
        }
        convertToVec2(e) {
            let t = ex.v4temp();
            return V.instance.viewportProject(e, t), ex.v2temp(t.x / Laya.stage.clientScaleX, t.y / Laya.stage.clientScaleY)
        }
    }
    class R extends U {
        constructor() {
            super(...arguments), this.tank = null, this.info = null, this.skillInfo = null, this.attackcdtime = 0, this.qiangKou = null, this.propeller = null, this.attackEffectMap = new Map, this.skillBuffMap = new Map, this.hitEffectValidTime = 0, this.skillXieTongZuoZhanSprite3D = null, this.state = GameModel.UAVState.Ready, this.currentPos = ex.v3(), this.moveEndPos = ex.v3(), this.tempVector3 = ex.v3()
        }
        get attackPoint() {
            return this.info.atk
        }
        get attackSpeed() {
            return this.info.atkspeed
        }
        get attackDistance() {
            return this.info.atkdistance
        }
        get isDouble() {
            switch (this.info.type) {
                case GameModel.UAVType.ZhiYaun:
                case GameModel.UAVType.LiangZi:
                case GameModel.UAVType.FuZhu:
                    return !0;
                default:
                    return this.fireSingle(), !1
            }
        }
        get shieldRatio() {
            for (let e of this.skillBuffMap.values())
                if (e.bufftype == GameModel.SkillBuffType.Shield && e.time > 0) return e.value;
            return 0
        }
        get qiangKou1Pos() {
            return ex.v3temp(this.qiangKou.transform.position)
        }
        get qiangKou2Pos() {
            if (this.isDouble) {
                let e = this.qiangKou,
                    t = e.transform.localPositionX;
                e.transform.translate(ex.v3temp(2 * -t, 0, 0), !0), e.transform.position.cloneTo(this.tempVector3);
                let i = this.tempVector3;
                return e.transform.translate(ex.v3temp(2 * t, 0, 0), !0), i
            }
            return null
        }
        get qiangKouCenterPos() {
            if (this.isDouble) {
                let e = this.qiangKou,
                    t = e.transform.localPositionX;
                e.transform.translate(ex.v3temp(-t, 0, 0), !0), e.transform.position.cloneTo(this.tempVector3);
                let i = this.tempVector3;
                return e.transform.translate(ex.v3temp(t, 0, 0), !0), i
            }
            return this.qiangKou1Pos
        }
        onAwake() {
            super.onAwake(), this.root.transform.localScale = ex.v3temp(1, 1, 1), this.skillInfo = GameConfig.getSkillInfo(this.info.skill), this.skillInfo && (this.skillInfo.lastusetime = 0), this.loadAllEffects();
            let e = this.root.getChildByName("GuaDian");
            this.qiangKou = e, this.propeller = this.root.getChildByName("Aerocraft1_2")
        }
        onStart() {
            this.state = GameModel.UAVState.Move, this.position.cloneTo(this.currentPos)
        }
        loadAllEffects() {
            let e = [];
            [GameModel.Sprite3DType.Ef_QiangKou].forEach(t => {
                let i = "subgame/uav/Effect/LayaScene_" + t + "/Conventional/" + t + ".lh";
                e.push({
                    url: i,
                    alias: t
                })
            });
            if (this.skillInfo) {
                let t = `Aerocraft${this.info.type%2e3}`,
                    i = [];
                this.info.type != GameModel.UAVType.HongZha && i.push(GameModel.Sprite3DType.Ef_Skill_tanke), i.forEach(i => {
                    let a = "subgame/uav/Skill/" + t + "/LayaScene_" + i + "/Conventional/" + i + ".lh";
                    e.push({
                        url: a,
                        alias: i
                    })
                })
            }
            var t = this;
            let i = function(a) {
                a < e.length && Laya.Sprite3D.load(e[a].url, Laya.Handler.create(t, s => {
                    var o;
                    if (s) {
                        let n = s.clone();
                        n.active = !1;
                        let r = e[a].alias,
                            l = t.root;
                        if (r == GameModel.Sprite3DType.Ef_Skill_tanke && (l = t.manager.root), l.addChild(n), t.attackEffectMap.set(r, n), Utils.changeParticleRenderMode(n), (null === (o = t.skillInfo) || void 0 === o ? void 0 : o.type) == GameModel.SkillType.XieTongZuoZhan && r == GameModel.Sprite3DType.Ef_Skill_tanke && (t.skillXieTongZuoZhanSprite3D = n, t.showSkillTankEffect()), t.isDouble && r == GameModel.Sprite3DType.Ef_QiangKou) {
                            let e = s.clone();
                            e.active = !1, e.transform.localPosition = ex.v3temp();
                            let i = GameModel.Sprite3DType.Ef_QiangKou2;
                            t.root.addChild(e), t.attackEffectMap.set(i, e), Utils.changeParticleRenderMode(e)
                        }
                        i(++a), Laya.timer.callLater(s, s.destroy)
                    } else console.error("load effect error")
                }))
            };
            i(0)
        }
        showFireEffect(e, t, i) {
            let a = this.attackEffectMap.get(e);
            a && (a.active || (a.active = !0, Utils.playParticle(a)), t && (a.transform.position = t), i > 0 && (this.hitEffectValidTime = i))
        }
        hideFireEffect(e) {
            let t = this.attackEffectMap.get(e);
            t && t.active && (t.active = !1, Utils.stopParticle(t))
        }
        setSkillEffectPosition(e) {
            let t = this.attackEffectMap.get(GameModel.Sprite3DType.Ef_Skill_tanke);
            t && (t.transform.position = e)
        }
        randomHurt() {
            let e = this.attackPoint;
            return ex.rand(1, 100) <= this.info.critical ? {
                hurt: 2 * e,
                double: !0
            } : {
                hurt: e,
                double: !1
            }
        }
        randomSkillHurt() {
            return this.skillInfo ? this.skillInfo.damage : 0
        }
        getAttackTarget() {
            let e = this.tank.getAttackLockTarget();
            return e && !e.isDie() && ex.getVec2Distance(e.position, this.tank.position) < this.tank.attackDistance ? e : null
        }
        onUpdate() {
            if (ex.isValidTimerDelta() && this.manager.isGameRunning()) {
                let e = Laya.timer.delta / 1e3;
                this.isMoving() ? (this.selfTranslate(e), this.attack()) : this.isAttack() && this.attack(), this.RotateToPropeller(e), this.RotateTo(), this.countDown()
            }
        }
        countDown() {
            let e = Laya.timer.delta;
            this.attackcdtime > 0 && (this.attackcdtime -= e), this.hitEffectValidTime > 0 && (this.hitEffectValidTime -= e, this.hitEffectValidTime <= 0 && (this.hideFireEffect(GameModel.Sprite3DType.Ef_QiangKou), this.hideFireEffect(GameModel.Sprite3DType.Ef_QiangKou2)));
            for (let t of this.skillBuffMap.values()) t.time > 0 && (t.time -= e, t.time <= 0 ? (t.value = 0, this.hideFireEffect(GameModel.Sprite3DType.Ef_Skill_tanke)) : this.tank.isDie() || (t.skilltype == GameModel.SkillType.ZhuangJiaXiuFu ? (this.tank.recoveryBlood(t.value, e), this.setSkillEffectPosition(this.tank.position)) : t.skilltype == GameModel.SkillType.LiangZiLiChang ? this.setSkillEffectPosition(this.tank.position) : t.skilltype == GameModel.SkillType.XiangWeiZhuanYi && this.setSkillEffectPosition(this.tank.position)));
            this.skillXieTongZuoZhanSprite3D && (this.skillXieTongZuoZhanSprite3D.transform.position = this.tank.position)
        }
        selfTranslate(e) {
            let t = this.tank.position,
                i = 2 * GameModel.TankWidth,
                a = this.getAttackTarget();
            a && (t = a.position, i = 0);
            let s = ex.pSubv3(t, this.position, ex.v3temp());
            Laya.Vector3.normalize(s, s);
            let o = ex.getVec2Distance(t, this.position);
            if (o > i + 1.5) {
                let t = GameModel.UAV_SPEED * e,
                    i = this.position;
                i.x += s.x * t, i.z += s.z * t, this.position = i, this.currentPos.x = i.x, this.currentPos.z = i.z
            } else a || o > i && (this.moveEndPos.x = t.x + s.x * i, this.moveEndPos.z = t.z + s.z * i, this.currentPos.x = Laya.MathUtil.lerp(this.currentPos.x, this.moveEndPos.x, 1 * e), this.currentPos.z = Laya.MathUtil.lerp(this.currentPos.z, this.moveEndPos.z, 1 * e), this.position = this.currentPos)
        }
        RotateToPropeller(e) {
            this.propeller && this.propeller.transform.rotate(ex.v3temp(0, 20 * e, 0), !1, !0)
        }
        RotateTo(e) {
            let t = null;
            if (e) t = e.position;
            else {
                let e = this.getAttackTarget();
                t = e ? e.position : this.tank.position
            }
            let i = ex.pSubv3(t, this.position, ex.v3temp());
            Laya.Vector3.normalize(i, i);
            let a = -(ex.pToAngle(ex.v2temp(i.x, i.z)) + Math.PI / 2);
            this.root.transform.localRotationEulerY = ex.convertToRotate(a) + 180
        }
        attack() {
            let e = this.getAttackTarget();
            if (e) {
                let t = ex.pDistancev3(this.position, e.position),
                    i = this.attackDistance;
                t <= (i = this.isAttack() ? i + 1.5 : i) ? (this.isAttack() || this.startAttack(), this.checkFire()) : this.moveTo()
            } else this.stopAttack()
        }
        moveTo() {
            this.isMoving() || this.startMove()
        }
        startMove() {
            this.state = GameModel.UAVState.Move
        }
        startAttack() {
            this.state = GameModel.UAVState.Attack
        }
        stopAttack() {
            this.state = GameModel.UAVState.Move
        }
        checkFire() {
            this.fire()
        }
        fire() {
            if (this.attackcdtime <= 0 && (this.attackcdtime = this.attackSpeed, this.isDouble ? this.fireDouble() : this.fireSingle(), Utils.checkInTheScreen(this.convertToVec2(this.position)))) {
                let e = "resources/music/shot1.mp3";
                SoundManager.playSound(e);
                let t = this.qiangKou1Pos;
                this.showFireEffect(GameModel.Sprite3DType.Ef_QiangKou, t, 300)
            }
            return !1
        }
        fireSingle(e) {
            let t = this.root.transform.rotationEuler.y;
            e = null != e ? e : this.qiangKou1Pos;
            let i = this.manager.createUAVBullet(e);
            return i.shot(this, this.getAttackTarget(), t), i
        }
        fireDouble() {
            if (this.fireSingle(), this.fireSingle(this.qiangKou2Pos), Utils.checkInTheScreen(this.convertToVec2(this.position))) {
                let e = this.qiangKou2Pos;
                this.showFireEffect(GameModel.Sprite3DType.Ef_QiangKou2, e, 300)
            }
        }
        fireSkill(e) {
            this.attackcdtime = 1.5 * this.attackSpeed, this.RotateTo(this.tank);
            let t = this.root.transform.rotationEuler.y,
                i = this.qiangKouCenterPos,
                a = this.manager.createUAVBullet(i, e);
            return a.shot(this, this.tank, t), a
        }
        fireSkillRocket(e) {
            this.attackcdtime = 1.5 * this.attackSpeed;
            let t = this.getAttackTarget(),
                i = this.root.transform.rotationEuler.y,
                a = this.qiangKouCenterPos,
                s = this.manager.createUAVBullet(a, e);
            return s.shot(this, t, i), s
        }
        isReady() {
            return this.state == GameModel.UAVState.Ready
        }
        isMoving() {
            return this.state == GameModel.UAVState.Move
        }
        isAttack() {
            return this.state == GameModel.UAVState.Attack
        }
        kill(e) {
            this.tank.kill(e)
        }
        useSkill(e) {
            return e.type == GameModel.SkillType.ZhuangJiaXiuFu ? (this.skillBuffMap.set(e.type, {
                skilltype: e.type,
                bufftype: GameModel.SkillBuffType.RecoveryBlood,
                time: e.time,
                value: e.hpreply
            }), this.fireSkill(e.type), !0) : e.type == GameModel.SkillType.LiangZiLiChang ? (this.skillBuffMap.set(e.type, {
                skilltype: e.type,
                bufftype: GameModel.SkillBuffType.Shield,
                time: e.time,
                value: e.shield
            }), this.fireSkill(e.type), !0) : e.type == GameModel.SkillType.XiangWeiZhuanYi ? (this.skillBuffMap.set(e.type, {
                skilltype: e.type,
                bufftype: GameModel.SkillBuffType.Invincible,
                time: e.time,
                value: 0
            }), this.showSkillTankEffect(), !0) : e.type == GameModel.SkillType.QuYuHongZha && (this.fireSkillRocket(e.type), !0)
        }
        showSkillTankEffect() {
            this.showFireEffect(GameModel.Sprite3DType.Ef_Skill_tanke)
        }
        clear() {
            this.attackEffectMap.forEach(e => {
                e.destroy()
            }), this.root.destroy()
        }
    }
    class _ extends U {
        constructor() {
            super(...arguments), this.tankId = 0, this.nickname = null, this.avatar = null, this.m_info = null, this.mHealthPoint = 0, this.attackRatio = 0, this.hpRatio = 0, this.bulletCount = 0, this.attackLockTarget = null, this.attackEffectMap = new Map, this.state = GameModel.TankState.Ready, this.mBullet = null, this.attackcdtime = 0, this.bulletLoadTime = 0, this.frozenValidTime = 0, this.shieldValidTime = 0, this.debuffValidTime = {
                frozen: 0,
                electromagnetic: 0
            }, this.bloodSubTips = {
                value: 0,
                time: 0
            }, this.invincibleTimes = 0, this.miniNode = null, this.infoNode = null, this.bloodProgressBar = null, this.loadBulletSpine = null, this.bulletTimeLabel = null, this.baseNode = null, this.turretNode = null, this.currUAV = null, this.bRestoreTurretRotationAnimation = !1, this.qiangKou = null, this.selectionMask = null, this.attackLock = null, this.shieldSprite3D = null, this._blockPos = ex.v2(), this.forward = ex.v3(), this.velocity = ex.v3(), this.bHitAniShown = !1, this.hitScale = ex.v3(1, 1, 1)
        }
        get isRobot() {
            return !1
        }
        get blockPos() {
            let e = this._blockPos,
                t = this.position;
            return e.x = MapManager.convertBlockPos(t.x), e.y = MapManager.convertBlockPos(t.z), this._blockPos
        }
        get info() {
            return this.m_info
        }
        get moveSpeed() {
            return this.m_info.move
        }
        get attackSpeed() {
            return this.m_info.atkspeed
        }
        get attackPoint() {
            let e = this.attackRatio;
            return this.m_info.atk * (1 + e / 100)
        }
        get attackDistance() {
            return this.m_info.atkdistance
        }
        get leftHpRation() {
            return this.mHealthPoint / this.fullHealthPoint
        }
        get fullHealthPoint() {
            let e = this.hpRatio;
            return this.m_info.hp * (1 + e / 100)
        }
        get isLowerHP() {
            return Math.round(100 * this.leftHpRation) <= 20
        }
        get isBeFrozen() {
            return this.frozenValidTime > 0
        }
        get bulletType() {
            return this.m_info.type <= GameModel.TankType.Consecutive ? GameModel.BulletType.Normal : this.m_info.type
        }
        get shieldRatio() {
            return this.currUAV ? this.currUAV.shieldRatio : 0
        }
        get isPiercingAttack() {
            switch (this.bulletType) {
                case GameModel.BulletType.Flame:
                case GameModel.BulletType.Electromagnetic:
                case GameModel.BulletType.Laser:
                    return !0
            }
            return !1
        }
        get isFlame() {
            return this.m_info && this.m_info.type == GameModel.TankType.Flame
        }
        get isElectromagnetic() {
            return this.m_info && this.m_info.type == GameModel.TankType.Electromagnetic
        }
        get isLaser() {
            return this.m_info && this.m_info.type == GameModel.TankType.Laser
        }
        get isFrozen() {
            return this.m_info && this.m_info.type == GameModel.TankType.Frozen
        }
        get isInvincible() {
            if (this.currUAV)
                for (let e of this.currUAV.skillBuffMap.values())
                    if (e.bufftype == GameModel.SkillBuffType.Invincible && e.time > 0) return !0;
            return this.shieldValidTime > 0
        }
        onAwake() {
            super.onAwake(), this.initSprite(), this.loadAllEffects(), this.craeteColliderBoxShape();
            let e = this.manager.createTankShadow();
            if (e && (e.transform.position = ex.v3(0, .01, 0), this.root.addChild(e)), this.currUAV) {
                let e = ex.v3temp(this.position);
                e.x += 2 * GameModel.TankWidth, e.y = 2, this.currUAV.position = e
            }
            this.isRobot || (this.nickname = "You", this.avatar = "resources/match/icon_avatar.png", this.loadBulletAni(), this.createSelectionMask(), this.createAttackLock(), this.createShield())
        }
        craeteColliderBoxShape() {
            let e = new Laya.BoxColliderShape(1.6, 3, 2.3),
                t = this.root.addComponent(Laya.PhysicsCollider);
            t.collisionGroup = GameModel.CollisionGroupTank, t.colliderShape = e, t.isTrigger = !0
        }
        createSelectionMask() {
            Laya.Sprite3D.load("subgame/sprite3d/LayaScene_AttackRange/Conventional/AttackRange.lh", Laya.Handler.create(this, e => {
                if (e) {
                    this.root.addChild(e), e.active = !1, this.selectionMask = e;
                    let t = 2 * this.attackDistance / 15;
                    this.selectionMask.transform.localScale = ex.v3temp(t, 1, t)
                }
            }))
        }
        createAttackLock() {
            Laya.Sprite3D.load("subgame/sprite3d/LayaScene_Locking/Conventional/Locking.lh", Laya.Handler.create(this, e => {
                e && (e.transform.translate(ex.v3temp(0, .1, 0), !1), this.root.parent.addChild(e), e.active = !1, this.attackLock = e)
            }))
        }
        createShield() {
            Laya.Sprite3D.load("subgame/sprite3d/LayaScene_Ef_BaoHu/Conventional/Ef_BaoHu.lh", Laya.Handler.create(this, e => {
                e && (this.root.addChild(e), this.shieldSprite3D = e, Utils.playParticle(e), this.shieldValidTime <= 0 && (this.shieldSprite3D.active = !1))
            }))
        }
        addTurret(e) {
            this.root.addChild(e), this.baseNode = this.root, this.turretNode = e, this.qiangKou = this.turretNode.getChildAt(0)
        }
        setUAV(e, t) {
            if (this.currUAV = e.addComponent(R), this.currUAV.tank = this, this.currUAV.info = t, this.manager.root.addChild(e), t.skill > 0) {
                let e = GameConfig.getSkillInfo(t.skill);
                this.attackRatio += e.atkadd, this.hpRatio += e.hpadd, e.type == GameModel.SkillType.XiangWeiZhuanYi && (this.invincibleTimes = 1)
            }
        }
        initialize() {
            this.shieldValidTime = GameConfig.GameConf.shield, this.m_info = GameConfig.getTankInfo(this.tankId);
            let e = this.manager.getTankMaterial(this.info.level);
            e && (this.baseNode.meshRenderer.material = e, this.turretNode.meshRenderer.material = e), this.refreshMiniMapPostion(), this.fullBullet(), this.mHealthPoint = this.fullHealthPoint
        }
        initSprite() {
            let e = this.isRobot ? "enemy" : "myself",
                t = this.manager.gameUI,
                i = new Laya.Sprite;
            i.pivot(8, 8), i.loadImage("resources/game/dot_" + e + ".png"), t.miniMap.addChild(i), this.miniNode = i;
            let a = new Laya.Sprite;
            a.visible = !1, this.manager.root2d.addChild(a), this.infoNode = a, this.refreshInfoNodePosition();
            let s = "resources/game/progressbar_" + e + ".png";
            this.bloodProgressBar = new Laya.ProgressBar(s), this.bloodProgressBar.anchorX = .5, this.bloodProgressBar.value = 1, this.bloodProgressBar.pos(0, -30), this.infoNode.addChild(this.bloodProgressBar);
            let o = new Laya.Image(s);
            o.anchorX = this.bloodProgressBar.anchorX, o.pos(0, this.bloodProgressBar.y), this.infoNode.addChild(o)
        }
        loadBulletAni() {
            let e = new Laya.Skeleton;
            e.load("resources/spine/loadbullet/skeleton.sk", Laya.Handler.create(this, () => {
                e.pos(Laya.stage.width / 2, Laya.stage.height / 2), this.manager.root2d.addChild(e), e.play(0, !1), e.player.on(Laya.Event.STOPPED, null, () => {
                    console.log("STOPPED"), this.loadBulletSpine.visible = !1
                }), e.visible = !1, console.log("load bullet");
                let t = new Laya.Label;
                t.anchorX = t.anchorY = .5, t.size(100, 25), t.pos(0, 55), t.align = "center", t.font = GameModel.WHITE_GOLD, e.addChild(t), this.bulletTimeLabel = t
            })), this.loadBulletSpine = e
        }
        loadAllEffects() {
            let e = this.bulletType,
                t = "Tanke_" + ex.formatNumber(e, 2),
                i = [GameModel.Sprite3DType.Ef_QiangKou],
                a = [];
            i.forEach(e => {
                let i = "subgame/Tank_Effect/" + t + "/LayaScene_" + e + "/Conventional/" + e + ".lh";
                a.push({
                    url: i,
                    alias: e
                })
            }), this.isFrozen && a.push({
                url: "subgame/sprite3d/LayaScene_Ef_BingDong/Conventional/Ef_BingDong.lh",
                alias: GameModel.Sprite3DType.Ef_Frozen
            }), this.isElectromagnetic && a.push({
                url: "subgame/sprite3d/LayaScene_Ef_LightingHit/Conventional/Ef_LightingHit.lh",
                alias: GameModel.Sprite3DType.Ef_Electromagnetic
            });
            var s = this;
            let o = function(e) {
                if (e < a.length) {
                    if (s.attackEffectMap.get(a[e].alias)) return void o(++e);
                    Laya.Sprite3D.load(a[e].url, Laya.Handler.create(s, t => {
                        if (t) {
                            let i = t.clone();
                            i.active = !1;
                            let n = null;
                            a[e].alias == GameModel.Sprite3DType.Ef_QiangKou ? (i.transform.localPosition = ex.v3temp(), n = s.root) : (i.transform.position = ex.v3temp(0, 0, 0), n = s.manager.root), n.addChild(i), s.attackEffectMap.set(a[e].alias, i), Utils.changeParticleRenderMode(i), o(++e), Laya.timer.callLater(t, t.destroy)
                        } else console.error("load effect error")
                    }))
                }
            };
            o(0)
        }
        hideInfoNode() {
            this.infoNode && (this.infoNode.visible = this.infoNode.active = !1)
        }
        refreshBloodProgress() {
            this.bloodProgressBar && Laya.timer.callLater(this, this.refreshBloodProgressCallLater)
        }
        refreshBloodProgressCallLater() {
            this.bloodProgressBar && (this.bloodProgressBar.value = this.mHealthPoint / this.fullHealthPoint)
        }
        recoveryHealthPoint(e) {
            let t = this.mHealthPoint + e;
            t > this.fullHealthPoint && (t = this.fullHealthPoint), this.mHealthPoint = t, this.refreshBloodProgress()
        }
        refreshInfoNodePosition() {
            if (this.infoNode)
                if (this.infoNode.visible) {
                    let e = this.convertToVec2(this.position);
                    e.y = e.y - 70, this.infoNode.pos(e.x, e.y);
                    let t = this.infoNode.x,
                        i = this.infoNode.y;
                    t >= 0 && t <= Laya.stage.width && i >= 0 && i <= Laya.stage.height ? this.infoNode.visible = this.infoNode.active = !0 : this.infoNode.visible = this.infoNode.active = !1
                } else this.manager.isGameRunning() && (this.infoNode.visible = !0, this.refreshInfoNodePosition())
        }
        refreshAttackLockPosition() {
            if (this.attackLock) {
                let e = this.attackLockTarget;
                if (e && !e.isDie()) {
                    this.attackLock.active = !0;
                    let t = this.attackLock.transform.position,
                        i = e.position;
                    t.x = i.x, t.z = i.z, this.attackLock.transform.position = t
                } else this.attackLock.active = !1
            }
        }
        showLoadBulletAni(e) {
            this.loadBulletSpine.visible = !0, this.loadBulletSpine.playbackRate(40 / 30 * 1e3 / e), this.loadBulletSpine.play(0, !1)
        }
        refreshBulletCdTime() {
            this.bulletTimeLabel.text = (this.bulletLoadTime / 1e3).toFixed(1) + "c"
        }
        showFireEffect(e, t) {
            let i = this.attackEffectMap.get(e);
            i && (i.active || (i.active = !0, Utils.playParticle(i)), t && (i.transform.position = t))
        }
        hideFireEffect(e) {
            let t = this.attackEffectMap.get(e);
            t && t.active && (t.active = !1, Utils.stopParticle(t))
        }
        setAttackLockTarget(e) {
            this.attackLockTarget = e
        }
        getAttackLockTarget() {
            return this.attackLockTarget
        }
        getHealthPoint() {
            return this.mHealthPoint
        }
        getQiangKouPosition() {
            return this.qiangKou.transform.position
        }
        randomHurt() {
            let e = this.attackPoint;
            return ex.rand(1, 100) <= this.m_info.critical ? {
                hurt: 2 * e,
                double: !0
            } : {
                hurt: e,
                double: !1
            }
        }
        subBullet() {
            return this.bulletCount > 0 && (this.bulletCount--, this.isRobot || this.manager.refreshLeftBullet(this.bulletCount), !0)
        }
        hasBullet() {
            return this.bulletType > 0
        }
        fullBullet() {
            this.bulletCount = this.m_info.bullet, this.isRobot || this.manager.refreshLeftBullet(this.bulletCount)
        }
        checkFrozenAndGetTime() {
            return this.info.debuff && ex.rand(1, 100) <= this.info.debuff.percent ? this.info.debuff.continued : 0
        }
        showFrozenEffect(e, t, i) {
            this.showFireEffect(e, t), e == GameModel.Sprite3DType.Ef_Frozen ? this.debuffValidTime.frozen = i : e == GameModel.Sprite3DType.Ef_Electromagnetic && (this.debuffValidTime.electromagnetic = i)
        }
        recoveryBlood(e, t) {
            let i = e / 100 / 1e3 * t,
                a = this.fullHealthPoint * i;
            this.recoveryHealthPoint(a)
        }
        onUpdate() {
            if (ex.isValidTimerDelta() && this.manager.isGameRunning()) {
                let e = Laya.timer.delta / 1e3;
                this.isRobot || (this.isMoving() && !this.isBeFrozen && this.selfTranslate(this.moveSpeed * e), this.findAttackTarget()), this.isDie() || (this.isBeFrozen || this.RotateTurret(e), this.countDown(), this.refreshMiniMapPostion())
            }
        }
        countDown() {
            let e = Laya.timer.delta;
            if (this.shieldValidTime > 0 && (this.shieldValidTime -= e, this.shieldValidTime <= 0 && this.shieldSprite3D && (this.shieldSprite3D.active = !1)), this.attackcdtime > 0 && (this.attackcdtime -= e), this.frozenValidTime > 0 && (this.frozenValidTime -= e), this.debuffValidTime.frozen > 0 && (this.debuffValidTime.frozen -= e, this.debuffValidTime.frozen <= 0 && this.hideFireEffect(GameModel.Sprite3DType.Ef_Frozen)), this.debuffValidTime.electromagnetic > 0 && (this.debuffValidTime.electromagnetic -= e, this.debuffValidTime.electromagnetic <= 0 && this.hideFireEffect(GameModel.Sprite3DType.Ef_Electromagnetic)), this.bloodSubTips.time > 0 && (this.bloodSubTips.time -= e, this.bloodSubTips.time <= 0 && this.bloodSubTips.value > 0)) {
                let e = this.convertToVec2(this.position);
                e.y -= 100, this.manager.showBloodTipsLabel(Math.ceil(this.bloodSubTips.value), !1, e), this.bloodSubTips.value = 0
            }
            this.bulletLoadTime > 0 ? (this.bulletLoadTime -= e, 
            this.bulletLoadTime <= 0 ? this.fullBullet() : this.isRobot || this.refreshBulletCdTime()) : this.bulletCount <= 0 &&
            (this.bulletLoadTime = this.m_info.loading, this.isRobot || 
            this.showLoadBulletAni(this.bulletLoadTime)), this.isRobot ? this.refreshInfoNodePosition() : (this.manager.isGameRunning() && !this.infoNode.visible && this.refreshInfoNodePosition(), this.refreshAttackLockPosition()), this.bHitAniShown && (this.root.transform.localScale = this.hitScale)
        }
        selfTranslate(e) {
            this.root.transform.getForward(this.forward), ex.pMultv3(this.forward, -1, this.forward), ex.pMultv3(this.forward, e, this.velocity);
            let t = this.position,
                i = GameModel.HalfTankWidth;
            if (0 != this.velocity.x) {
                let e = this.velocity.x > 0 ? 1 : -1;
                this.manager.raycastWall(this.position, ex.v2temp(this.velocity.x + e * i, 0)) && (this.velocity.x = 0)
            }
            if (0 != this.velocity.z) {
                let e = this.velocity.z > 0 ? 1 : -1;
                this.manager.raycastWall(this.position, ex.v2temp(0, this.velocity.z + e * i)) && (this.velocity.z = 0)
            }
            t.x += this.velocity.x, t.z += this.velocity.z, this.position = t
        }
        findAttackTarget() {
            if (this.hasAttackTarget()) {
                let e = this.attackDistance;
                ex.pDistancev3(this.attackLockTarget.position, this.position) > e && this.setAttackLockTarget(null)
            } else {
                let e = this.manager.findNearbyAttackTarget(this);
                this.setAttackLockTarget(e)
            }
        }
        RotateTurret(e) {
            if (this.hasAttackTarget()) {
                let e = ex.pSubv3(this.attackLockTarget.position, this.position, ex.v3temp()),
                    t = ex.v3ToV2(e, ex.v2temp()),
                    i = -(ex.pToAngle(t) + Math.PI / 2),
                    a = this.turretNode.transform.rotationEuler;
                a.y = ex.convertToRotate(i) + 180, this.turretNode.transform.rotationEuler = a, this.bRestoreTurretRotationAnimation = !0
            } else {
                let t = this.turretNode.transform.rotationEuler,
                    i = this.root.transform.rotationEuler.y;
                this.bRestoreTurretRotationAnimation ? (t.y = Laya.MathUtil.lerp(t.y, i, 8 * e), Math.abs(i - t.y) <= 5 && (this.bRestoreTurretRotationAnimation = !1)) : t.y = i, this.turretNode.transform.rotationEuler = t
            }
        }
        refreshMiniMapPostion() {
            if (this.miniNode) {
                let e = this.manager.gameUI.miniMap,
                    t = this.position,
                    i = (t.x + GameModel.MapWidth / 2) / GameModel.MapWidth,
                    a = (t.z + GameModel.MapWidth / 2) / GameModel.MapWidth;
                this.miniNode.pos(i * e.width, a * e.height)
            }
        }
        startMove() {
            this.state = GameModel.TankState.Move
        }
        startAttack() {
            this.state = GameModel.TankState.Attack
        }
        hasAttackTarget() {
            return this.attackLockTarget && !this.attackLockTarget.isDie()
        }
        isReady() {
            return this.state == GameModel.TankState.Ready
        }
        isMoving() {
            return this.state == GameModel.TankState.Move
        }
        isAttack() {
            return this.state == GameModel.TankState.Attack
        }
        isDie() {
            return this.state == GameModel.TankState.Death
        }
        onDeath() {
            this.state = GameModel.TankState.Death, this.root.active = !1, this.mBullet && this.stopFire(!0), this.isRobot ? (this.manager.hasRobot() || this.manager.checkGameOver(), this.miniNode && (this.miniNode.destroy(), this.miniNode = null), this.clear()) : this.manager.checkGameOver()
        }
        onBomb(e) {
            e && Utils.checkInTheScreen(this.convertToVec2(this.position)) && (e.isLaser ? this.manager.showDeathEffect(GameModel.BulletType.Normal, this.position) : this.manager.showDeathEffect(e.bulletType, this.position), SoundManager.playSound(Model.AudioUrl.Bomb), G.vibrateShort())
        }
        kill(e) {
            this.manager.showGameTips(this.nickname, this.avatar, e.avatar), this.isRobot || RecorderManager.recordClipTime()
        }
        beFrozen(e) {
            this.frozenValidTime = e
        }
        fire() {
            if (this.bulletCount > 0 && this.attackcdtime <= 0 && !this.isBeFrozen) {
                this.subBullet(), this.attackcdtime = this.attackSpeed;
                let e = !0;
                switch (this.m_info.type) {
                    case GameModel.TankType.Double:
                        this.fireDouble();
                        break;
                    case GameModel.TankType.Consecutive:
                        this.fireConsecutive();
                        break;
                    case GameModel.TankType.Multiple:
                        this.fireMultiple();
                        break;
                    case GameModel.TankType.Flame:
                        this.fireFlame(), e = !1;
                        break;
                    default:
                        this.fireSingle()
                }
                if (Utils.checkInTheScreen(this.convertToVec2(this.position))) {
                    let t = `resources/music/shot${this.bulletType}.mp3`;
                    if (SoundManager.playSound(t), e) {
                        let e = this.qiangKou.transform.position;
                        this.showFireEffect(GameModel.Sprite3DType.Ef_QiangKou, e)
                    }
                }
                return !0
            }
            return !1
        }
        fireSingle(e) {
            e = null != e ? e : this.turretNode.transform.rotationEuler.y;
            let t = this.qiangKou.transform.position,
                i = this.manager.createBullet(t, this.bulletType);
            return i.shot(this, this.attackLockTarget, e), i
        }
        fireDouble() {
            this.qiangKou.transform.translate(ex.v3temp(.2, 0, 0), !0), this.fireSingle(), this.qiangKou.transform.translate(ex.v3temp(-.4, 0, 0), !0), this.fireSingle(), this.qiangKou.transform.translate(ex.v3temp(.2, 0, 0), !0)
        }
        fireConsecutive() {
            this.fireConsecutiveCall(0)
        }
        fireConsecutiveCall(e) {
            this.fireSingle(), e < 2 && Laya.timer.once(100, this, this.fireConsecutiveCall, [++e])
        }
        fireMultiple() {
            let e = this.turretNode.transform.rotationEuler.y;
            this.fireSingle(e), this.fireSingle(e - 15), this.fireSingle(e + 15)
        }
        fireFlame() {
            this.mBullet && !this.mBullet.isDie() ? this.mBullet.refire() : this.mBullet = this.fireSingle()
        }
        stopFire(e = !1) {
            this.mBullet && this.mBullet.stopFire(e) && (this.mBullet = null), this.isDie() || this.hideFireEffect(GameModel.Sprite3DType.Ef_QiangKou)
        }
        onBeAttacked(e) {}
        subtractBlood(e, t, i) {
            if (this.manager.isGameEnd()) return !1;
            if (this.isInvincible) return !1;
            let a = this.shieldRatio;
            if (a > 0 && (e *= 1 - a / 100), this.mHealthPoint - e <= 0 && this.invincibleTimes > 0) return this.invincibleTimes = 0, this.currUAV && this.currUAV.skillInfo && this.currUAV.useSkill(this.currUAV.skillInfo), !1;
            if (this.mHealthPoint -= e, this.mHealthPoint < 0 && (this.mHealthPoint = 0), this.refreshBloodProgress(), i)
                if (i.isFlame) this.bloodSubTips.time <= 0 && (this.bloodSubTips.time = 1e3), this.bloodSubTips.value += e;
                else {
                    let i = this.convertToVec2(this.position);
                    i.y -= 100, this.manager.showBloodTipsLabel(e, t, i)
                } return this.mHealthPoint <= 0 ? (this.hideInfoNode(), this.isDie() || (this.onBomb(i), this.onDeath()), !0) : (this.showHitAni(), this.onBeAttacked(i), !1)
        }
        showHitAni() {
            if (!this.bHitAniShown) {
                this.bHitAniShown = !0;
                let e = 1.1;
                Laya.Tween.to(this.hitScale, {
                    x: e,
                    z: e
                }, 50, null, Laya.Handler.create(this, () => {
                    Laya.Tween.to(this.hitScale, {
                        x: 1,
                        z: 1
                    }, 50, null, Laya.Handler.create(this, () => {
                        this.bHitAniShown = !1
                    }))
                }))
            }
        }
        changeDirection(e) {
            if (!this.isDie() && !this.isBeFrozen) {
                let t = -(ex.pToAngle(e) + Math.PI / 2);
                this.root.transform.localRotationEulerY = ex.convertToRotate(t) + 180, this.startMove(), this.selectionMask && (this.selectionMask.active = !0)
            }
        }
        stopMove() {
            this.state = GameModel.TankState.Ready, this.selectionMask && (this.selectionMask.active = !1)
        }
        useSkill(e) {
            return !this.manager.isGameEnd() && (!!this.currUAV && this.currUAV.useSkill(e))
        }
        revive() {
            this.root.active = !0, this.mHealthPoint = this.fullHealthPoint, this.refreshBloodProgress(), this.state = GameModel.TankState.Ready, this.shieldValidTime = GameConfig.GameConf.shield, this.shieldSprite3D && (this.shieldSprite3D.active = !0);
            Laya.Sprite3D.load("subgame/sprite3d/LayaScene_Ef_Guang/Conventional/Ef_Guang.lh", Laya.Handler.create(this, e => {
                e && (this.root.addChild(e), Utils.playParticle(e), Laya.timer.once(2e3, this, () => {
                    e.destroy()
                }))
            }))
        }
        clear() {
            this.attackEffectMap.forEach(e => {
                e.destroy()
            }), this.miniNode && this.miniNode.destroy(), this.infoNode && this.infoNode.destroy(), this.attackLock && this.attackLock.destroy(), this.shieldSprite3D && this.shieldSprite3D.destroy(), this.loadBulletSpine && (this.loadBulletSpine.stop(), this.loadBulletSpine.templet.destroy()), this.currUAV && this.currUAV.clear(), this.root.destroy()
        }
    }
    class N extends U {
        constructor() {
            super(...arguments), this.type = GameModel.BulletType.Normal, this.shooter = null, this.attackEffectMap = new Map, this.stopValidTime = 0, this.hitEffectValidTime = 0, this.lifeTime = 0, this.state = GameModel.BulletState.Ready
        }
        get moveSpeed() {
            return this.shooter.info.bulletspeed
        }
        get attackValidDistance() {
            return this.shooter.attackDistance
        }
        get moveLifeTime() {
            return this.shooter.info.bulletdie
        }
        get isRebound() {
            return this.type == GameModel.BulletType.Rebound
        }
        get isRocket() {
            return this.type == GameModel.BulletType.Rocket
        }
        get isFrozen() {
            return this.type == GameModel.BulletType.Frozen
        }
        get isElectromagnetic() {
            return this.type == GameModel.BulletType.Electromagnetic
        }
        get isTrack() {
            return this.type == GameModel.BulletType.Track
        }
        get isDivide() {
            return this.type == GameModel.BulletType.Divide
        }
        get isFollowTank() {
            return !1
        }
        onAwake() {
            super.onAwake(), this.loadAllEffects()
        }
        initialize() {
            this.lifeTime = 0, this.stopValidTime = 0, this.state = GameModel.BulletState.Ready;
            let e = this.root.getChildAt(0);
            e && (e.active = !0)
        }
        loadAllEffects() {
            let e = this.type,
                t = "Tanke_" + ex.formatNumber(e, 2),
                i = [GameModel.Sprite3DType.Ef_Hit],
                a = [];
            i.forEach(e => {
                let i = "subgame/Tank_Effect/" + t + "/LayaScene_" + e + "/Conventional/" + e + ".lh";
                a.push({
                    url: i,
                    alias: e
                })
            });
            var s = this;
            let o = function(e) {
                if (e < a.length) {
                    if (s.attackEffectMap.get(a[e].alias)) return void o(++e);
                    Laya.Sprite3D.load(a[e].url, Laya.Handler.create(s, t => {
                        if (t) {
                            let i = t.clone();
                            i.active = !1, s.manager.root.addChild(i), s.attackEffectMap.set(a[e].alias, i), Utils.changeParticleRenderMode(i), o(++e), Laya.timer.callLater(t, t.destroy)
                        } else console.error("load effect error")
                    }))
                }
            };
            o(0)
        }
        showAttackEffect(e, t, i) {
            let a = this.attackEffectMap.get(e);
            a && (a.active || (a.active = !0, Utils.playParticle(a)), t && (a.transform.position = t), (i = null != i ? i : 500) > 0 && (this.hitEffectValidTime = i))
        }
        hideAttackEffect(e) {
            let t = this.attackEffectMap.get(e);
            t && (t.active = !1, Utils.stopParticle(t))
        }
        onUpdate() {
            if (!ex.isValidTimerDelta()) return;
            let e = Laya.timer.delta;
            this.manager.isGamePause() || (this.isStop() && (this.stopValidTime += e, this.stopValidTime >= 500 && this.manager.recoveryBullet(this)), this.countDown())
        }
        countDown() {
            let e = Laya.timer.delta;
            this.hitEffectValidTime > 0 && (this.hitEffectValidTime -= e, this.hitEffectValidTime <= 0 && this.hideAttackEffect(GameModel.Sprite3DType.Ef_Hit))
        }
        isReady() {
            return this.state == GameModel.BulletState.Ready
        }
        isMoving() {
            return this.state == GameModel.BulletState.Move
        }
        isFollow() {
            return this.state == GameModel.BulletState.Follow
        }
        isShown() {
            return this.state == GameModel.BulletState.Shown
        }
        isStop() {
            return this.state == GameModel.BulletState.Stop
        }
        isDie() {
            return this.isStop() || this.state == GameModel.BulletState.Clear
        }
        shot(e, t, i) {
            this.shooter = e, this.hideAttackEffect(GameModel.Sprite3DType.Ef_Hit)
        }
        refire() {}
        stopFire(e) {
            return !1
        }
        clear() {
            this.attackEffectMap.forEach(e => {
                e.destroy()
            }), this.root.destroy()
        }
    }
    class O extends N {
        constructor() {
            super(...arguments), this.fireValidTime = 0, this.bStopFire = !1, this.consumeSpeed = 0, this.consumeValieTime = 0, this.endPos = ex.v3(), this.hitResults = [], this.shapeCollider = new Laya.BoxColliderShape(1.2, 3, 1.2)
        }
        get isFollowTank() {
            return !0
        }
        onAwake() {
            super.onAwake()
        }
        initialize() {
            super.initialize(), this.fireValidTime = 0, this.bStopFire = !1
        }
        onUpdate() {
            var e;
            if (super.onUpdate(), !ex.isValidTimerDelta()) return;
            let t = Laya.timer.delta;
            if (!this.manager.isGamePause()) {
                this.isFollow() && !(null === (e = this.shooter) || void 0 === e ? void 0 : e.isDie()) && (this.followTurret(), this.consumeValieTime -= t, this.consumeValieTime <= 0 && (this.consumeValieTime = this.consumeSpeed, this.shooter.subBullet() || this.shooter.stopFire()))
            }
        }
        followTurret() {
            this.position = this.shooter.getQiangKouPosition();
            let e = this.shooter.turretNode.transform.rotationEuler.y,
                t = this.root.transform.rotationEuler;
            t.y = e, this.root.transform.rotationEuler = t, this.findHitTarget()
        }
        checkHitResult() {
            this.calculateEndPos();
            let e = this.position,
                t = this.endPos;
            this.manager.scene3d.physicsSimulation.shapeCastAll(this.shapeCollider, e, t, this.hitResults)
        }
        calculateEndPos() {
            let e = this.position,
                t = ex.convertToRadian(this.root.transform.localRotationEulerY),
                i = ex.pForAngle(t, ex.v2temp());
            e.x += .3 * i.y, e.z += .3 * i.x;
            let a = this.attackValidDistance - 2;
            this.endPos.y = e.y, this.endPos.x = e.x + i.y * a, this.endPos.z = e.z + i.x * a
        }
        findHitTarget() {
            this.checkHitResult();
            let e = null;
            for (let t = 0; t < this.hitResults.length; t++) {
                let i = this.hitResults[t],
                    a = i.collider.owner.getComponent(_);
                if (a && a != this.shooter && !a.isDie()) {
                    Utils.checkInTheScreen(this.convertToVec2(this.position)) && (e = i.point);
                    let t = Laya.timer.delta,
                        s = this.shooter.randomHurt(),
                        o = s.hurt * (t / this.shooter.info.bulletcontinued);
                    a.subtractBlood(o, s.double, this.shooter) && this.shooter.kill(a)
                }
            }
            e && this.showAttackEffect(GameModel.Sprite3DType.Ef_Hit, e, 300)
        }
        countDown() {
            super.countDown();
            let e = Laya.timer.delta;
            this.fireValidTime > 0 && (this.fireValidTime -= e, this.bStopFire && this.fireValidTime <= 0 && this.stopParticle())
        }
        shot(e, t, i) {
            super.shot(e, t, i), this.consumeSpeed = e.info.bulletcontinued, this.consumeValieTime = this.consumeSpeed, this.state = GameModel.BulletState.Follow, this.bStopFire = e.isRobot, this.fireValidTime = 800, Utils.playParticle(this.root)
        }
        refire() {
            this.fireValidTime = 800
        }
        stopFire(e) {
            if (e) this.stopParticle();
            else if (!this.bStopFire && (this.bStopFire = !0, this.fireValidTime <= 0)) return this.stopParticle(), !0;
            return !1
        }
        stopParticle() {
            this.state = GameModel.BulletState.Stop, Utils.stopParticle(this.root);
            let e = `resources/music/shot${this.type}.png`;
            SoundManager.stopSound(e)
        }
    }
    class H extends N {
        constructor() {
            super(...arguments), this.fireValidTime = 0, this.endPos = ex.v3(), this.attackedList = null, this.hitResults = [], this.shapeCollider = new Laya.BoxColliderShape(1.2, 3, 1.2)
        }
        onAwake() {
            super.onAwake()
        }
        initialize() {
            super.initialize(), this.attackedList = []
        }
        onUpdate() {
            if (super.onUpdate(), !ex.isValidTimerDelta()) return;
            Laya.timer.delta;
            if (!this.manager.isGamePause()) {
                this.isShown() && this.findHitTarget()
            }
        }
        checkHitResult() {
            let e = this.position,
                t = this.endPos;
            this.manager.scene3d.physicsSimulation.shapeCastAll(this.shapeCollider, e, t, this.hitResults)
        }
        calculateEndPos() {
            let e = this.position,
                t = ex.convertToRadian(this.root.transform.localRotationEulerY),
                i = ex.pForAngle(t, ex.v2temp());
            e.x += .3 * i.y, e.z += .3 * i.x;
            this.endPos.y = e.y, this.endPos.x = e.x + 10 * i.y, this.endPos.z = e.z + 10 * i.x
        }
        findHitTarget() {
            this.checkHitResult();
            let e = null;
            for (let t = 0; t < this.hitResults.length; t++) {
                let i = this.hitResults[t],
                    a = i.collider.owner.getComponent(_);
                if (a && a != this.shooter && !a.isDie() && !this.attackedList.includes(a)) {
                    Utils.checkInTheScreen(this.convertToVec2(this.position)) && (e = i.point);
                    let t = this.shooter.randomHurt();
                    if (a.subtractBlood(t.hurt, t.double, this.shooter)) this.shooter.kill(a);
                    else {
                        let e = this.shooter.checkFrozenAndGetTime();
                        if (e > 0 && (a.beFrozen(e), this.isElectromagnetic && !this.shooter.isDie())) {
                            let t = GameModel.Sprite3DType.Ef_Electromagnetic;
                            this.shooter.showFrozenEffect(t, a.position, e)
                        }
                    }
                    this.attackedList.push(a)
                }
            }
            e && this.showAttackEffect(GameModel.Sprite3DType.Ef_Hit, e)
        }
        countDown() {
            super.countDown();
            let e = Laya.timer.delta;
            this.fireValidTime > 0 && (this.fireValidTime -= e, this.fireValidTime <= 0 && (this.state = GameModel.BulletState.Stop, Utils.stopParticle(this.root)))
        }
        shot(e, t, i) {
            super.shot(e, t, i), this.state = GameModel.BulletState.Shown, this.root.transform.localRotationEulerY = i, this.fireValidTime = 300, Utils.playParticle(this.root), this.calculateEndPos()
        }
    }
    class F extends N {
        constructor() {
            super(...arguments), this.attackLockTarget = null, this.forward = ex.v3(), this.velocity = ex.v3(), this.reboundDirection = ex.v2()
        }
        initialize() {
            super.initialize(), this.attackLockTarget = null, this.reboundDirection.x = this.reboundDirection.y = -1
        }
        onUpdate() {
            if (super.onUpdate(), !ex.isValidTimerDelta()) return;
            let e = Laya.timer.delta;
            if (!this.manager.isGamePause()) {
                let t = e / 1e3;
                this.isMoving() && this.selfTranslate(this.moveSpeed * t)
            }
        }
        selfTranslate(e) {
            let t = Laya.timer.delta,
                i = t / 1e3;
            this.attackLockTarget && !this.attackLockTarget.isDie() && this.isTrack && this.RotateTo(i), this.root.transform.getForward(this.forward), this.isRebound ? (this.forward.x *= this.reboundDirection.x, this.forward.z *= this.reboundDirection.y) : ex.pMultv3(this.forward, -1, this.forward), ex.pMultv3(this.forward, e, this.velocity);
            let a = this.position;
            a.x += this.velocity.x, a.z += this.velocity.z, this.position = a, this.lifeTime += t;
            let s = this.velocity.x > 0 ? 1 : -1,
                o = this.velocity.z > 0 ? 1 : -1;
            if (this.lifeTime >= this.moveLifeTime) this.bomb(), this.isDivide && this.divideBullet();
            else {
                let e = this.checkRaycastWall(s, o);
                e && (this.isRebound ? this.rebound(e.normal) : this.bomb())
            }
            this.findHitTarget()
        }
        checkRaycastWall(e, t) {
            let i = this.manager.raycastWall(this.position, ex.v2temp(.3 * e, .3 * t));
            return i || this.manager.raycastWall(this.position, ex.v2temp(.6 * e, .6 * t))
        }
        RotateTo(e) {
            let t = 120 * e,
                i = ex.pSubv3(this.attackLockTarget.position, this.position, ex.v3temp()),
                a = ex.v3ToV2(i, ex.v2temp()),
                s = -(ex.pToAngle(a) + Math.PI / 2),
                o = ex.formatRotation(ex.convertToRotate(s)),
                n = this.root.transform.localRotationEulerY - 180,
                r = Utils.rotateToTarget(n, o, t);
            this.root.transform.localRotationEulerY = r + 180
        }
        findHitTarget() {
            let e = this.manager.findHitTarget(this.shooter, this.position);
            if (e) {
                let t = this.shooter.randomHurt();
                if (e.subtractBlood(t.hurt, t.double, this.shooter)) this.shooter.kill(e);
                else {
                    let t = this.shooter.checkFrozenAndGetTime();
                    if (t > 0 && (e.beFrozen(t), this.isFrozen && !this.shooter.isDie())) {
                        let i = GameModel.Sprite3DType.Ef_Frozen;
                        this.shooter.showFrozenEffect(i, e.position, t)
                    }
                }
                this.bomb(e), this.isDivide && this.divideBullet()
            }
        }
        bomb(e) {
            this.state = GameModel.BulletState.Stop, Utils.checkInTheScreen(this.convertToVec2(this.position)) && (e && !e.isDie() && this.showAttackEffect(GameModel.Sprite3DType.Ef_Hit, this.position), G.vibrateShort()), this.isRocket && this.calculateRangeHurt(e);
            let t = this.root.getChildAt(0);
            t && (t.active = !1)
        }
        calculateRangeHurt(e) {
            let t = this.manager.findHitTargetList(this.shooter, this.position);
            for (let i = 0; i < t.length; i++) {
                let a = t[i];
                if (a != e) {
                    let e = this.shooter.randomHurt();
                    a.subtractBlood(e.hurt, e.double, this.shooter)
                }
            }
        }
        fireSingle(e, t) {
            e = null != e ? e : this.root.transform.rotationEuler.y, t = null != t ? t : GameModel.BulletType.Normal, this.manager.createBullet(this.position, t).shot(this.shooter, null, e)
        }
        rebound(e) {
            1 != e.x && -1 != e.x || (this.reboundDirection.x *= -1), 1 != e.z && -1 != e.z || (this.reboundDirection.y *= -1)
        }
        divideBullet() {
            let e = this.root.transform.rotationEuler.y;
            this.fireSingle(e), this.fireSingle(e - 30), this.fireSingle(e + 30)
        }
        shot(e, t, i) {
            super.shot(e, t, i), this.attackLockTarget = t, this.state = GameModel.BulletState.Move, this.root.transform.localRotationEulerY = i
        }
    }
    class W extends U {
        constructor() {
            super(...arguments), this.type = 0, this.shooter = null, this.attackEffectMap = new Map, this.hitEffectValidTime = 0, this.skillLockTarget = null, this.stopValidTime = 0, this.lifeTime = 0, this.state = GameModel.BulletState.Ready, this.forward = ex.v3(), this.velocity = ex.v3(), this.moveSpeedY = 0
        }
        get moveSpeed() {
            return 25
        }
        get attackValidDistance() {
            return this.shooter.attackDistance
        }
        get moveLifeTime() {
            return 500
        }
        get isRocket() {
            return this.type == GameModel.SkillType.QuYuHongZha
        }
        onAwake() {
            super.onAwake(), this.loadAllEffects()
        }
        initialize() {
            this.lifeTime = 0, this.stopValidTime = 0, this.state = GameModel.BulletState.Ready, this.skillLockTarget = null;
            let e = this.root.getChildAt(0);
            e && (e.active = !0)
        }
        loadAllEffects() {
            let e = [GameModel.Sprite3DType.Ef_Hit],
                t = [];
            e.forEach(e => {
                let i = "subgame/uav/Effect/LayaScene_" + e + "/Conventional/" + e + ".lh";
                t.push({
                    url: i,
                    alias: e
                })
            });
            var i = this;
            let a = function(e) {
                if (e < t.length) {
                    if (i.attackEffectMap.get(t[e].alias)) return void a(++e);
                    Laya.Sprite3D.load(t[e].url, Laya.Handler.create(i, s => {
                        if (s) {
                            let o = s.clone();
                            o.active = !1, i.manager.root.addChild(o), i.attackEffectMap.set(t[e].alias, o), Utils.changeParticleRenderMode(o), a(++e), Laya.timer.callLater(s, s.destroy)
                        } else console.error("load effect error")
                    }))
                }
            };
            a(0)
        }
        showAttackEffect(e, t, i) {
            let a = this.attackEffectMap.get(e);
            a && (a.active || (a.active = !0, Utils.playParticle(a)), t && (a.transform.position = t), (i = null != i ? i : 500) > 0 && (this.hitEffectValidTime = i))
        }
        hideAttackEffect(e) {
            let t = this.attackEffectMap.get(e);
            t && (t.active = !1, Utils.stopParticle(t))
        }
        onUpdate() {
            if (!ex.isValidTimerDelta()) return;
            let e = Laya.timer.delta;
            if (!this.manager.isGamePause()) {
                let t = e / 1e3;
                this.isMoving() && this.selfTranslate(this.moveSpeed * t), this.countDown()
            }
        }
        countDown() {
            let e = Laya.timer.delta;
            this.hitEffectValidTime > 0 && (this.hitEffectValidTime -= e, this.hitEffectValidTime <= 0 && this.hideAttackEffect(GameModel.Sprite3DType.Ef_Hit))
        }
        selfTranslate(e) {
            let t = Laya.timer.delta,
                i = t / 1e3;
            this.skillLockTarget && !this.skillLockTarget.isDie() && this.RotateTo(i), this.root.transform.getForward(this.forward), ex.pMultv3(this.forward, -1, this.forward), ex.pMultv3(this.forward, e, this.velocity), this.velocity.y = this.moveSpeedY * i;
            let a = this.position;
            a.x += this.velocity.x, a.z += this.velocity.z, a.y -= this.velocity.y, this.position = a, this.lifeTime += t;
            let s = this.velocity.x > 0 ? 1 : -1,
                o = this.velocity.z > 0 ? 1 : -1;
            if (this.lifeTime >= this.moveLifeTime) this.bomb();
            else {
                this.checkRaycastWall(s, o) ? this.bomb() : a.y <= 0 && this.bomb()
            }
            this.findHitTarget()
        }
        checkRaycastWall(e, t) {
            let i = this.manager.raycastWall(this.position, ex.v2temp(.3 * e, .3 * t));
            return i || this.manager.raycastWall(this.position, ex.v2temp(.6 * e, .6 * t))
        }
        RotateTo(e) {
            let t = 120 * e,
                i = ex.pSubv3(this.skillLockTarget.position, this.position, ex.v3temp()),
                a = ex.v3ToV2(i, ex.v2temp()),
                s = -(ex.pToAngle(a) + Math.PI / 2),
                o = ex.formatRotation(ex.convertToRotate(s)),
                n = this.root.transform.localRotationEulerY - 180,
                r = Utils.rotateToTarget(n, o, t);
            this.root.transform.localRotationEulerY = r + 180
        }
        findHitTarget() {
            let e = this.manager.findHitTarget(this.shooter.tank, this.position);
            if (e) {
                let t = this.shooter.randomHurt();
                e.subtractBlood(t.hurt, t.double, this.shooter.tank) && this.shooter.kill(e), this.bomb(e)
            }
        }
        bomb(e) {
            this.isMoving() && this.skillLockTarget && !this.skillLockTarget.isDie() && this.shooter.showSkillTankEffect(), this.state = GameModel.BulletState.Stop, Utils.checkInTheScreen(this.convertToVec2(this.position)) && (e && !e.isDie() && this.showAttackEffect(GameModel.Sprite3DType.Ef_Hit, this.position), G.vibrateShort()), this.isRocket && (this.calculateRangeHurt(e), this.rocketBomb());
            let t = this.root.getChildAt(0);
            t && (t.active = !1), this.manager.recoveryUAVBullet(this)
        }
        calculateRangeHurt(e) {
            let t = this.manager.findHitTargetList(this.shooter.tank, this.position, GameModel.UAV_ROCKET_ATTACK_RANGE);
            for (let i = 0; i < t.length; i++) {
                let a = t[i];
                if (a != e) {
                    let e = this.shooter.randomSkillHurt();
                    a.subtractBlood(e, !1, this.shooter.tank) && this.shooter.kill(a)
                }
            }
        }
        rocketBomb() {
            this.manager.showSkillEffect(this.shooter.info.type, this.position), SoundManager.playSound(Model.AudioUrl.Bomb), G.vibrateShort()
        }
        isReady() {
            return this.state == GameModel.BulletState.Ready
        }
        isMoving() {
            return this.state == GameModel.BulletState.Move
        }
        isStop() {
            return this.state == GameModel.BulletState.Stop
        }
        isDie() {
            return this.isStop() || this.state == GameModel.BulletState.Clear
        }
        shot(e, t, i) {
            this.shooter = e, t == this.shooter.tank && (this.skillLockTarget = t), this.hideAttackEffect(GameModel.Sprite3DType.Ef_Hit);
            let a = this.position;
            if (t) {
                let e = ex.getVec2Distance(t.position, a) / this.moveSpeed;
                this.moveSpeedY = (a.y - .5) / e
            } else this.moveSpeedY = (a.y - .5) / .5;
            this.state = GameModel.BulletState.Move, this.root.transform.localRotationEulerY = i
        }
        clear() {
            this.attackEffectMap.forEach(e => {
                e.destroy()
            }), this.root.destroy()
        }
    }
    class z {
        constructor() {
            this.bulletSprite3DList = null, this.uavBulletSprite3DList = null, this.bulletPool = [], this.uavBulletPool = []
        }
        static get instance() {
            return null == z._instance && (z._instance = new z), z._instance
        }
        initSprite3Ds(e, t) {
            this.bulletSprite3DList = e, this.uavBulletSprite3DList = t
        }
        createBullet(e) {
            let t = this.getPoolBullet(e);
            if (t) t.root.active = !0;
            else {
                let i = this.getBullet(e),
                    a = Laya.Sprite3D.instantiate(i.getChildAt(0));
                switch (e) {
                    case GameModel.BulletType.Flame:
                        t = a.addComponent(O);
                        break;
                    case GameModel.BulletType.Electromagnetic:
                    case GameModel.BulletType.Laser:
                        t = a.addComponent(H);
                        break;
                    default:
                        t = a.addComponent(F)
                }
                t.type = e, t.root = a
            }
            return t
        }
        getBullet(e) {
            for (let t = 0; t < this.bulletSprite3DList.length; t++)
                if (this.bulletSprite3DList[t].type == e) return this.bulletSprite3DList[t].sprite3D;
            return console.warn("未获取到子弹节点:", e), this.bulletSprite3DList[0].sprite3D
        }
        getPoolBullet(e) {
            for (let t = 0; t < this.bulletPool.length; t++)
                if (this.bulletPool[t].type == e) {
                    let e = this.bulletPool[t];
                    return this.bulletPool.splice(t, 1), e
                } return null
        }
        recoveryBullet(e) {
            e.root.active = !1, e.root.removeSelf(), this.bulletPool.includes(e) ? console.error("对象池回收子弹异常") : this.bulletPool.push(e)
        }
        createUAVBullet(e) {
            let t = this.getPoolUAVBullet(e);
            if (t) t.root.active = !0;
            else {
                let i = this.getUAVBullet(e),
                    a = Laya.Sprite3D.instantiate(i.getChildAt(0));
                (t = a.addComponent(W)).root = a, t.type = e
            }
            return t
        }
        getUAVBullet(e) {
            for (let t = 0; t < this.uavBulletSprite3DList.length; t++)
                if (this.uavBulletSprite3DList[t].type == e) return this.uavBulletSprite3DList[t].sprite3D;
            return console.warn("未获取到无人机子弹节点:", e), this.uavBulletSprite3DList[0].sprite3D
        }
        getPoolUAVBullet(e) {
            for (let t = 0; t < this.uavBulletPool.length; t++)
                if (this.uavBulletPool[t].type == e) {
                    let e = this.uavBulletPool[t];
                    return this.uavBulletPool.splice(t, 1), e
                } return null
        }
        recoveryUAVBullet(e) {
            e.root.active = !1, e.root.removeSelf(), this.uavBulletPool.includes(e) ? console.error("对象池回收无人机子弹异常") : this.uavBulletPool.push(e)
        }
        clear() {
            console.log("clear bullet pool"), this.bulletPool.forEach(e => {
                e.clear()
            }), this.uavBulletPool.forEach(e => {
                e.clear()
            }), this.bulletPool = [], this.uavBulletPool = [], this.bulletSprite3DList.forEach(e => {
                e.sprite3D.destroy()
            }), this.uavBulletSprite3DList.forEach(e => {
                e.sprite3D.destroy()
            })
        }
    }
    z._instance = null;
    class K extends _ {
        constructor() {
            super(...arguments), this.robotManager = null, this.ailogicInfo = null, this.aiState = 1, this.isAttackPlayer = !1, this.moveValidTime = 0, this.attackFollowValidTime = 0, this.escapeValidTime = 0, this.moveTargetPoint = ex.v2(), this.bValidEndPoint = !1, this.isAttackOverMove = !1, this.isBulletOverMove = !1, this.matchedEnemyList = [], this.hpIncreaseValue = 0, this.atkIncreaseValue = 0, this.tempVector2 = ex.v2(), this.tempVector3 = ex.v3(), this.findPathValidTime = 0, this.pIndex = 0, this.points = null, this.targetRotation = 0, this.lastBeAttackedTime = 0
        }
        get isRobot() {
            return !0
        }
        get rotationSpeed() {
            return 240
        }
        get attackPoint() {
            return Math.max(1, this.m_info.atk + this.atkIncreaseValue)
        }
        get attackSpeed() {
            return this.m_info.atkspeed * (this.ailogicInfo.aiatkspeed / 100)
        }
        get fullHealthPoint() {
            let e = this.m_info.hp + this.hpIncreaseValue;
            return Math.max(1, e)
        }
        onAwake() {
            super.onAwake()
        }
        initRobotData(e) {
            GameConfig.winTimes > 0 ? (this.hpIncreaseValue += GameConfig.winTimes * e.hpadd, this.atkIncreaseValue += GameConfig.winTimes * e.atkadd) : GameConfig.winTimes < 0 && (this.hpIncreaseValue += GameConfig.winTimes * e.hpsubtract, this.atkIncreaseValue += GameConfig.winTimes * e.atksubtract), this.hpIncreaseValue += e.rankhp, this.mHealthPoint = this.fullHealthPoint
        }
        onUpdate() {
            if (super.onUpdate(), ex.isValidTimerDelta() && this.manager.isGameRunning()) {
                let e = Laya.timer.delta / 1e3;
                if (this.isBeFrozen) return;
                if (this.isMoving()) {
                    if (this.findPathValidTime > 0 && (this.findPathValidTime -= e), this.findPathValidTime <= 0) {
                        this.pIndex = 0;
                        let e = this.blockPos,
                            t = 0,
                            i = 0,
                            a = !1;
                        if (this.hasAttackTarget() && !this.isAttackOverMove) {
                            let e = this.attackLockTarget.blockPos;
                            t = e.x, i = e.y
                        } else this.bValidEndPoint || this.randomMovePosition(), this.bValidEndPoint = !1, t = this.moveTargetPoint.x, i = this.moveTargetPoint.y, a = !0;
                        this.points = MapManager.findPath(this.position, e.x, e.y, t, i), this.points && this.points.length > 1 ? this.findPathValidTime = 3 : a && (console.log("invalid end point.", e.x, e.y, t, i), this.randomMovePosition())
                    }
                    1 == this.checkPointMove(e) && this.arrviedEnd(), this.attack(!1)
                } else if (this.isAttack()) {
                    let t = !1;
                    if (this.isAttackOverMove) {
                        let i = this.checkPointMove(e);
                        1 == i ? (this.isAttackOverMove = !1, this.arrviedEnd()) : 0 == i ? t = !0 : this.isAttackOverMove = !1
                    } else 2 == this.ailogicInfo.movejudge && (this.findPathValidTime > 0 && (this.findPathValidTime -= e), this.findPathValidTime <= 0 && (this.findPathValidTime = 1, this.randomAttackMove() && (t = !0)), 1 == this.checkPointMove(e) && this.arrviedEnd());
                    this.attack(t)
                }
            }
        }
        checkPointMove(e) {
            return this.points && this.points.length > 0 ? this.pIndex >= this.points.length ? 1 : (this.pointMove(e), 0) : -1
        }
        pointMove(e) {
            let t = this.moveSpeed * e,
                i = this.points[this.pIndex];
            ex.v2ToV3(i, this.tempVector3);
            let a = ex.pSubv3(this.tempVector3, this.position, ex.v3temp()),
                s = Laya.Vector3.scalarLength(a);
            if (t <= s) Laya.Vector3.normalize(a, a), ex.pMultv3(a, t, a), this.root.transform.translate(a, !1), this.RotateTo(e);
            else {
                if (this.pIndex++, this.pIndex >= this.points.length) return void this.stopMove();
                let e = s - t,
                    i = this.points[this.pIndex - 1],
                    a = this.points[this.pIndex],
                    o = ex.pSub(a, i, ex.v2temp());
                this.changeTargetRotation(o), Laya.Vector2.normalize(o, o), ex.pMult(o, e, o);
                let n = this.position;
                n.x = i.x + o.x, n.z = i.y + o.y, this.position = n
            }
        }
        RotateTo(e) {
            let t = this.rotationSpeed * e,
                i = this.root.transform.localRotationEulerY - 180,
                a = this.targetRotation,
                s = Utils.rotateToTarget(i, a, t);
            this.root.transform.localRotationEulerY = s + 180
        }
        changeTargetRotation(e) {
            let t = -(ex.pToAngle(e) + Math.PI / 2),
                i = ex.convertToRotate(t);
            this.targetRotation = ex.formatRotation(i)
        }
        moveTo() {
            this.isMoving() || this.startMove()
        }
        arrviedEnd() {
            this.findPathValidTime = 0, this.points = null
        }
        attack(e) {
            if (this.hasAttackTarget()) {
                let t = this.attackLockTarget,
                    i = ex.pDistancev3(this.position, t.position),
                    a = this.attackDistance;
                a = this.isAttack() ? a + 1.5 : a, (e || i <= a) && !this.checkAttackHasWall(t) ? (this.isAttack() || (this.arrviedEnd(), this.startAttack()), this.checkFire()) : this.moveTo()
            } else this.stopAttack()
        }
        checkFire() {
            if (this.fire()) {
                this.restoreAttackFollowTime(), 1 == this.ailogicInfo.movejudge && this.randomAttackOverMove() && (this.isAttackOverMove = !0), this.isBulletOverMove = !1, this.randomUseSkill(GameModel.SkillType.QuYuHongZha)
            } else if (!this.hasBullet()) {
                1 != this.ailogicInfo.bulletover || this.isBulletOverMove || (this.isBulletOverMove = !0, this.randomAttackOverMove() && (this.isAttackOverMove = !0))
            }
        }
        checkAttackHasWall(e) {
            return !this.isPiercingAttack && null != this.manager.raycastWallFromTo(this.position, e.position)
        }
        randomAttackMove() {
            if (!this.hasAttackTarget()) return !1;
            let e = this.attackLockTarget,
                t = this.blockPos,
                i = this.position,
                a = e.position,
                s = this.attackDistance,
                o = this.attackDistance / 2,
                n = 0;
            for (; ++n <= 20;) {
                let e = 0,
                    n = 0;
                for (;;) {
                    let t = ex.randFloat(0, 2 * s) - s,
                        r = ex.randFloat(0, 2 * s) - s;
                    if (t * t + r * r >= o * o) {
                        let s = ex.v3ToV2(a, this.tempVector2),
                            o = ex.v3ToV2(i, ex.v2temp()),
                            l = ex.convertToRotate(ex.pToAngle(ex.pSub(o, s, o))),
                            h = ex.v2temp(a.x + t, a.z + r),
                            d = ex.convertToRotate(ex.pToAngle(ex.pSub(h, s, h)));
                        if (d >= l - 70 && d <= l + 70) {
                            e = a.x + t, n = a.y + r;
                            break
                        }
                    }
                }
                let r = MapManager.convertBlockPos(e),
                    l = MapManager.convertBlockPos(n);
                if (!MapManager.isBlock(r, l)) return this.pIndex = 0, this.points = MapManager.findPath(this.position, t.x, t.y, r, l), !0
            }
            return !1
        }
        randomAttackOverMove() {
            let e = this.blockPos,
                t = 0;
            for (; ++t <= 20;) {
                let t = 8,
                    i = ex.rand(0, t) - t / 2,
                    a = ex.rand(0, t) - t / 2,
                    s = e.x + i,
                    o = e.y + a;
                if (!MapManager.isBlock(s, o)) return this.pIndex = 0, this.points = MapManager.findPath(this.position, e.x, e.y, s, o), !0
            }
            return !1
        }
        stopAttack() {
            this.isFighting() && (this.aiState = 1), this.checkChangeAttackPlayer(), this.setAttackLockTarget(null), this.stopFire()
        }
        kill(e) {
            super.kill(e), this.stopAttack()
        }
        onDeath() {
            super.onDeath(), this.isAttackPlayer && this.robotManager.randomAttackPlayer(null)
        }
        setIsAttackPlayer(e) {
            this.isAttackPlayer = e
        }
        isFighting() {
            return 2 == this.aiState
        }
        onLateUpdate() {
            if (ex.isValidTimerDelta() && (super.onLateUpdate(), this.manager.isGameRunning() && !this.isDie())) {
                let e = Laya.timer.delta;
                if (1 == this.aiState) {
                    if (this.matchedEnemyList.splice(0, this.matchedEnemyList.length), 2 == this.randomBehavior()) {
                        let e = this.robotManager.findNearbyAttackTarget(this, this.ailogicInfo.atkrange, this.ailogicInfo.firstatk, this.ailogicInfo.atkmax, this.isAttackPlayer);
                        this.checkCanAttack(e) ? this.moveToAttackTarget(e) : this.randomMovePosition()
                    } else this.randomMovePosition()
                } else if (2 == this.aiState) this.attackFollowValidTime -= e, !this.isAttackPlayer && this.attackFollowValidTime <= 0 ? (this.aiState = 1, this.stopAttack()) : this.checkIsStopAttack() && this.randomEscape();
                else if (3 == this.aiState)
                    if (this.moveValidTime -= e, this.moveValidTime <= 0) this.aiState = 1;
                    else {
                        let e = this.robotManager.findNearbyAttackTarget(this, this.ailogicInfo.atkrange, this.ailogicInfo.firstatk, this.ailogicInfo.atkmax, this.isAttackPlayer);
                        this.checkCanAttack(e) && this.moveToAttackTarget(e)
                    }
                else 4 == this.aiState && (this.escapeValidTime -= e, this.escapeValidTime <= 0 && (this.aiState = 1))
            }
        }
        randomWeightType(e) {
            let t = 0;
            for (let i = 0; i < e.length; i++) t += e[i].weight;
            let i = ex.rand(1, t),
                a = 0;
            for (let t = 0; t < e.length; t++)
                if (i <= (a += e[t].weight)) return e[t].type;
            return 0
        }
        randomBehavior() {
            return this.isAttackPlayer ? 2 : ex.rand(1, 2)
        }
        randomMovePosition() {
            let e = MapManager.width,
                t = MapManager.height,
                i = ex.rand(0, e - 1),
                a = ex.rand(0, t - 1);
            if (MapManager.isBlock(i, a)) return this.randomMovePosition();
            let s = MapManager.convertTo3DPos(i, a),
                o = ex.v3temp(s.x, 0, s.y);
            if (ex.pDistancev3(this.position, o) <= 5) return this.randomMovePosition();
            this.moveTargetPoint.x = i, this.moveTargetPoint.y = a, this.bValidEndPoint = !0, this.moveValidTime = ex.rand(1500, 3e3), this.startMove()
        }
        checkCanAttack(e) {
            return !(!e || this.checkIsMatchedTarget(e) || !this.checkPowerCanAttack(e)) && (this.matchedEnemyList.push(e), !0)
        }
        moveToAttackTarget(e) {
            this.aiState = 2, this.setAttackLockTarget(e), this.attackFollowValidTime = this.randomCDTime(2e3, 3e3), this.startMove()
        }
        checkPowerCanAttack(e) {
            if (!e.isRobot) {
                if (this.isAttackPlayer) return !0;
                if (e.leftHpRation < this.ailogicInfo.hpmax / 100) return !1
            }
            if (ex.rand(1, 100) <= this.ailogicInfo.moveatk) {
                if (this.mHealthPoint / e.getHealthPoint() >= this.ailogicInfo.hpproportion / 100) return !0
            }
            return !1
        }
        checkIsStopAttack() {
            if (this.hasAttackTarget()) {
                let e = this.attackLockTarget;
                if (this.robotManager.getRobotCount() <= 1) return !1;
                if (this.mHealthPoint / e.getHealthPoint() < this.ailogicInfo.hpproportion / 100) return !0
            }
            return !1
        }
        restoreAttackFollowTime() {
            this.attackFollowValidTime = this.randomCDTime(2e3, 3e3)
        }
        checkCanCounterattack(e) {
            if (this.checkPowerCanAttack(e)) {
                if (ex.rand(1, 100) <= this.ailogicInfo.fightback) return !0
            }
            return !1
        }
        checkSwitchTarget(e) {
            if (this.checkPowerCanAttack(e)) {
                if (ex.rand(1, 100) <= this.ailogicInfo.fightback) return !0
            }
            return !1
        }
        checkIsMatchedTarget(e) {
            for (let t = 0; t < this.matchedEnemyList.length; t++)
                if (this.matchedEnemyList[t] == e) return !0;
            return !1
        }
        randomEscape() {
            this.stopAttack(), this.randomMovePosition(), this.aiState = 4, this.escapeValidTime = this.randomCDTime(2e3, 3e3)
        }
        checkChangeAttackPlayer() {
            this.hasAttackTarget() && this.isAttackPlayer && this.robotManager.randomAttackPlayer(this) && this.setIsAttackPlayer(!1)
        }
        randomCDTime(e, t) {
            return ex.rand(e, t)
        }
        randomUseSkill(e) {
            var t;
            let i = null === (t = this.currUAV) || void 0 === t ? void 0 : t.skillInfo;
            if (i && i.type == e) {
                let e = Date.now();
                e - i.lastusetime > i.cd && (i.lastusetime = e, this.useSkill(i))
            }
        }
        onBeAttacked(e) {
            let t = Date.now();
            e && !this.isDie() && (this.randomUseSkill(GameModel.SkillType.LiangZiLiChang), this.mHealthPoint / this.fullHealthPoint <= .2 && this.randomUseSkill(GameModel.SkillType.ZhuangJiaXiuFu), e != this.attackLockTarget && t - this.lastBeAttackedTime >= 2e3 && (this.lastBeAttackedTime = t, this.isFighting() ? this.checkSwitchTarget(e) && (this.checkChangeAttackPlayer(), this.moveToAttackTarget(e)) : this.checkCanCounterattack(e) ? (this.checkChangeAttackPlayer(), this.moveToAttackTarget(e)) : this.randomEscape()))
        }
    }
    class j {
        constructor() {
            this.manager = null, this.root = null, this.tankBaseSprite3DList = null, this.tankTurretSprite3DList = null, this.uavSprite3DList = null, this.allRobots = null, this.userList = null, this.aiList = null, this.nearbyAttackTargetList = []
        }
        static get instance() {
            return null == j._instance && (j._instance = new j), j._instance
        }
        initRobot(e) {
            this.manager = e, this.root = e.root, this.allRobots = [];
            let t = GameConfig.getCurrentDuanInfo(),
                i = this.aiList.length;
            for (let e = 0; e < i; e++) {
                let i = this.aiList[e],
                    a = this.randomTankPosition(0, !0),
                    s = i.tankId,
                    o = GameConfig.getTankInfo(s),
                    n = this.createRobot(a, s, o.type, i.uavId);
                this.userList[e] && (n.nickname = this.userList[e].nickname, n.avatar = this.userList[e].icon);
                let r = i.ailogicId;
                n.ailogicInfo = GameConfig.getAilogicInfo(r), n.initRobotData(t), this.allRobots.push(n)
            }
            this.randomAttackPlayer(null)
        }
        setSprite3Ds(e, t, i) {
            this.tankBaseSprite3DList = e, this.tankTurretSprite3DList = t, this.uavSprite3DList = i
        }
        setUserList(e) {
            this.userList = e
        }
        setAIList(e) {
            this.aiList = e
        }
        randomTankPosition(e = 0, t = !1) {
            let i = MapManager.width,
                a = MapManager.height,
                s = ex.rand(0, i - 1),
                o = ex.rand(0, a - 1),
                n = o * i + s;
            if (MapManager.fastAstar.map[n].block) return this.randomTankPosition(e, t);
            let r = MapManager.convertTo3DPos(s, o),
                l = ex.v3temp(r.x, 0, r.y);
            if (e >= 20) return l;
            if (t) {
                let i = this.manager.currTank;
                if (ex.pDistancev3(i.position, l) <= GameModel.TankRefreshDistance) return this.randomTankPosition(++e, t)
            }
            if (this.allRobots)
                for (let i = this.allRobots.length; i--;) {
                    let a = this.allRobots[i];
                    if (ex.pDistancev3(a.position, l) <= GameModel.TankRefreshDistance) return this.randomTankPosition(++e, t)
                }
            return l
        }
        createRobot(e, t, i, a) {
            let s = GameConfig.getUAVInfo(a),
                o = this.createTank(e, t, i, s, K);
            return o.robotManager = this, this.root.addChild(o.root), o
        }
        createTank(e, t, i, a, s) {
            let o = this.getTankBase(i),
                n = Laya.Sprite3D.instantiate(o.getChildAt(0)),
                r = n.addComponent(s);
            r.tankId = t, r.root = n, r.position = e;
            let l = this.getTankTurret(t),
                h = Laya.Sprite3D.instantiate(l.getChildAt(0));
            if (r.addTurret(h), a) {
                let e = this.getUAV(a.type),
                    t = Laya.Sprite3D.instantiate(e.getChildAt(0));
                r.setUAV(t, a)
            }
            return r.initialize(), r
        }
        getTankBase(e) {
            for (let t = 0; t < this.tankBaseSprite3DList.length; t++)
                if (this.tankBaseSprite3DList[t].type == e) return this.tankBaseSprite3DList[t].sprite3D;
            return console.warn("未获取到坦克底座节点:", e), this.tankBaseSprite3DList[0].sprite3D
        }
        getTankTurret(e) {
            for (let t = 0; t < this.tankTurretSprite3DList.length; t++)
                if (this.tankTurretSprite3DList[t].type == e) return this.tankTurretSprite3DList[t].sprite3D;
            return console.warn("未获取到坦克炮塔节点:", e), this.tankTurretSprite3DList[0].sprite3D
        }
        getUAV(e) {
            for (let t = 0; t < this.uavSprite3DList.length; t++)
                if (this.uavSprite3DList[t].type == e) return this.uavSprite3DList[t].sprite3D;
            return console.warn("未获取到无人机节点:", e), this.uavSprite3DList[0].sprite3D
        }
        hasRobot() {
            for (let e = 0; e < this.allRobots.length; e++)
                if (!this.allRobots[e].isDie()) return !0;
            return !1
        }
        getRobotCount() {
            let e = 0;
            for (let t = 0; t < this.allRobots.length; t++) this.allRobots[t].isDie() || e++;
            return e
        }
        randomAttackPlayer(e) {
            let t = [];
            for (let i = 0; i < this.allRobots.length; i++) {
                let a = this.allRobots[i];
                a == e || a.isDie() || t.push(i)
            }
            if (t.length > 0) {
                let e = t[ex.rand(0, t.length - 1)];
                return this.allRobots[e].setIsAttackPlayer(!0), !0
            }
            return !1
        }
        findNearbyAttackTarget(e, t, i, a, s = !1) {
            let o = this.manager.currTank;
            if (s) return o;
            t = null != t ? t : e.attackDistance;
            let n = 0,
                r = this.nearbyAttackTargetList;
            r.splice(0, r.length);
            let l = !1,
                h = !1;
            for (let i = this.allRobots.length; i--;) {
                let a = this.allRobots[i];
                if (!a.isDie() && e != a) {
                    let i = a.getAttackLockTarget();
                    i && !i.isRobot && n++, ex.pDistancev3(a.position, e.position) <= t && (r.push(a), l = !0, a.isLowerHP && (h = !0))
                }
            }
            let d = !1;
            if (e.isRobot && n <= a && ex.pDistancev3(o.position, e.position) <= t && (r.push(o), d = !0, o.isLowerHP && (h = !0)), r.length > 0) {
                if (1 == i && d) return o;
                if (2 == i && l) {
                    let e = r.length;
                    return d && e--, r[ex.rand(0, e - 1)]
                }
                if (3 != i || !h) {
                    return r[ex.rand(0, r.length - 1)]
                }
                for (;;) {
                    let e = ex.rand(0, this.nearbyAttackTargetList.length - 1);
                    if (this.nearbyAttackTargetList[e].isLowerHP) return this.nearbyAttackTargetList[e]
                }
            }
            return null
        }
        findHitTarget(e, t, i) {
            for (let a = this.allRobots.length; a--;) {
                let s = this.allRobots[a];
                if (s != e && !s.isDie() && ex.getVec2Distance(t, s.position) <= i) return s
            }
            return null
        }
        findHitTargetList(e, t, i) {
            let a = [];
            for (let s = this.allRobots.length; s--;) {
                let o = this.allRobots[s];
                o == e || o.isDie() || ex.getVec2Distance(t, o.position) <= i && a.push(o)
            }
            return a
        }
        getGameOverRank(e) {
            let t = 0;
            for (let i = 0; i < this.allRobots.length; i++) {
                let a = this.allRobots[i];
                a.isDie() ? t++ : a.getHealthPoint() < e.getHealthPoint() && t++
            }
            return this.allRobots.length - t + 1
        }
        clear() {
            this.tankBaseSprite3DList && this.tankBaseSprite3DList.forEach(e => {
                e.sprite3D.destroy()
            }), this.tankTurretSprite3DList && this.tankTurretSprite3DList.forEach(e => {
                e.sprite3D.destroy()
            }), this.uavSprite3DList && this.uavSprite3DList.forEach(e => {
                e.sprite3D.destroy()
            }), this.allRobots && (console.log("clear robots"), this.allRobots.forEach(e => {
                e.clear()
            }), this.allRobots = null)
        }
    }
    j._instance = null;
    class Y {
        constructor(e, t, i) {
            this.root = null, this.root2d = null, this.scene3d = null, this.gameUI = null, this.gameTime = 0, this.currTank = null, this.allTankMaterials = null, this.tankShadowSprite3D = null, this.deathEffectMap = new Map, this.gameState = GameModel.GameState.None, this.gameEndCallback = null, this.showAddTipsCount = 0, this.m_HitResult = new Laya.HitResult, this.m_StartPoint = ex.v2(), this.m_EndPoint = ex.v2(), this.m_MoveDirection = ex.v2(), this.gameUI = e, this.gameUI.camera.manager = this, this.scene3d = e.scene3d, this.loadMaterials(), this.createRoot2d(), Laya.timer.frameLoop(1, this, this.onUpdate)
        }
        loadMaterials() {}
        createRoot2d() {
            this.root2d = new Laya.Sprite, this.gameUI.numChildren > GameModel.Scene3DZIndex && this.gameUI.addChildAt(this.root2d, GameModel.Scene3DZIndex + 1)
        }
        initGame(e) {
            this.gameEndCallback = e, this.gameState = GameModel.GameState.Ready, this.gameTime = 0, this.deathEffectMap.clear(), this.currTank = this.createTank(), this.gameUI.camera.followAtTarget = this.currTank.root, this.gameUI.camera.startPreviewAnimation(), j.instance.initRobot(this)
        }
        transparentSubChild(e) {
            let t = e.numChildren;
            for (let i = 0; i < t; i++) {
                let t = e.getChildAt(i);
                if (t.name.indexOf("Yingzi") >= 0) {
                    t.meshRenderer.material.renderMode = Laya.BlinnPhongMaterial.RENDERMODE_TRANSPARENT
                }
            }
        }
        createTank() {
            let e = GameConfig.usingTank,
                t = GameConfig.getTankInfo(e),
                i = GameConfig.currFightUAV,
                a = GameConfig.getUAVInfoWithLevel(i, GameData.getUAVLevel(i));
            console.log("current tankId:", e, "tank type:", t.type);
            let s = j.instance.randomTankPosition(),
                o = j.instance.createTank(s, e, t.type, a, _);
            return this.root.addChild(o.root), o
        }
        createBullet(e, t) {
            let i = this.root,
                a = z.instance.createBullet(t);
            return i.addChild(a.root), a.position = e, a.initialize(), a
        }
        createUAVBullet(e, t = 0) {
            let i = this.root,
                a = z.instance.createUAVBullet(t);
            return i.addChild(a.root), a.position = e, a.initialize(), a
        }
        createTankShadow() {
            return Laya.Sprite3D.instantiate(this.tankShadowSprite3D.getChildAt(0))
        }
        onUpdate() {
            if (ex.isValidTimerDelta() && this.isGameRunning()) {
                let e = Laya.timer.delta;
                this.gameTime += e, this.refreshGameTime();
                for (let e of this.deathEffectMap) {
                    let t = e[1];
                    if (t && t.spine && t.spine.visible) {
                        let e = this.gameUI.convertToVec2(t.position);
                        t.spine.pos(e.x, e.y)
                    }
                }
            }
        }
        leftGameTime() {
            let e = 1e3 * GameConfig.GameConf.time - this.gameTime;
            return e < 0 ? 0 : e
        }
        refreshGameTime() {
            let e = this.leftGameTime();
            e <= 0 && this.checkGameOver(), this.gameUI.refreshGameTime(e)
        }
        fire() {
            this.currTank && this.currTank.fire()
        }
        stopFire() {
            this.currTank && this.currTank.stopFire()
        }
        showTipsLabel(e, t, i, a) {
            let s = Laya.Pool.getItemByClass("tipsLbl", Laya.Label);
            s.text = e, s.color = "#FF0000", s.font = t, s.fontSize = 20, s.pos(i.x, i.y), Laya.stage.addChild(s), Laya.Tween.to(s, {
                y: s.y - 100
            }, 800, null, Laya.Handler.create(null, () => {
                s.removeSelf(), Laya.Pool.recover("tipsLbl", s), a && a()
            }))
        }
        showBloodTipsLabel(e, t, i) {
            if (Utils.checkInTheScreen(i) && this.showAddTipsCount < 20) {
                this.showAddTipsCount++;
                let a = t ? "+" : "";
                a += Math.ceil(e);
                let s = t ? GameModel.BLOOD_DOUBLE : GameModel.BLOOD_WHITE;
                this.showTipsLabel(a, s, i, () => {
                    this.showAddTipsCount--
                })
            }
        }
        recoveryBullet(e) {
            z.instance.recoveryBullet(e)
        }
        recoveryUAVBullet(e) {
            z.instance.recoveryUAVBullet(e)
        }
        hasRobot() {
            return j.instance.hasRobot()
        }
        refreshLeftBullet(e) {
            this.gameUI.refreshLeftBullet(e)
        }
        showGameTips(e, t, i) {
            this.gameUI.showGameTips(e, t, i)
        }
        showBombEffect(e, t, i) {
            let a = this.gameUI.convertToVec2(i),
                s = a.x,
                o = a.y,
                n = this.deathEffectMap.get(t);
            if (n) n.spine && (i.cloneTo(n.position), n.spine.visible = !0, n.spine.pos(s, o), n.spine.play(0, !1, !0));
            else {
                let a = new Laya.Templet;
                this.deathEffectMap.set(t, {
                    templet: a,
                    spine: null,
                    position: ex.v3(i)
                }), a.on(Laya.Event.COMPLETE, this, () => {
                    let e = a.buildArmature(0);
                    e.pos(s, o), this.root2d.addChild(e), e.play(0, !1), e.player.on(Laya.Event.STOPPED, null, () => {
                        console.log("STOPPED"), e.visible = !1
                    }), this.deathEffectMap.get(t).spine = e
                }), a.loadAni(e)
            }
        }
        showDeathEffect(e, t) {
            let i = "subgame/Tank_Burst/" + ("Tanke_" + ex.formatNumber(e, 2)) + "/skeleton.sk";
            this.showBombEffect(i, e, t)
        }
        showSkillEffect(e, t) {
            this.showBombEffect("subgame/uav/Aerocraft5/Ef_Skill_Tanke/skeleton.sk", e, t)
        }
        raycastWall(e, t) {
            let i = ex.v3temp(e.x + t.x, e.y, e.z + t.y);
            return this.raycastWallFromTo(e, i)
        }
        raycastWallFromTo(e, t) {
            return this.raycastFromTo(e, t, GameModel.CollisionGroupWall)
        }
        raycastFromTo(e, t, i) {
            return i = null != i ? i : Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER, this.scene3d.physicsSimulation.raycastFromTo(e, t, this.m_HitResult, Laya.Physics3DUtils.COLLISIONFILTERGROUP_ALLFILTER, i), this.m_HitResult.succeeded ? this.m_HitResult : null
        }
        findNearbyAttackTarget(e) {
            return j.instance.findNearbyAttackTarget(e)
        }
        findHitTarget(e, t) {
            let i = .6 * GameModel.TankWidth;
            return e.isRobot && !this.currTank.isDie() && ex.getVec2Distance(t, this.currTank.position) <= i ? this.currTank : j.instance.findHitTarget(e, t, i)
        }
        findHitTargetList(e, t, i) {
            i = null != i ? i : .6 * GameModel.TankWidth;
            let a = null;
            e.isRobot && (this.currTank.isDie() || ex.getVec2Distance(t, this.currTank.position) <= i && (a = this.currTank));
            let s = j.instance.findHitTargetList(e, t, i);
            return a && s.push(a), s
        }
        getTankMaterial(e) {
            let t = 0;
            if ((t = e <= 12 ? 1 : e <= 22 ? 2 : 3) > 0) {
                let e = "tank0" + t;
                for (let t = 0; t < this.allTankMaterials.length; t++)
                    if (this.allTankMaterials[t].alias == e) return this.allTankMaterials[t].material
            }
            return null
        }
        checkGameOver() {
            let e = j.instance.getGameOverRank(this.currTank);
            this.gameover(1 == e, e)
        }
        touchStart(e, t) {
            this.m_StartPoint.x = e, this.m_StartPoint.y = t
        }
        touchMove(e, t) {
            this.m_EndPoint.x = e, this.m_EndPoint.y = t, ex.pDistance(this.m_StartPoint, this.m_EndPoint) >= 30 && (ex.pSub(this.m_EndPoint, this.m_StartPoint, this.m_MoveDirection), this.currTank.changeDirection(this.m_MoveDirection))
        }
        touchEnd() {
            this.currTank && this.isGameRunning() && this.currTank.stopMove()
        }
        changeDirection(e) {
            this.currTank && (0 == e.x && 0 == e.y ? this.currTank.stopMove() : e.x == this.m_MoveDirection.x && e.y == this.m_MoveDirection.x || (e.cloneTo(this.m_MoveDirection), this.currTank.changeDirection(this.m_MoveDirection)))
        }
        startGame() {
            this.gameState = GameModel.GameState.Running
        }
        pauseGame() {
            this.gameState = GameModel.GameState.Pause
        }
        resumeGame() {
            this.gameState = GameModel.GameState.Running
        }
        isGameReady() {
            return this.gameState == GameModel.GameState.Ready
        }
        isGamePause() {
            return this.gameState == GameModel.GameState.Pause
        }
        isGameRunning() {
            return this.gameState == GameModel.GameState.Running
        }
        isGameEnd() {
            return this.gameState == GameModel.GameState.End
        }
        reviveGame() {
            this.startGame(), this.currTank.revive()
        }
        setMaterials(e) {
            this.allTankMaterials = e
        }
        setSprite3DList(e) {
            let t = [],
                i = [],
                a = [],
                s = [],
                o = [];
            e.forEach((e, n) => {
                GameModel.Sprite3DType.TankBase == e.alias ? t.push({
                    type: e.type,
                    sprite3D: e.sprite3D
                }) : GameModel.Sprite3DType.TankTurret == e.alias ? i.push({
                    type: e.type,
                    sprite3D: e.sprite3D
                }) : GameModel.Sprite3DType.Aerocraft == e.alias ? a.push({
                    type: e.type,
                    sprite3D: e.sprite3D
                }) : GameModel.Sprite3DType.Ef_PaoDan == e.alias ? (Utils.changeParticleRenderMode(e.sprite3D), s.push({
                    type: e.type,
                    sprite3D: e.sprite3D
                })) : GameModel.Sprite3DType.Aerocraft_PaoDan == e.alias ? (Utils.changeParticleRenderMode(e.sprite3D), o.push({
                    type: e.type,
                    sprite3D: e.sprite3D
                })) : e.alias == GameModel.Sprite3DType.TankShadow && (this.tankShadowSprite3D = e.sprite3D, this.transparentSubChild(e.sprite3D))
            }), z.instance.initSprite3Ds(s, o), j.instance.setSprite3Ds(t, i, a)
        }
        useSkill(e) {
            return !!this.currTank && this.currTank.useSkill(e)
        }
        clear() {
            this.gameState = GameModel.GameState.None, this.currTank && this.currTank.clear(), this.tankShadowSprite3D && this.tankShadowSprite3D.destroy(), j.instance.clear(), z.instance.clear(), this.root.destroy(), this.deathEffectMap.forEach(e => {
                e.templet.destroy(), e.spine && e.spine.destroy()
            }), Utils.clearRes("subgame/sprite3d"), Utils.clearRes("subgame/Tank_Effect"), Utils.clearRes("subgame/Tanke_Model")
        }
        showWinAnimation() {}
        gameover(e, t) {
            if (console.log("game over", e, t), e && this.showWinAnimation(), this.gameState != GameModel.GameState.End) {
                this.gameState = GameModel.GameState.End;
                let i = 1500;
                Laya.timer.once(i, this, () => {
                    this.gameEndCallback && this.gameEndCallback(e, t)
                })
            }
        }
    }
    class q extends Laya.Script {
        constructor() {
            super(...arguments), this.root = null, this.gameUI = null, this.content = null, this.overBg = null,
            this.videoIcon = null, this.starList = [], this.isWin = !1, this.rank = 0, this.rewardGold = 0, 
            this.rewardGem = 0, this.duanReward = 0, this.duanSpine = null, this.selectedRunning = !1, 
            this.btnShowAd = null, this.adButton = null
        }
        onAwake() {
            this.pageName = "结算", console.log("GameOver onAwake"), this.root = this.owner, 
            this.root.width = Laya.stage.width, this.root.height = Laya.stage.height;
            let e = this.root.getChildByName("bg");
            e.width = this.root.width, e.height = this.root.height, 
            this.content = this.root.getChildByName("content");
            for (let e = 0; e < 3; e++) {
                let t = this.content.getChildByName("star" + (e + 1));
                this.starList.push(t)
            }
            this.addStarLabel.font = GameModel.OVER_FONT, this.nextRewardLabel.font = GameModel.OVER_FONT, 
            this.rewardGemLabel.font = GameModel.OVER_FONT, this.rewardGoldLabel.font = GameModel.OVER_FONT, 
            this.btnContinue.clickHandler = new Laya.Handler(this, this.onBackHomeClick), 
            this.btnAddStar.clickHandler = new Laya.Handler(this, this.onAddStarClick), 
            this.btnAddStar.tag = "增加一星", this.videoIcon = this.btnAddStar.getChildAt(0), 
            this.btnShareVideo && (GA.isPlatform([GA.Platform.ByteDance, GA.Platform.Kwaigame]) ? 
            (this.btnShareVideo.clickHandler = new Laya.Handler(this, this.onShareVideoClick), 
            this.btnShareVideo.visible = !0, this.btnContinue.pos(520, 610)) : this.btnShareVideo.visible = !1), 
            this.root.visible = !1
        }
        gameEnd(e, t, i) {
            if (this.root.visible = this.root.active = !0, this.gameUI = e, this.isWin = t, this.rank = i, t ? GameConfig.winTimes >= 0 ? GameConfig.winTimes++ : GameConfig.winTimes = 0 : GameConfig.winTimes <= 0 ? GameConfig.winTimes-- : GameConfig.winTimes = 0, this.duanReward = 0, this.btnShareVideo && (this.btnShareVideo.disabled = !1), this.btnAddStar.disabled = !1, G.isWeChat()) {
                let e = G.isNextRewardVideo(this.pageName, this.btnAddStar.tag) ? "video" : "share";
                this.videoIcon.skin = `resources/game/icon_${e}.png`
            } else this.videoIcon.skin = "resources/game/icon_video_tt.png";
            this.content.visible = !1;
            let a = this.showOverAni();
            Laya.timer.once(1700, this, () => {
                this.overBg.visible = !1, a && a.templet && (a.stop(), a.templet.destroy()), this.showResult()
            }), GameConfig.currFightUAV > 0 && GameData.updateUseUAVTime(GameConfig.currFightUAV), G.enterPageEvent({
                page: this.pageName,
                existVideo: !0,
                existBanner: !0
            });
            let s = GA.PA.getSystemInfoSync(),
                o = GA.PA.getMenuButtonBoundingClientRect().bottom;
            AdManager.showCustomAd({
                tag: Model.AdTag.VerticalList,
                style: {
                    top: o + 2,
                    left: s.screenWidth - 90
                }
            })
        }
        showOverAni() {
            let e = new Laya.Skeleton;
            if (e.load("resources/spine/over/skeleton.sk", Laya.Handler.create(this, () => {
                    e.pos(this.root.width / 2, this.root.height / 2), this.root.addChild(e), e.play(0, !1)
                })), this.overBg) this.overBg.visible = !0;
            else {
                let e = new Laya.Image("resources/common/black.png");
                e.sizeGrid = "2,2,2,2", e.size(this.root.width, this.root.height), this.root.addChild(e), this.overBg = e
            }
            return SoundManager.playSound(Model.AudioUrl.GameOver), e
        }
        showResult() {
            let e = this.isWin,
                t = this.rank;
            this.content.visible = !0;
            let i = GameConfig.getTankInfo(GameData.unlockTankId),
                a = GameConfig.getCurrentDuanInfo();
            this.refreshStar(), this.refreshNextDuanRewardGem(a), this.rankLabel.text = "Your rank: " + t, 
            console.log("rank:", this.rankLabel.text);
            let s = Math.ceil(i.buy / i.goldcount);
            if (e) this.addStarLabel.text = "加一星", this.rewardGem = 10, this.rewardGold = s, this.addStar();
            else {
                this.addStarLabel.text = "减一星", this.rewardGem = 4, this.rewardGold = Math.ceil(s / 10);
                let e = GameConfig.getDuanStar(),
                    t = GameData.duanStar;
                GameData.subStar(), t > 0 && Laya.timer.once(1e3, this, () => {
                    this.showSubStarAnimation(e, t)
                })
            }
            if (GameData.addGold(this.rewardGold), GameData.addGem(this.rewardGem), this.refreshRewardGem(), this.rewardGoldLabel.text = GA.formatNumber(this.rewardGold), this.showNativeAd(), GuideUtils.showStep == Model.GuideStep.BackHome) {
                let e = Utils.localToGlobal(this.btnContinue.parent, this.btnContinue.x, this.btnContinue.y);
                GuideUtils.showBackHome(e.x, e.y, this.btnContinue.width, this.btnContinue.height)
            }
        }
        refreshRewardGem() {
            this.rewardGemLabel.text = "" + (this.rewardGem + this.duanReward)
        }
        refreshNextDuanRewardGem(e) {
            var t, i;
            let a = GameConfig.getNextRewardDuan(),
                s = null !== (t = null == a ? void 0 : a.reward) && void 0 !== t ? t : 0,
                o = null !== (i = null == a ? void 0 : a.ranktype) && void 0 !== i ? i : e.ranktype;
            this.nextRewardLabel.text = "" + s, this.nextDuanNameLabel.skin = "resources/gameover/duan/" + o + ".png"
        }
        showNewDuanIcon(e) {
            e = null != e ? e : GameConfig.getCurrentDuanInfo(), this.duanIcon.skin = "resources/gameover/duan/0" + e.ranktype + ".png", this.duanNameLabel.skin = "resources/gameover/duan/" + e.ranktype + ".png", this.refreshNextDuanRewardGem(e)
        }
        addStar() {
            let e = GameConfig.getCurrentDuanInfo(),
                t = GameConfig.getDuanStar(),
                i = GameData.duanStar;
            GameData.addStar();
            let a = GameConfig.getCurrentDuanInfo();
            if (a.id > e.id && GameData.unlockDuan(a.id) && a.reward > 0 && (this.duanReward = a.reward, GameData.addGem(this.duanReward), G.showToast({
                    title: "поздравления " + this.duanReward + " алмаз"
                }), this.refreshRewardGem()), i < GameConfig.DuanStarMax) {
                let e = 1e3,
                    s = !1;
                t + 1 > GameModel.DUAN_STAR && (e += 2e3, s = !0, this.showUpgradeStarAnimation(a, 1)), Laya.timer.once(e, this, () => {
                    s && (this.duanIcon.visible = !0, this.showNewDuanIcon()), this.showStarAnimation(t, i)
                })
            }
        }
        showStarAnimation(e, t, i = 0, a = 1) {
            try {
                if (e + 1 > GameModel.DUAN_STAR) {
                    let i = GameConfig.getDuanInfoWithStar(t + 1);
                    e = GameConfig.getDuanStar(t + 1), console.log("新段位:", i.name), this.starList.forEach(e => {
                        e.skin = "resources/gameover/star_empty.png"
                    })
                } else e++;
                let s = e - 1;
                s < this.starList.length && (this.starList[s].skin = "resources/gameover/star_full.png"), G.vibrateShort(), console.log("get star index:", i, "current star:", e), i + 1 < a && Laya.timer.once(500, this, () => {
                    this.showStarAnimation(e, ++t, ++i, a)
                })
            } catch (e) {
                console.warn(e)
            }
        }
        showSubStarAnimation(e, t, i = 0, a = 1) {
            try {
                if (e - 1 <= 0) {
                    let i = GameConfig.getDuanInfoWithStar(t - 1);
                    e = GameConfig.getDuanStar(t - 1), console.log("降段位:", i.name), GameData.duanStar > 0 && this.starList.forEach(e => {
                        e.skin = "resources/gameover/star_full.png"
                    }), this.showNewDuanIcon(i)
                } else e--;
                let s = e;
                s >= 0 && s < this.starList.length && (this.starList[s].skin = "resources/gameover/star_empty.png"), G.vibrateShort(), console.log("sub star index:", i, "current star:", e), i + 1 < a && Laya.timer.once(500, this, () => {
                    this.showSubStarAnimation(e, --t, ++i, a)
                })
            } catch (e) {
                console.warn(e)
            }
        }
        refreshStar() {
            let e = GameConfig.getCurrentDuanInfo();
            this.duanIcon.skin = "resources/gameover/duan/0" + e.ranktype + ".png", this.duanNameLabel.skin = "resources/gameover/duan/" + e.ranktype + ".png";
            let t = GameConfig.getDuanStar();
            this.starList.forEach((e, i) => {
                e.skin = t > i ? "resources/gameover/star_full.png" : "resources/gameover/star_empty.png"
            })
        }
        showUpgradeStarAnimation(e, t) {
            let i = ["resources/gameover/duan/0" + GameConfig.DuanList[e.rank - 1 - t].ranktype + ".png", "resources/gameover/duan/0" + e.ranktype + ".png"];
            Laya.loader.load(i, Laya.Handler.create(this, () => {
                if (this.duanIcon.visible = !1, this.duanSpine) this.setDuanSpineSlot(i[0], i[1]), this.duanSpine.play(0, !1);
                else {
                    let e = new Laya.Templet;
                    e.on(Laya.Event.COMPLETE, this, () => {
                        let t = e.buildArmature(1);
                        t.pos(this.duanIcon.x, this.duanIcon.y), this.content.addChild(t), t.play(0, !1), t.on(Laya.Event.LABEL, this, e => {
                            e && "grade" == e.name && SoundManager.playSound(Model.AudioUrl.DuanGrade)
                        }), this.duanSpine = t, this.setDuanSpineSlot(i[0], i[1])
                    }), e.loadAni("resources/spine/duan/skeleton.sk")
                }
            }))
        }
        setDuanSpineSlot(e, t) {
            this.duanSpine.setSlotSkin("1", Laya.Loader.getRes(e)), this.duanSpine.setSlotSkin("2", Laya.Loader.getRes(t)), this.duanSpine.setSlotSkin("3", Laya.Loader.getRes(t))
        }
        onDoulbePickClick() {}
        turnToShow(e, t = 0) {}
        close() {
            this.root.visible = this.root.active = !1, G.closePage({
                page: this.pageName
            }), AdManager.hideBannerWithTimes(), AdManager.hideCustomAd(Model.AdTag.VerticalList), AdManager.checkReloadNativeAd()
        }
        onUpgradeClick() {
            this.close(), this.gameUI.onUpgradeLevel(), G.clickEvent(this.pageName, "我要变强", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        doBackHome() {
            this.close(), this.gameUI.onBackHome()
        }
        onShareVideoClick() {
            RecorderManager.shareVideo(() => {
                this.btnShareVideo.disabled = !0, GameData.addGem(100), G.showToast({
                    title: "Successful screen recording and publishing, get 100 diamonds"
                })
            })
        }
        onAddStarClick() {
            G.rewardOperation(this.pageName, this.btnAddStar.tag, () => {
                this.addStar(), this.btnAddStar.disabled = !0
            }), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onBackHomeClick() {
            ShowInter(()=>{
                GuideUtils.showStep == Model.GuideStep.BackHome && GuideUtils.destroy(), G.clickEvent(this.pageName, "返回首页", "other"), this.doBackHome(), ProjectConfig.AdConfig.youxijieshu_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd(), SoundManager.playSound(Model.AudioUrl.Click);
            });
        }
        initOPPO() {
            if (this.adButton = this.content.getChildByName("adButton"), !this.adButton) return;
            this.adButton.clickHandler = new Laya.Handler(this, this.onShowAdClick), this.btnShowAd = this.content.getChildByName("btn_show"), this.btnShowAd.clickHandler = new Laya.Handler(this, this.onShowAdClick), this.adButton.getChildByName("btn_ad_close").clickHandler = new Laya.Handler(this, this.onCloseAdClick)
        }
        showNativeAd() {
            if (this.adButton)
                if (AdManager.isNativeReady() && !G.underCheck) {
                    this.adButton.visible = this.btnShowAd.visible = !0;
                    try {
                        let e = AdManager.getNativeAd();
                        AdManager.reportAdShow(e.adId), e.imgUrlList.length > 0 ? this.adButton.skin = e.imgUrlList[0] : e.iconUrlList.length > 0 && (this.adButton.skin = e.iconUrlList[0])
                    } catch (e) {}
                } else this.adButton.skin = null, this.adButton.visible = this.btnShowAd.visible = !1, G.underCheck || AdManager.reloadNativeAd()
        }
        hasNativeAd() {
            return !!this.adButton
        }
        onShowAdClick() {
            if (this.adButton.visible) {
                G.clickEvent(this.pageName, "去看看", "other");
                let e = AdManager.getNativeAd();
                e && AdManager.reportAdClick(e.adId)
            }
        }
        onCloseAdClick() {
            this.adButton.visible = this.btnShowAd.visible = !1
        }
    }
    class Z extends I.scene.GameSceneUI {
        constructor() {
            super(...arguments), this.scene3d = null, this.camera = null, this.light = null, this.manager = null, this.m_SceneNode = null, this.gameOver = null, this.skillButton = null, this.tipsTimes = 0, this.reviveTimes = 0, this.lobbyTank = null, this.currtank = 0, this.tankVisible = !1, this.tempVec2 = ex.v2(), this.m_StartPoint = ex.v2(), this.m_TouchId = -1, this.keyDirection = ex.v2()
        }
        onAwake() {
            console.log("GameUI onAwake"), Z.instance = this, this.width = Laya.stage.width, this.height = Laya.stage.height, this.pageName = "游戏中", this.initListener(), this.init3DScene(), this.initSprite()
        }
        initListener() {
            this.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown), this.on(Laya.Event.MOUSE_MOVE, this, this.onMouseMove), this.on(Laya.Event.MOUSE_UP, this, this.onMouseUp), this.on(Laya.Event.MOUSE_OUT, this, this.onMouseOut), G.isPreview && (Laya.stage.on(Laya.Event.KEY_DOWN, this, this.onKeyDown), Laya.stage.on(Laya.Event.KEY_UP, this, this.onKeyUp))
        }
        initSprite() {
            let e = this.getChildByName("bg");
            e.width = this.width, e.height = this.height, this.topNode.active = !1, this.timeLabel && (this.timeLabel.text = ""), this.centerNode.active = !1, this.centerNode.x = (Laya.stage.width - this.centerNode.width) / 2, this.bottomNode.y = Laya.stage.height - this.bottomNode.height, this.skillButton = this.skill_bg, this.skillButton.gameUI = this, this.leftBulletLabel.text = "0", this.leftBulletLabel.font = GameModel.TIMER_WHITE, this.btnAttack.visible = !1, this.attackPad.on(Laya.Event.MOUSE_DOWN, this, this.onFireDown), this.attackPad.on(Laya.Event.MOUSE_UP, this, this.onFireUp), this.attackPad.on(Laya.Event.MOUSE_OUT, this, this.onFireOut), this.btnAttack.on(Laya.Event.MOUSE_DOWN, this, this.onFireDown), this.btnAttack.on(Laya.Event.MOUSE_UP, this, this.onFireUp), this.btnAttack.on(Laya.Event.MOUSE_OUT, this, this.onFireOut), this.showGamePad(!1), this.showLobby(), GameInfo.isNewUser || Laya.timer.once(1e3, this, this.installShortcut)
        }
        installShortcut() {
            GA.isPlatform([GA.Platform.OPPO, GA.Platform.Vivo]) ? GA.PA.hasShortcutInstalled({
                success: function(e) {
                    0 == e && GA.PA.installShortcut({})
                },
                fail: function(e) {},
                complete: function() {}
            }) : G.isQQ() && G.isAndroidDevice() && GA.PA.saveAppToDesktop({})
        }
        showLobby() {
            this.setGameVisible(!1), D.show(this), this.camera && (this.camera.orthographic = !0, this.camera.showLobby())
        }
        initGameOver() {
            let e = "prefab";
            GameInfo.isShowNativedAd() && G.isLongScreen() && (e = "oppo");
            let t = e + "/GameOver.prefab";
            Laya.loader.load(t, Laya.Handler.create(this, e => {
                if (e) {
                    let t = new Laya.Prefab;
                    t.json = e;
                    let i = t.create();
                    this.addChild(i), this.gameOver = i.getComponent(q)
                }
            }), null, Laya.Loader.JSON)
        }
        showMoveGuide() {
            GuideUtils.showMove(this.width / 2, this.height - 200)
        }
        showAttackGuide() {
            GuideUtils.showStep == Model.GuideStep.Attack && GuideUtils.showAttack(this.width / 2 + 490, this.height - 150)
        }
        hideMoveGuide() {
            GuideUtils.showStep == Model.GuideStep.Move && GuideUtils.destroy()
        }
        hideAttackGuide() {
            GuideUtils.showStep == Model.GuideStep.AttackShown && GuideUtils.destroy()
        }
        setTapToStartVisible(e) {}
        init3DScene() {
            let e = this.addChildAt(new Laya.Scene3D, GameModel.Scene3DZIndex);
            this.scene3d = e;
            var t = e.addChild(new Laya.Camera(0, .3, 100));
            t.transform.translate(GameModel.CameraLobbyPos), t.transform.rotate(GameModel.CameraLobbyRotation, !0, !1), t.clearFlag = Laya.CameraClearFlags.DepthOnly, t.orthographic = !0, t.orthographicVerticalSize = 5.3, this.camera = t.addComponent(V);
            var i = e.addChild(new Laya.DirectionLight);
            i.transform.worldMatrix.setForward(ex.v3(0, -1, -1)), i.color = ex.v3(.3, .3, .3), i.intensity = .8, e.ambientColor = ex.v3(.7, .7, .7), this.light = i
        }
        showMatchNode(e) {
            this.matchNode.show(() => {
                e()
            })
        }
        show3DScene(e) {
            this.m_SceneNode = e, this.scene3d.addChild(e)
        }
        initGameManager() {
            return this.manager || (this.manager = new Y(this)), this.manager.root = this.m_SceneNode, this.manager
        }
        initGameScene() {
            this.manager.initGame((e, t) => {
                AdManager.hideCustomAd(Model.AdTag.SingleCustom), this.hideMoveGuide(), this.hideAttackGuide(), RecorderManager.stop();
                let i = this.manager.leftGameTime();
                if (!e && 0 == this.reviveTimes && i > 1e4) {
                    this.reviveTimes++;
                    try {
                        SoundManager.stopMusic()
                    } catch (e) {}
                    this.revive.showWithCallback(i => {
                        i ? (SoundManager.playMusic(Model.AudioUrl.BgmGame, 0), this.manager.reviveGame(), this.showCustomAd()) : this.showGameOver(e, t)
                    })
                } else this.showGameOver(e, t)
            }), RecorderManager.start(), G.enterPageEvent({
                page: this.pageName
            }), this.showCustomAd(), AdManager.hideBannerWithTimes()
        }
        showCustomAd() {
            AdManager.showCustomAd({
                tag: Model.AdTag.SingleCustom,
                style: {
                    top: 10,
                    left: 40
                }
            })
        }
        refreshGameTime(e) {
            this.timeLabel && (this.timeLabel.text = ex.formatSecondToMinute(e / 1e3), e < 3e4 && this.timeLabel.font != GameModel.TIMER_RED && (this.timeLabel.font = GameModel.TIMER_RED))
        }
        refreshLeftBullet(e) {
            this.leftBulletLabel && (this.leftBulletLabel.text = "" + e, e <= 0 ? this.leftBulletLabel.font != GameModel.TIMER_RED && (this.leftBulletLabel.font = GameModel.TIMER_RED) : this.leftBulletLabel.font != GameModel.TIMER_WHITE && (this.leftBulletLabel.font = GameModel.TIMER_WHITE))
        }
        showGameTips(e, t, i) {
            this.nicknameLabel.text = e, this.sourceAvatar.skin = t, this.targetAvatar.skin = i, this.tipsTimes++, this.tipsBg.visible = !0, Laya.timer.once(2e3, this, () => {
                --this.tipsTimes <= 0 && (this.tipsBg.visible = !1)
            })
        }
        onSkillClick(e) {
            return console.log("onSkillClick"), !!this.manager && this.manager.useSkill(e)
        }
        convertToVec2(e) {
            let t = ex.v4temp();
            return this.camera.viewportProject(e, t), ex.v2temp(t.x / Laya.stage.clientScaleX, t.y / Laya.stage.clientScaleY)
        }
        setGameVisible(e) {
            this.topNode.visible = e, this.miniMap.visible = e, this.centerNode.visible = e, this.bottomNode.visible = e, this.btnAttack.visible = e, e && (this.refreshGameTime(0), this.timeLabel.font = GameModel.TIMER_WHITE)
        }
        refreshGameUI() {
            this.skillButton.refresh()
        }
        clearMap() {
            this.reviveTimes = 0, this.manager.clear()
        }
        showLobbyTank(e, t, i, a) {
            let s = !1;
            if (e != this.currtank && (s = !0), this.tankVisible = !0, s) {
                this.currtank = 0, this.lobbyTank && (this.lobbyTank.clear(), this.lobbyTank = null);
                let s = "subgame";
                let o = GameConfig.getTankInfo(e),
                    n = "" + ex.formatNumber(o.type, 2),
                    r = s + "/Tanke_Model/Tanke/LayaScene_Chassis_" + n + "/Conventional/" + n + ".lh";
                Laya.Sprite3D.load(r, Laya.Handler.create(this, (e, n) => {
                    if (this.currtank == e)
                        if (n) {
                            if (n.transform.localRotationEulerY = -10, i) {
                                let e = n.transform.position;
                                i.cloneTo(e), n.transform.position = e
                            }
                            console.log("show lobby tank.");
                            let e = n.addComponent(x);
                            e.info = o, e.subpackage = s, e.root = n, e.setShowUAV(t, !1), n.active = this.tankVisible, this.lobbyTank = e, this.scene3d.addChild(n), a && a()
                        } else console.log("加载坦克失败,先进入游戏场景后才加载坦克.");
                    else console.log("已切换其它模型.")
                }, [e]))
            } else this.lobbyTank && (this.lobbyTank.root.active = !0, i && (this.lobbyTank.position = i), this.lobbyTank.setShowUAV(t, !0), a && a())
        }
        showTank(e, t, i, a) {
            this.showLobbyTank(e, t, i, a), this.currtank = e
        }
        hideTank() {
            this.lobbyTank && (this.lobbyTank.root.active = !1), this.tankVisible = !1
        }
        clearLobby() {
            this.currtank = 0, this.lobbyTank && (this.lobbyTank.clear(), this.lobbyTank = null)
        }
        showStartGameAni(e) {
            let t = new Laya.Skeleton;
            t.load("resources/spine/startgame/skeleton.sk", Laya.Handler.create(this, () => {
                t.pos(this.width / 2, this.height / 2), this.addChild(t), t.play(0, !1), t.player.on(Laya.Event.STOPPED, null, () => {
                    console.log("STOPPED"), t.templet.destroy(), t.destroy()
                })
            })), SoundManager.playSound(Model.AudioUrl.StartGame)
        }
        onStartGame() {
            try {
                SoundManager.stopMusic()
            } catch (e) {}
            this.gameOver || this.initGameOver(), this.setTapToStartVisible(!0), this.setGameVisible(!0), this.refreshGameUI(), this.clearLobby(), this.camera.orthographic = !1, this.camera.showPreview(() => {
                this.manager.startGame(), GameInfo.isNewUser && this.showMoveGuide(), SoundManager.playMusic(Model.AudioUrl.BgmGame, 0)
            }), this.showMatchNode(() => {
                this.showStartGameAni(), this.initGameScene()
            })
        }
        onUpgradeLevel() {}
        onBackHome() {
            this.showLobby();
        }
        onGotoSkill() {}
        onGameAgain() {
            this.onStartGame();
        }
        showGameOver(e, t) {
            console.log("showGameOver: ", e ? "true" : "false");
            try {
                SoundManager.stopMusic()
            } catch (e) {}
            this.clearMap(), this.gameOver.gameEnd(this, e, t), GameInfo.isNewUser && (GameInfo.isNewUser = !1);
            let i = GameData.battleTimes;
            GameData.passLevel();
            let a = e ? Model.EventType.GameSuccess : Model.EventType.GameFailed;
            G.closePage({
                page: this.pageName
            })
        }
        showGamePad(e, t) {
            this.gamepad.visible = e, e && t && this.gamepad.pos(t.x, t.y)
        }
        setGamepadControlPosition(e, t) {
            this.tempVec2.x = e, this.tempVec2.y = t;
            let i = this.gamepadControl.width / 2;
            ex.pDistance(this.m_StartPoint, this.tempVec2) <= i ? this.gamepadControl.pos(this.tempVec2.x - this.m_StartPoint.x + i, this.tempVec2.y - this.m_StartPoint.y + 88) : (ex.pNormalize(ex.pSub(this.tempVec2, this.m_StartPoint, this.tempVec2)), ex.pMult(this.tempVec2, i, this.tempVec2), this.gamepadControl.pos(this.tempVec2.x + i, this.tempVec2.y + i))
        }
        onFireDown(e) {
            this.manager && this.manager.isGameRunning() && (this.manager.fire(), this.hideAttackGuide())
        }
        onFireUp() {
            this.manager && this.manager.isGameRunning() && this.manager.stopFire()
        }
        onFireOut() {
            this.manager && this.manager.isGameRunning() && this.manager.stopFire()
        }
        onMouseDown(e) {
            if (G.isOhayoMiniGame && window.focus(), this.manager && this.manager.isGameEnd()) return void e.stopPropagation();
            if (e.target instanceof Laya.Button) return void e.stopPropagation();
            let t = Laya.stage.mouseX,
                i = Laya.stage.mouseY; - 1 == this.m_TouchId && (this.m_TouchId = e.touchId, this.manager && this.manager.isGameRunning() ? (this.hideMoveGuide(), this.showAttackGuide(), this.manager.touchStart(t, i), this.m_StartPoint.x = t, this.m_StartPoint.y = i, this.showGamePad(!0, this.m_StartPoint)) : this.lobbyTank && this.lobbyTank.touchStart(t, i))
        }
        onMouseMove(e) {
            if (this.m_TouchId == e.touchId) {
                let e = Laya.stage.mouseX,
                    t = Laya.stage.mouseY;
                this.manager && this.manager.isGameRunning() ? (this.manager.touchMove(e, t), this.setGamepadControlPosition(e, t)) : this.lobbyTank && this.lobbyTank.touchMove(e, t)
            }
        }
        onMouseUp(e) {
            this.m_TouchId == e.touchId && (this.lobbyTank ? this.lobbyTank.touchEnd() : this.manager && (this.manager.touchEnd(), this.showGamePad(!1)), this.m_TouchId = -1)
        }
        onMouseOut(e) {
            this.m_TouchId == e.touchId && (this.lobbyTank ? this.lobbyTank.touchEnd() : this.manager && (this.manager.touchEnd(), this.showGamePad(!1)), this.m_TouchId = -1)
        }
        onKeyDown(e) {
            switch (e.keyCode) {
                case Laya.Keyboard.W:
                    this.keyDirection.y = -1;
                    break;
                case Laya.Keyboard.A:
                    this.keyDirection.x = -1;
                    break;
                case Laya.Keyboard.S:
                    this.keyDirection.y = 1;
                    break;
                case Laya.Keyboard.D:
                    this.keyDirection.x = 1
            }
            this.manager && this.manager.isGameRunning() && this.manager.changeDirection(this.keyDirection)
        }
        onKeyUp(e) {
            switch (console.log("onKeyUp:" + e.keyCode), e.keyCode) {
                case Laya.Keyboard.W:
                    this.keyDirection.y = 0;
                    break;
                case Laya.Keyboard.A:
                    this.keyDirection.x = 0;
                    break;
                case Laya.Keyboard.S:
                    this.keyDirection.y = 0;
                    break;
                case Laya.Keyboard.D:
                    this.keyDirection.x = 0
            }
            this.manager && this.manager.isGameRunning() && this.manager.changeDirection(this.keyDirection)
        }
    }
    class Q extends Laya.Button {
        constructor() {
            super(...arguments), this.gameUI = null, this.progressBar = null, this.cover = null, this.icon = null, this.skillInfo = null, this.cdValieTime = 0, this.cdTime = 0
        }
        onAwake() {
            this.pageName = "游戏中", this.clickHandler = new Laya.Handler(this, this.onClick), this.icon = this.getChildByName("skill_icon"), this.cover = this.getChildByName("skill_cover"), this.progressBar = new Laya.Sprite, this.progressBar.pos(0, 0), this.cover.mask = this.progressBar, this.cover.visible = this.cover.active = !1, Laya.timer.frameLoop(1, this, this.onUpdate)
        }
        refresh() {
            this.visible = this.active = !1, this.skillInfo = null;
            let e = GameConfig.currFightUAV;
            if (e > 0) {
                let t = GameData.getUAVLevel(e),
                    i = GameConfig.getUAVInfoWithLevel(e, t);
                i && i.skill > 0 && (this.skillInfo = GameConfig.getSkillInfo(i.skill), this.skillInfo && this.skillInfo.cd > 0 && (this.visible = this.active = !0, this.icon.skin = `resources/game/skill_${this.skillInfo.type}.png`))
            }
        }
        onClick() {
            if (this.cdValieTime <= 0) {
                let e = this.skillInfo;
                this.gameUI.onSkillClick(e) && (this.cdValieTime = this.cdTime = e.cd, this.cover.visible = this.cover.active = !0, G.clickEvent(this.pageName, "使用技能", "other", e.name))
            } else console.log("技能冷却中")
        }
        onUpdate() {
            let e = this.gameUI.manager;
            e && (e.isGameRunning() ? this.cdValieTime > 0 && (this.cdValieTime -= Laya.timer.delta, this.refreshProgressBar(), this.cdValieTime <= 0 && (this.cover.visible = this.cover.active = !1, this.progressBar.graphics.clear())) : e.isGameEnd() && this.cdValieTime > 0 && (this.cdValieTime = 0, this.refreshProgressBar(), this.cover.visible = this.cover.active = !1, this.progressBar.graphics.clear()))
        }
        refreshProgressBar() {
            let e = (this.cdTime - this.cdValieTime) / this.cdTime * 360 - 90;
            this.progressBar.graphics.clear(), this.progressBar.graphics.drawPie(this.cover.width / 2, this.cover.height / 2, this.cover.height, e, 270, "#ff0000")
        }
    }
    const J = 110,
        X = 20,
        $ = 50,
        ee = J + X;
    class te extends Laya.Sprite {
        constructor() {
            super(...arguments), this.content = null, this.userBg = null, this.progressBar = null, this.progressLabel = null, this.closeCallback = null, this.userNodes = [], this.srvUserList = null, this.enterInterval = 0, this.enterIndex = 0, this.robotCount = 0, this.sceneIndex = 0, this.bSubpackageLoaded = !1, this.bUserLoaded = !1, this.bDataLoaded = !1, this.progressValue = 0
        }
        onAwake() {
            super.onAwake(), console.log("MatchNode onAwake"), this.pageName = "匹配", this.width = Laya.stage.width, this.height = Laya.stage.height;
            let e = this.getChildByName("bg");
            e.width = this.width, e.height = this.height;
            let t = this.getChildByName("content");
            /*t.x = (this.width - t.width) / 2,*/ this.content = t,
            t.width = this.width;
            this.userBg = t.getChildByName("user_bg"), this.progressBar = t.getChildByName("progressBar"), 
            this.progressLabel = t.getChildByName("progress_label"), 
            this.progressLabel.font = GameModel.MATCH_LOAD;
            let i = GameConfig.PlayerTotal;
            for (let e = 0; e < i; e++) {
                let e = new Laya.Image("resources/match/avatar_bg.png");
                this.userBg.addChild(e);
                let t = new Laya.Image;
                t.size(J - 10, J - 10), t.pos(5, 5), e.addChild(t);
                let i = new Laya.Label;
                i.size(J, 30), i.align = "center", i.fontSize = 20, i.color = "#FFFFFF", 
                i.overflow = "hidden", this.userBg.addChild(i), this.userNodes.push({
                    avatarBg: e,
                    nickname: i,
                    avatar: t
                })
            }
            Laya.timer.loop(100, this, this.onTimeUpdate, [100]), this.visible = this.active = !1
        }
        show(e) {
            var t;
            this.visible = this.active = !0, this.closeCallback = e, this.progressValue = 0, this.setProgressBar(), this.startTimer(), this.bDataLoaded = !1, this.bUserLoaded = !1, this.enterIndex = 0;
            let i = GameConfig.getCurrentDuanInfo();
            this.robotCount = Math.min(i.aiquantity, GameConfig.PlayerTotal - 1), this.refreshAvatarListPos(this.robotCount), this.refreshUserEnter("You", "resources/match/icon_avatar.png"), this.enterIndex++, this.loadUserList(this.robotCount), this.randomScene(), this.loadSubpackage("subgame", () => {
                this.loadMap(() => {
                    this.generalData()
                })
            }), G.enterPageEvent({
                page: this.pageName
            }), (null === (t = ProjectConfig.AdCheatConfig) || void 0 === t ? void 0 : t.AdCheatSwitch) && ProjectConfig.AdCheatConfig.MatchUIShowBannerSwitch && (AdManager.hideBanner(), AdManager.showBannerWithTimes(), Laya.timer.once(ProjectConfig.AdCheatConfig.MatchUIBannerHideTime, this, () => {
                AdManager.hideBannerWithTimes()
            }))
        }
        randomScene() {
            let e = 1;
            e = GameData.battleTimes < GameModel.SceneCount ? GameData.battleTimes + 1 : ex.rand(1, GameModel.SceneCount), this.sceneIndex = e
        }
        refreshAvatarListPos(e) {
            let t = e + 1;
            this.userBg.width = ee * t + 2 * $ - X, this.userBg.x = (this.content.width - this.userBg.width) / 2, this.userNodes.forEach((e, i) => {
                i < t ? (e.avatarBg.visible = e.nickname.visible = !0, e.avatarBg.pos($ + ee * i, 30), e.avatar.skin = "", e.nickname.pos(e.avatarBg.x, e.avatarBg.y + J + 8), e.nickname.text = "") : e.avatarBg.visible = e.nickname.visible = !1
            })
        }
        startTimer() {
            Laya.timer.loop(30, this, this.loopProgress)
        }
        loopProgress() {
            this.progressValue += .005, this.progressValue > .99 && (this.progressValue = .99), this.setProgressBar()
        }
        setProgressBar(e) {
            e = null != e ? e : this.progressValue, this.progressBar.value = e, this.progressLabel.text = Math.floor(100 * e) + "%"
        }
        hide() {
            this.visible = this.active = !1, j.instance.setUserList(this.srvUserList), this.closeCallback && this.closeCallback(), G.closePage({
                page: this.pageName
            })
        }
        checkLoadComplete() {
            this.bUserLoaded && this.bDataLoaded && (Laya.timer.clear(this, this.loopProgress), this.setProgressBar(1), Laya.timer.once(500, this, this.hide))
        }
        loadUserList(e) {
            if (G.isOhayoMiniGame()) {
                this.srvUserList = [];
                for (let t = 0; t < e; t++) this.srvUserList.push({
                    openid: "openid" + t,
                    icon: "resources/match/icon_avatar.png",
                    nickname: "Player " + ex.rand(1e3, 9999),
                    level: 1
                });
                this.randomUserEnter()
            } else API.request({
                url: "krq://game.17tcw.com/game/extra/getSomeRobots2",
                path: "",
                params: {
                    limit: e
                },
                success: t => {
                    t.responseIsSuccess() ? (this.srvUserList = t.data, this.randomUserEnter()) : this.showLoadUserFail(e, "玩家进入游戏失败(1),点击重试")
                },
                fail: () => {
                    this.showLoadUserFail(e, "玩家进入游戏失败(2),点击重试")
                }
            })
        }
        showLoadUserFail(e, t) {
            G.isPreview && console.log(t), G.showModal({
                title: "提示",
                content: t,
                showCancel: !1,
                confirmText: "重试",
                success: t => {
                    this.loadUserList(e)
                }
            })
        }
        refreshUserEnter(e, t) {
            if (console.log("user enter:", e), this.enterIndex < this.userNodes.length) {
                let i = this.userNodes[this.enterIndex];
                i.nickname.text = e, i.avatar.skin = t
            }
        }
        randomUserEnter() {
            this.enterInterval = ex.rand(100, 800)
        }
        onTimeUpdate(e) {
            if (this.enterInterval > 0 && (this.enterInterval -= e, this.enterInterval <= 0))
                if (this.enterIndex < this.srvUserList.length + 1) {
                    let e = this.enterIndex - 1,
                        t = this.srvUserList[e].nickname,
                        i = this.srvUserList[e].icon;
                    this.refreshUserEnter(t, i), this.enterIndex++, this.randomUserEnter()
                } else this.bUserLoaded = !0, this.checkLoadComplete()
        }
        loadSubpackage(e, t) {
            if (this.bSubpackageLoaded) return void(t && t());
            if (GA.isPlatform([GA.Platform.QQ, GA.Platform.ByteDance]) && "subgame" == e) return void(t && t());
            let i = GA.PA.loadSubpackage({
                name: e,
                success: e => {
                    this.bSubpackageLoaded = !0, t && t()
                },
                fail: i => {
                    GA.PA.showModal({
                        title: "提示",
                        content: "游戏分包下载失败，点击重试",
                        showCancel: !1,
                        confirmText: "重试",
                        success: () => {
                            this.loadSubpackage(e, t)
                        }
                    })
                },
                complete() {
                    console.log("subpackage complete.")
                }
            });
            G.isQQ() && "devtools" == GA.PA.getSystemInfoSync().platform ? t && t() : i || t && t()
        }
        generalData() {
            let e = [],
                t = [],
                i = [],
                a = this.sceneIndex,
                s = "subgame/sprite3d/Scenes" + a + "/Conventional/Scenes" + a + ".lh";
            e.push({
                url: s,
                alias: GameModel.Sprite3DType.Scene
            }), console.log(s);
            let o = [GameConfig.usingTank],
                n = [];
            GameConfig.currFightUAV > 0 && n.push(GameConfig.currFightUAV);
            let r = [],
                l = 0,
                h = GameConfig.getCurrentDuanInfo();
            for (let e = this.robotCount; e--;) {
                let t = h.aiaction[e];
                if (t) {
                    let e = ex.rand(0, h.tank.length - 1),
                        i = h.tank[e],
                        a = 0;
                    if (l < GameConfig.UAVTotal) {
                        let e = ex.rand(0, h.uav.length - 1);
                        (a = h.uav[e]) > 0 && l++
                    }
                    if (r.push({
                            ailogicId: t,
                            tankId: i,
                            uavId: a
                        }), o.includes(i) || o.push(i), a > 0) {
                        let e = GameConfig.getUAVInfo(a);
                        n.includes(e.type) || n.push(e.type)
                    }
                }
            }
            j.instance.setAIList(r), console.log("tankIds:", o), console.log("uavTypes:", n), o.forEach(a => {
                let s = GameConfig.getTankInfo(a),
                    o = "" + ex.formatNumber(s.level, 2),
                    n = "" + ex.formatNumber(s.type, 2),
                    r = "subgame/Tanke_Model/Tanke/LayaScene_Chassis_" + n + "/Conventional/" + n + ".lh";
                this.addTankSprite3D({
                    url: r,
                    alias: GameModel.Sprite3DType.TankBase,
                    type: s.type
                }, e);
                let l = "subgame/Tanke_Model/PaoTai/LayaScene_Muzzle_" + o + "/Conventional/" + o + ".lh";
                this.addTankSprite3D({
                    url: l,
                    alias: GameModel.Sprite3DType.TankTurret,
                    type: a
                }, e);
                let h = s.type <= GameModel.TankType.Consecutive ? GameModel.BulletType.Normal : s.type,
                    d = "Tanke_" + ex.formatNumber(h, 2),
                    c = "subgame/Tank_Effect/" + d + "/LayaScene_Ef_PaoDan/Conventional/Ef_PaoDan.lh";
                if (this.addTankSprite3D({
                        url: c,
                        alias: GameModel.Sprite3DType.Ef_PaoDan,
                        type: h
                    }, e), s.type == GameModel.TankType.Divide) {
                    let t = "subgame/Tank_Effect/Tanke_01/LayaScene_Ef_PaoDan/Conventional/Ef_PaoDan.lh";
                    this.addTankSprite3D({
                        url: t,
                        alias: GameModel.Sprite3DType.Ef_PaoDan,
                        type: GameModel.BulletType.Normal
                    }, e)
                } [GameModel.Sprite3DType.Ef_QiangKou, GameModel.Sprite3DType.Ef_Hit].forEach(e => {
                    let i = "subgame/Tank_Effect/" + d + "/LayaScene_" + e + "/Conventional/" + e + ".lh";
                    this.addPrePlayTankEffectSprite3D(i, t)
                }), this.addPrePlayTankEffectSprite3D(c, t);
                let u = 0;
                (u = s.level <= 12 ? 1 : s.level <= 22 ? 2 : 3) > 0 && !i.includes(u) && i.push(u)
            }), n.forEach(i => {
                let a = i,
                    s = `Aerocraft${i%2e3}`,
                    o = "subgame/uav/Aerocraft/" + s + ".lh";
                this.addTankSprite3D({
                    url: o,
                    alias: GameModel.Sprite3DType.Aerocraft,
                    type: a
                }, e);
                let n = "subgame/uav/Effect/LayaScene_Ef_PaoDan/Conventional/Ef_PaoDan.lh";
                this.addTankSprite3D({
                    url: n,
                    alias: GameModel.Sprite3DType.Aerocraft_PaoDan,
                    type: 0
                }, e);
                let r = GameData.getUAVLevel(a),
                    l = GameConfig.getUAVInfoWithLevel(a, r),
                    h = GameConfig.getSkillInfo(l.skill);
                if (h && h.cd > 0) {
                    let i = GameModel.Sprite3DType.Ef_Skill_wurenji,
                        o = "subgame/uav/Skill/" + s + "/LayaScene_" + i + "/Conventional/" + i + ".lh";
                    if (this.addTankSprite3D({
                            url: o,
                            alias: GameModel.Sprite3DType.Aerocraft_PaoDan,
                            type: h.type
                        }, e), this.addPrePlayTankEffectSprite3D(o, t), a != GameModel.UAVType.HongZha) {
                        let e = GameModel.Sprite3DType.Ef_Skill_tanke,
                            i = "subgame/uav/Skill/" + s + "/LayaScene_" + e + "/Conventional/" + e + ".lh";
                        this.addPrePlayTankEffectSprite3D(i, t)
                    }
                } [GameModel.Sprite3DType.Ef_QiangKou, GameModel.Sprite3DType.Ef_Hit].forEach(e => {
                    let i = "subgame/uav/Effect/LayaScene_" + e + "/Conventional/" + e + ".lh";
                    this.addPrePlayTankEffectSprite3D(i, t)
                }), this.addPrePlayTankEffectSprite3D(n, t)
            }), e.push({
                url: "subgame/sprite3d/LayaScene_Yingzi/Conventional/Yingzi.lh",
                alias: GameModel.Sprite3DType.TankShadow
            });
            let d = this.loadMaterials(i);
            this.prePlayAllEffects(t, () => {
                Laya.timer.once(1e3, this, () => {
                    this.loadAllSprite3D(e, () => {
                        if (!this.destroyed) {
                            this.bDataLoaded = !0, Z.instance.show3DScene(e[0].sprite3D);
                            let t = Z.instance.initGameManager();
                            t.setMaterials(d), t.setSprite3DList(e), this.checkLoadComplete()
                        }
                    })
                })
            })
        }
        addTankSprite3D(e, t) {
            let i = !1;
            for (let a = 0; a < t.length; a++)
                if (t[a].url == e.url) {
                    i = !0;
                    break
                } i || t.push(e)
        }
        addPrePlayTankEffectSprite3D(e, t) {
            let i = !1;
            for (let a = 0; a < t.length; a++)
                if (t[a] == e) {
                    i = !0;
                    break
                } i || t.push(e)
        }
        loadAllSprite3D(e, t) {
            var i = this;
            let a = function(t, s) {
                t < e.length ? Laya.Sprite3D.load(e[t].url, Laya.Handler.create(i, i => {
                    i ? (e[t].sprite3D = i, a(++t, s)) : (console.log("load sprite3d fail:" + e[t].url), G.showModal({
                        title: "提示",
                        content: "加载模型失败,请点击重试(2)",
                        showCancel: !1,
                        confirmText: "重试",
                        success: () => {
                            a(t, s)
                        }
                    }))
                })) : s()
            };
            a(0, () => {
                t && t()
            })
        }
        loadMap(e) {
            let t = GA.isPlatform([GA.Platform.iOS, GA.Platform.Android, GA.Platform.OhayoMiniGame]) ? "json" : "png",
                i = `subgame/map/RoadMap${this.sceneIndex}.${t}`;
            console.log("mapUrl:", i);
            var a = this;
            Laya.loader.load(i, Laya.Handler.create(a, t => {
                t ? (MapManager.createMap(i, Z.instance.scene3d), e && e()) : (console.log("load map fail."), G.showModal({
                    title: "提示",
                    content: "加载地图,请点击重试(1)",
                    showCancel: !1,
                    confirmText: "重试",
                    success: () => {
                        a.loadMap(e)
                    }
                }))
            }))
        }
        prePlayAllEffects(e, t) {
            var i = this;
            let a = function(t, s) {
                t < e.length ? Laya.Sprite3D.load(e[t], Laya.Handler.create(i, o => {
                    o && !i.destroyed ? (Z.instance.scene3d.addChild(o), Utils.playParticle(o), Laya.timer.once(800, this, () => {
                        o.destroy()
                    }), a(++t, s)) : (console.log("load effect fail:" + e), G.showModal({
                        title: "提示",
                        content: "加载模型失败,请点击重试(3)",
                        showCancel: !1,
                        confirmText: "重试",
                        success: () => {
                            a(t, s)
                        }
                    }))
                })) : s()
            };
            a(0, () => {
                t && t()
            })
        }
        loadMaterials(e) {
            let t = [],
                i = [];
            return e.forEach(e => {
                let a = "tank0" + e;
                t.push("subgame/materials/" + a + ".png"), i.push({
                    material: new Laya.BlinnPhongMaterial,
                    alias: a
                })
            }), Laya.loader.load(t, Laya.Handler.create(this, e => {
                e && i.forEach((e, i) => {
                    e.material.albedoTexture = Laya.Loader.getRes(t[i]), e.material.albedoIntensity = 1.3, e.material.shininess = .3
                })
            })), i
        }
    }
    const ie = 1e4;
    class ae extends Laya.Sprite {
        constructor() {
            super(...arguments), this.circle = null, this.progressBar = null, this.labelTime = null, this.btnRevive = null, this.btnContinue = null, this.videoIcon = null, this.validTime = 0, this.paused = !1, this.reviveCallback = null
        }
        onAwake() {
            this.pageName = "复活", this.width = Laya.stage.width, this.height = Laya.stage.height;
            let e = this.getChildByName("bg");
            e.width = this.width, e.height = this.height;
            let t = this.getChildByName("content");
            //t.x = (this.width - t.width) / 2, 
            this.circle = t.getChildByName("circle"), this.progressBar = new Laya.Sprite, this.progressBar.pos(0, 0), this.circle.mask = this.progressBar, this.labelTime = t.getChildByName("label_time"), this.labelTime.font = GameModel.TIMER_REVIVE, this.btnRevive = t.getChildByName("btn_revive"), this.btnContinue = t.getChildByName("btn_continue"), this.btnRevive.clickHandler = new Laya.Handler(this, this.onReviveClick), this.btnContinue.clickHandler = new Laya.Handler(this, this.onContinueClick), this.btnRevive.tag = "立即复活", this.videoIcon = this.btnRevive.getChildAt(0), G.isWeChat() ? this.btnContinue.y = this.height - (105 * GA.PA.getSystemInfoSync().designPixelRatio + 15) : G.isByteDance() && (this.btnContinue.y = this.height - 116, this.btnContinue.skin = "resources/game/btn_revive_continue.png"), this.visible = this.active = !1, Laya.timer.frameLoop(1, this, this.onUpdate)
        }
        showWithCallback(e) {
            if (this.reviveCallback = e, this.visible = this.active = !0, GA.isPlatform([GA.Platform.ByteDance]) || (this.btnContinue.visible = !1), G.isWeChat()) {
                let e = G.isNextRewardVideo(this.pageName, this.btnRevive.tag) ? "video" : "share";
                this.videoIcon.skin = `resources/game/icon_${e}.png`
            } else this.videoIcon.skin = "resources/game/icon_video_tt.png";
            this.validTime = ie, this.refreshProgressBar(), G.enterPageEvent({
                page: this.pageName,
                existVideo: !0,
                existBanner: !0
            }), G.videoRequestEvent(this.pageName, [this.btnRevive.tag]), ProjectConfig.AdConfig.CustomAdAndScrollRedirectSwitch, AdManager.showBannerWithTimes()
        }
        close(e) {
            this.visible = this.active = !1, this.reviveCallback(e), AdManager.hideBannerWithTimes(), G.closePage({
                page: this.pageName
            })
        }
        onContinueClick() {
            this.close(!1), G.clickEvent(this.pageName, "点击继续", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onReviveClick() {
            let e = this.btnRevive.tag;
            G.clickEvent(this.pageName, e, "video"), this.paused = !0, G.rewardOperation(this.pageName, e, () => {
                this.paused = !1, this.close(!0)
            }, () => {
                this.paused = !1
            }), SoundManager.playSound(Model.AudioUrl.Click)
        }
        onUpdate() {
            ex.isValidTimerDelta() && this.visible && this.validTime >= 0 && !this.paused && (this.validTime -= Laya.timer.delta, this.refreshProgressBar(), this.validTime <= 0 && this.close(!1))
        }
        refreshProgressBar() {
            let e = Math.ceil(this.validTime / 1e3);
            this.labelTime.text = "" + e, e <= (ie - ProjectConfig.ReviveButtonDelayShow) / 1e3 && (this.btnContinue.visible = !0);
            let t = (ie - this.validTime) / ie * 360 - 90;
            this.progressBar.graphics.clear(), this.progressBar.graphics.drawPie(this.circle.width / 2, this.circle.height / 2, this.circle.height, t, 270, "#ff0000")
        }
    }
    class se extends I.scene.LoadSceneUI {
        constructor() {
            super(...arguments), this.progressValue = 0, this.subProgressValue = 0
        }
        onAwake() {
            this.pageName = "加载", G.enterPageEvent({
                page: this.pageName
            }), this.width = Laya.stage.width, this.height = Laya.stage.height, 
            this.background.width = Laya.stage.width, this.background.height = Laya.stage.height,
            this.progressBar.value = 0, this.setSubProgressBar(0),
            this.setProgressBar(), 
            this.startTimer(), 
            G.initGA(() => {
                this.wxlogin(() => {
                    this.loadSubpackage("resources", () => {
                        this.loadAllBitmapFont(0, Model.FontAssets, () => {
                            this.loadGameConfig(() => {
                                this.loadGameData(() => {
                                    this.loadSubpackage("subgame", () => {
                                        this.progressValue = .99, this.setProgressBar(), this.startGame()
                                    })
                                })
                            })
                        })
                    })
                })
            });
        }
        startTimer() {
            Laya.timer.loop(30, this, () => {
                this.progressValue += .004, this.progressValue > .99 && (this.progressValue = .99), this.setProgressBar(), this.subProgressValue += .03, this.setSubProgressBar(this.subProgressValue), this.subProgressValue >= 1 && (this.subProgressValue = 0)
            })
        }
        setSubProgressBar(e) {
            this.subprogressBar.value = e
        }
        setProgressBar() {
            let e = this.progressValue;
            this.progressBar.value > e && (e = this.progressBar.value), this.progressBar.value = e, this.progressBarLabel.text = Math.floor(100 * e) + "%", e >= .99 && this.setSubProgressBar(1)
        }
        startGame() {
            Laya.timer.clearAll(this), Laya.Scene.open("scene/GameScene.scene"), G.closePage({
                page: this.pageName
            });
            PreloadRewarded();
        }
        onDestroy() {
            console.log("LoadUI onDestroy"), Utils.clearRes("bin/load")
        }
        loadSubpackage(e, t) {
            if (GameInfo.isNewUser && "subgame" == e) return void(t && t());
            if (GA.isPlatform([GA.Platform.QQ, GA.Platform.ByteDance]) && "subgame" == e) return void(t && t());
            let i = GA.PA.loadSubpackage({
                name: e,
                success: e => {
                    t && t()
                },
                fail: i => {
                    console.warn("loadSubpackage fail", JSON.stringify(i)), GA.PA.showModal({
                        title: "提示",
                        content: "游戏分包下载失败，点击重试",
                        showCancel: !1,
                        confirmText: "重试",
                        success: () => {
                            this.loadSubpackage(e, t)
                        }
                    })
                },
                complete() {
                    console.log("subpackage complete.")
                }
            });
            G.isQQ() && "devtools" == GA.PA.getSystemInfoSync().platform ? t && t() : i || t && t()
        }
        loadAllBitmapFont(e, t, i) {
            if (e < t.length) {
                let a = t[e];
                Utils.loadBitmapFont(a.url, a.fontName, () => {
                    this.loadAllBitmapFont(++e, t, i)
                })
            } else i()
        }
        wxlogin(e) {
            G.isPreview ? (this.setOpenId("TestOpenId"), e && e()) : GA.getOpenId((t, i) => {
                this.setOpenId(t), e && e()
            })
        }
        setOpenId(e) {
            if (console.log(`openId:, ${e}`), G.setOpenId(e), G.isKwaigame()) {
                let e = GA.PA.getSystemInfoSync().version;
            }
        }
        showWxLoginFail(e, t) {
            G.showModal({
                title: "提示",
                content: e,
                showCancel: !1,
                confirmText: "重试",
                success: e => {
                    this.wxlogin(t)
                }
            })
        }
        loadGameConfig(e) {
            if (G.isOhayoMiniGame()) return void this.loadLocalGameConfig(e);
            API.request({
                path: "extra/getNewConfigs",
                method: "POST",
                params: Model.ExcelConfigUrls,
                success: t => {
                    t.responseIsSuccess() ? (t.data.AdConfig && 
                    GameConfig.setAdConfig(t.data.AdConfig), t.data.GameConfig && 
                    GameConfig.setGameConfig(t.data.GameConfig), t.data.TankGrow &&
                    GameConfig.setTankGrow(t.data.TankGrow), t.data.Ailogic && 
                    GameConfig.setAilogic(t.data.Ailogic), t.data.TankCoin &&
                    GameConfig.setTankCoin(t.data.TankCoin), t.data.UAVGrow &&
                    GameConfig.setUAV(t.data.UAVGrow), t.data.UAVSkill &&
                    GameConfig.setUAVSkill(t.data.UAVSkill), t.data.Duan &&
                    GameConfig.setDuan(t.data.Duan), e && e()) : this.showLoadGameConfigFail("获取游戏配置失败(1),点击重试", e)
                },
                fail: t => {
                    this.showLoadGameConfigFail("Failed to Get game configuration (2), click «Retry»", e)
                }
            })
        }
        loadLocalGameConfig(e) {
            let t = [];
            Model.ExcelConfigUrls.forEach(e => {
                t.push({
                    key: e.key,
                    url: `subremote/excel/${e.key}.csv`,
                    type: Laya.Loader.TEXT
                })
            }), Laya.loader.load(t, Laya.Handler.create(this, i => {
                i && (t.forEach(e => {
                    let t = Laya.Loader.getRes(e.url);
                    "Config" == e.key ? GameConfig.setAdConfig(t) : "GameConfig" == e.key ? GameConfig.setGameConfig(t) : "TankGrow" == e.key ? GameConfig.setTankGrow(t) : "Ailogic" == e.key ? GameConfig.setAilogic(t) : "TankCoin" == e.key ? GameConfig.setTankCoin(t) : "UAVGrow" == e.key ? GameConfig.setUAV(t) : "UAVSkill" == e.key ? GameConfig.setUAVSkill(t) : "Duan" == e.key && GameConfig.setDuan(t)
                }), e && e())
            }))
        }
        showLoadGameConfigFail(e, t) {
            G.showModal({
                title: "提示",
                content: e,
                showCancel: !1,
                confirmText: "重试",
                success: e => {
                    this.loadGameConfig(t)
                }
            })
        }
        loadAdCheatConfig(e) {
            API.request({
                url: G.requestUrl,
                path: "lobbyV2/reqConfig",
                params: {
                    param: ["AdCheatSwitch", "NoTouchShowAdCheatBox", "CheatBoxSwitch", "ClickAfterDelayShowBannerTime", "CheatButtonDelayMoveShowTime", "MatchUIShowBannerSwitch", "MatchUIBannerHideTime", "GameUIShowBannerCheatDuanID"]
                },
                success: t => {
                    t.responseIsSuccess() ? (ProjectConfig.AdCheatConfig = t.data, API.uploadCheatScore("login"), e()) : this.showLoadGameDataFail("获取游戏配置失败,请点击重试(1)", this.loadAdCheatConfig, e)
                },
                fail: t => {
                    this.showLoadGameDataFail("获取游戏配置失败,请点击重试(2)", this.loadAdCheatConfig, e)
                }
            })
        }
        showLoadGameDataFail(e, t, i) {
            G.showModal({
                title: "提示",
                content: e,
                showCancel: !1,
                confirmText: "重试",
                success: e => {
                    t(i)
                }
            })
        }
        loadGameData(e) {
            this.login(() => {
                G.isWeChat() ? this.loadAdCheatConfig(() => {
                    e()
                }) : e()
            }, () => {
                G.showModal({
                    title: "提示",
                    content: "读取存档数据失败,点击重试",
                    showCancel: !1,
                    confirmText: "重试",
                    success: t => {
                        this.loadGameData(e)
                    }
                })
            })
        }
        login(e, t) {
            if (G.isOhayoMiniGame()) {
                let t = G.getStorageSync("GameData");
                return G.uid = "1", GA.setUserId(G.uid), console.log("UID IS " + G.uid), this.initUserData(t), void(e && e())
            }
            API.request({
                path: "login/reqLogin",
                params: {
                    openid: G.openid,
                    nickname: "",
                    headicon: "",
                    channel: G.channel
                },
                success: i => {
                    i.responseIsSuccess() ? (G.uid = i.data.userId, GA.setUserId(i.data.userId), console.log("UID IS " + G.uid), this.initUserData(i.data.data), e && e()) : t && t()
                },
                fail: () => {
                    t && t()
                }
            })
        }
        initUserData(e) {
            "" != e || G.isPreview || (GameInfo.isNewUser = !0), GameData.initWithData(e), GameConfig.initUserData()
        }
    }
    class oe extends y {
        constructor() {
            super(...arguments), this.tankId = null, this.seatNode = null
        }
        static show(e, t) {
            let i = "prefab";
            GameInfo.isShowNativedAd() && (i = "oppo");
            let a = i + "/FreeGrade.prefab";
            Laya.loader.load(a, Laya.Handler.create(this, i => {
                if (i) {
                    let a = new Laya.Prefab;
                    a.json = i;
                    let s = a.create();
                    s.zOrder = 1, s.getComponent(oe).setData(e, t), Laya.stage.addChild(s)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e, t) {
            this.tankId = e, this.seatNode = t
        }
        onAwake() {
            this.pageName = "免费升级", this.enterPage({
                page: this.pageName
            }), super.onAwake();
            let e = GameConfig.getTankInfo(this.tankId),
                t = GameConfig.getTankInfo(this.tankId + 1);
            this.leftIcon.skin = `resources/lobby/tank/${e.level}.png`, this.rightIcon.skin = `resources/lobby/tank/${t.level}.png`, this.btnGrade.clickHandler = new Laya.Handler(this, this.onGradeClick);
            let i = this.btnGrade.getChildAt(0);
            G.isWeChat() ? i.skin = "resources/prefab/icon_video.png" : i.skin = "resources/prefab/icon_video_tt.png", G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_give_up_grade.png", this.btnClose.y = this.root.height - 116), this.initOPPO()
        }
        onCloseClick() {
            super.onCloseClick(), ProjectConfig.AdConfig.mianfeishengji_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd()
        }
        onGradeClick() {
            G.rewardOperation(this.pageName, "升级", () => {
                this.requestReward(), this.close()
            })
        }
        requestReward() {
            this.seatNode.upgradeTank(!1)
        }
    }
    class ne extends y {
        constructor() {
            super(...arguments), this.closeCallback = null
        }
        static show(e) {
            let t = "prefab";
            GameInfo.isShowNativedAd() && (t = "oppo");
            let i = t + "/RewardBox.prefab";
            Laya.loader.load(i, Laya.Handler.create(this, t => {
                if (t) {
                    let i = new Laya.Prefab;
                    i.json = t;
                    let a = i.create();
                    a.zOrder = 1, a.getComponent(ne).setData(e), Laya.stage.addChild(a)
                }
            }), null, Laya.Loader.JSON)
        }
        setData(e) {
            this.closeCallback = e
        }
        onAwake() {
            this.pageName = "空投箱", this.enterPage({
                page: this.pageName
            }), super.onAwake(), Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0, this.btnGet.clickHandler = new Laya.Handler(this, this.onGetClick), this.btnGet.tag = "领取";
            let e = this.btnGet.getChildAt(0);
            if (G.isWeChat()) {
                let t = G.isNextRewardVideo(this.pageName, this.btnGet.tag) ? "video" : "share";
                e.skin = `resources/prefab/icon_${t}.png`
            } else e.skin = "resources/prefab/icon_video_tt.png";
            G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_continue.png", this.btnClose.y = this.root.height - 116), this.initOPPO()
        }
        showOpenBoxSpine(e) {
            let t = new Laya.Skeleton;
            t.load("resources/spine/openbox/skeleton.sk", Laya.Handler.create(this, () => {
                t.pos(this.iconBox.x, this.iconBox.y), this.content.addChild(t), t.play(0, !1), t.player.on(Laya.Event.STOPPED, this, () => {
                    console.log("STOPPED"), t.visible = !1, t.templet.destroy(), e && e()
                }), this.iconBox.visible = !1
            }))
        }
        close() {
            super.close(), this.closeCallback && this.closeCallback()
        }
        onCloseClick() {
            super.onCloseClick(), ProjectConfig.AdConfig.kongtou_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd()
        }
        onGetClick() {
            G.rewardOperation(this.pageName, this.btnGet.tag, () => {
                this.showOpenBoxSpine(() => {
                    this.requestReward(), this.close()
                })
            })
        }
        requestReward() {
            D.instance.randomAirDrop(!0)
        }
    }
    class re extends y {
        static show() {
            Laya.loader.load("prefab/FreeBox.prefab", Laya.Handler.create(this, e => {
                if (e) {
                    let t = new Laya.Prefab;
                    t.json = e;
                    let i = t.create();
                    i.zOrder = 1, Laya.stage.addChild(i)
                }
            }), null, Laya.Loader.JSON)
        }
        onAwake() {
            this.pageName = "高级坦克", this.enterPage({
                page: this.pageName
            }), super.onAwake(), Laya.Tween.from(this.light, {
                rotation: 360
            }, 15e3).repeat = 0, this.btnGet.clickHandler = new Laya.Handler(this, this.onGetClick);
            let e = this.btnGet.getChildAt(0);
            G.isWeChat() ? e.skin = "resources/prefab/icon_video.png" : e.skin = "resources/prefab/icon_video_tt.png", G.isByteDance() && (this.btnClose.skin = "resources/prefab/btn_give_up.png", this.btnClose.y = this.root.height - 116)
        }
        showOpenBoxSpine(e) {
            let t = new Laya.Skeleton;
            t.load("resources/spine/openbox/skeleton.sk", Laya.Handler.create(this, () => {
                t.pos(this.iconBox.x, this.iconBox.y), this.content.addChild(t), t.play(0, !1), t.player.on(Laya.Event.STOPPED, this, () => {
                    console.log("STOPPED"), t.visible = !1, t.templet.destroy(), e && e()
                }), this.iconBox.visible = !1
            }))
        }
        onCloseClick() {
            super.onCloseClick(), ProjectConfig.AdConfig.gaojitanke_fullvideoad && GameInfo.checkShowFullVideo() && GA.PA.showFullScreenVideoAd()
        }
        onGetClick() {
            G.rewardOperation(this.pageName, "领取", () => {
                this.showOpenBoxSpine(() => {
                    this.requestReward(), this.close()
                })
            })
        }
        requestReward() {
            D.instance.randomFreeBox(GameModel.AirdropType.Normal)
        }
    }
    class le extends Laya.Script {
        constructor() {
            super(...arguments), this.type = 0, this.action = !0, this.root = null, this.navigateGameInfo = null, this.showAdValidTime = 0
        }
        onAwake() {
            this.root = this.owner, 1 == ProjectConfig.AdConfig.NavigationSwitch ? (this.type > 0 && this.loaddata(), this.action.valueOf() && TimeLine.tween(this.root).to(150, {
                rotation: 20
            }).to(300, {
                rotation: -20
            }).to(300, {
                rotation: 20
            }).to(300, {
                rotation: -20
            }).to(150, {
                rotation: 0
            }).delay(800).start(!0)) : this.root.visible = this.root.active = !1
        }
        parentVisible(e) {
            return !e || void 0 === e.visible || !!e.visible && this.parentVisible(e.parent)
        }
        get isVisible() {
            return !!this.root.visible && this.parentVisible(this.root.parent)
        }
        loaddata() {
            this.showAdValidTime = 0;
            let e = this.type.valueOf();
            GA.getNavigationList(e, 1, []).then(t => {
                t && t.length > 0 ? (this.navigateGameInfo = t[0], this.updateWithData()) : console.log("list is empty " + e)
            }).catch(e => {
                console.warn(e)
            })
        }
        updateWithData() {
            this.root.skin = this.navigateGameInfo.icon, this.showAdValidTime = 4e3
        }
        onUpdate() {
            this.showAdValidTime > 0 && this.isVisible && (this.showAdValidTime -= Laya.timer.delta, this.showAdValidTime <= 0 && this.loaddata())
        }
        onClick() {
            try {
                let e = this.type.valueOf(),
                    t = {
                        appid: this.navigateGameInfo.appid,
                        name: this.navigateGameInfo.name,
                        path: this.navigateGameInfo.path,
                        icon: this.navigateGameInfo.icon,
                        qr_code: null,
                        is_open_code: !1
                    };
                G.navigateToMiniProgram(e, t), this.loaddata()
            } catch (e) {
                console.warn(e)
            }
        }
    }
    class he extends Laya.Image {
        constructor() {
            super(...arguments), this.tankId = 0, this.info = null, this.profitTime = 0, this.mPoint = new Laya.Point
        }
        static create(e) {
            let t = new he;
            return t.anchorX = t.anchorY = .5, t.zOrder = 1, t.size(115, 89), t.add(e), t
        }
        onAwake() {
            this.mPoint.setTo(this.x, this.y), this.parent.localToGlobal(this.mPoint)
        }
        onUpdate(e) {
            if (this.profitTime += e, this.profitTime >= 5e3 && (this.profitTime = 0, this.info && (GameData.addGold(this.info.profit), D.instance.showGetGoldAni(), this.parent.visible))) {
                let e = "+" + GA.formatNumber(this.info.profit);
                Utils.showTipsLabel(e, GameModel.WHITE_GOLD, ex.v2temp(this.mPoint.x, this.mPoint.y))
            }
        }
        refresh() {
            this.tankId > 0 ? (this.info = GameConfig.getTankInfo(this.tankId), this.profitTime = 0, this.skin = "resources/lobby/tank/" + this.info.level + ".png", this.visible = !0) : this.visible = !1
        }
        showDropBox() {
            this.visible = !0, this.skin = "resources/lobby/icon_dropbox.png"
        }
        add(e) {
            this.tankId = e, this.refresh()
        }
        remove() {
            this.tankId = 0, this.info = null, this.profitTime = 0, this.visible = !1, this.skin = ""
        }
        upgrade() {
            this.tankId++, this.refresh()
        }
    }
    const de = -40;
    class ce extends Laya.Image {
        constructor() {
            super(...arguments), this.rect = null, this.seatIdx = 0, this.tank = null, this.dropBoxNum = 0, this.dropBoxType = 0, this.levelLabel = null
        }
        static create() {
            let e = new ce;
            return e.anchorX = e.anchorY = .5, e.skin = "resources/lobby/tank_base.png", e
        }
        get isBox() {
            return this.dropBoxNum > 0
        }
        get isEmpty() {
            return !this.isBox && !this.hasTank()
        }
        onAwake() {
            let e = GameData.seatList[this.seatIdx],
                t = he.create(e);
            t.pos(this.x, this.y + de), this.parent.addChildAt(t, this.parent.numChildren), this.tank = t;
            let i = new Laya.Label;
            i.pos(this.x, this.y), i.size(50, 30), i.anchorX = .5, i.font = GameModel.WHITE_GOLD, i.align = "center", this.parent.addChild(i), this.levelLabel = i, this.refreshLevel()
        }
        refreshLevel() {
            var e, t;
            this.levelLabel.text = "" + (null !== (t = null === (e = this.tank.info) || void 0 === e ? void 0 : e.level) && void 0 !== t ? t : ""), this.levelLabel.visible = this.tank.visible
        }
        onUpdate(e) {
            this.hasTank() && this.tank.onUpdate(e)
        }
        setDropbox(e, t) {
            this.dropBoxNum = e, this.dropBoxType = t
        }
        showDropBox() {
            this.tank.showDropBox()
        }
        openBox() {
            this.addTank(this.dropBoxNum), this.dropBoxType == GameModel.AirdropType.Double && re.show(), this.dropBoxNum = 0, this.dropBoxType = 0
        }
        containsPoint(e, t) {
            return !!this.rect && this.rect.contains(e, t)
        }
        equalTank(e) {
            return !(!e.hasTank() || e.tank.tankId != this.tank.tankId)
        }
        addTank(e) {
            this.tank.add(e), this.refreshLevel(), this.resetTankPos(), this.refreshData()
        }
        hasTank() {
            return this.tank && this.tank.visible && this.tank.tankId > 0
        }
        isMaxTank() {
            return this.tank.tankId >= GameConfig.TankMaxID
        }
        selecteTank() {
            this.tank.zOrder = 2
        }
        setTankPos(e, t) {
            this.tank.pos(e, t)
        }
        resetTankPos() {
            this.tank.pos(this.x, this.y + de), this.tank.zOrder = 1
        }
        changeTank(e) {
            this.tank = e, this.resetTankPos(), this.refreshLevel(), this.refreshData()
        }
        removeTank() {
            this.resetTankPos(), this.tank.remove(), this.refreshLevel(), this.refreshData()
        }
        upgradeTank(e) {
            if (this.tank.upgrade(), this.refreshLevel(), this.refreshData(), this.tank.tankId > GameData.unlockTankId) GameData.unlockTank(this.tank.tankId), GameData.changeUseTank(this.tank.tankId), console.log("unlock tank:", GameData.unlockTankId), MSGEvent.sendEvent(MSGEvent.UNLOCK_TANK);
            else if (e) {
                let e = this.tank.tankId;
                e < GameData.unlockTankId && ex.rand(1, 100) <= GameConfig.GameConf.upadd && oe.show(e, this)
            }
        }
        sellTank() {
            let e = GameConfig.getTankPrice(this.tank.tankId) * (this.tank.info.sell / 100);
            GameData.addGold(e), this.removeTank(), D.instance.showGetGoldAni()
        }
        refreshData() {
            GameData.seatList[this.seatIdx] = this.tank.tankId
        }
    }
    const ue = 122,
        me = 52,
        ge = ue,
        pe = ue,
        fe = ge + 40;
    class ye extends Laya.Sprite {
        constructor() {
            super(...arguments), this.lobbyNode = null, this.selectedIndex = -1, this.bMerging = !1, this.seatList = [], this.mergeSpine = null, this.airdropTime = 0, this.airdropShown = !1, this.rewardBoxNodeShown = !1, this.airdropSpine = null, this.leftDropList = null, this.airBoxDownTemplet = null, this.mTouchPoint = new Laya.Point, this.m_TouchId = -1
        }
        onAwake() {
            this.pageName = "大厅", this.initListener(), this.loadMergeSpine(), this.loadAirDrop(), this.loadAirBoxDownSpine()
        }
        initialize(e) {
            this.lobbyNode = e, this.initGame()
        }
        initGame() {
            for (let e = 0; e < GameModel.SEAT_COUNT; e++) {
                let t = e % GameModel.SEAT_MAP_COL,
                    i = Math.floor(e / GameModel.SEAT_MAP_COL),
                    a = ge / 2 + fe * t,
                    s = 100 + fe * i,
                    o = ce.create();
                o.seatIdx = e, o.pos(a, s), o.size(ue, me), this.addChild(o), this.seatList.push(o), this.mTouchPoint.setTo(a, s), this.localToGlobal(this.mTouchPoint);
                let n = this.mTouchPoint.x - ge / 2,
                    r = this.mTouchPoint.y - pe + me / 2;
                o.rect = new Laya.Rectangle(n, r, ge, pe)
            }
        }
        loadAirDrop() {
            let e = new Laya.Skeleton;
            e.load("resources/spine/airdrop/skeleton.sk", Laya.Handler.create(this, () => {
                e.pos(0, -200), Laya.stage.addChild(e), e.play(0, !0), this.airdropSpine = e, console.log("load airdop");
                let t = new Laya.Button;
                t.stateNum = 1, t.size(150, 200), t.pos(-70, -150), t.clickHandler = new Laya.Handler(this, this.onAirDropClick), e.addChild(t)
            }))
        }
        loadAirBoxDownSpine() {
            let e = new Laya.Templet;
            e.on(Laya.Event.COMPLETE, this, () => {
                this.airBoxDownTemplet = e
            }), e.loadAni("resources/spine/boxdown/skeleton.sk")
        }
        loadMergeSpine() {
            let e = new Laya.Templet;
            e.on(Laya.Event.COMPLETE, this, () => {
                let t = e.buildArmature(0);
                this.addChild(t), t.play(0, !1), t.player.on(Laya.Event.STOPPED, this, () => {
                    console.log("STOPPED"), t.visible = !1
                }), t.zOrder = 2, t.visible = !1, this.mergeSpine = t
            }), e.loadAni("resources/spine/merge/skeleton.sk")
        }
        initListener() {
            this.parent.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown), this.parent.on(Laya.Event.MOUSE_MOVE, this, this.onMouseMove), this.parent.on(Laya.Event.MOUSE_UP, this, this.onMouseUp), this.parent.on(Laya.Event.MOUSE_OUT, this, this.onMouseOut), Laya.timer.frameLoop(1, this, this.onUpdate)
        }
        removeListener() {
            this.parent.off(Laya.Event.MOUSE_DOWN, this, this.onMouseDown), this.parent.off(Laya.Event.MOUSE_MOVE, this, this.onMouseMove), this.parent.off(Laya.Event.MOUSE_UP, this, this.onMouseUp), this.parent.off(Laya.Event.MOUSE_OUT, this, this.onMouseOut), Laya.timer.clear(this, this.onUpdate), MSGEvent.offAll(this.pageName)
        }
        onDisable() {
            this.removeListener(), this.airdropSpine && (this.airdropSpine.templet.destroy(), this.airdropSpine.destroy()), this.mergeSpine && (this.mergeSpine.stop(), this.mergeSpine.templet.destroy()), this.airBoxDownTemplet && this.airBoxDownTemplet.destroy()
        }
        getEmptySeat() {
            for (let e = 0; e < this.seatList.length; e++)
                if (this.seatList[e].isEmpty) return this.seatList[e];
            return null
        }
        onUpdate() {
            if (!ex.isValidTimerDelta()) return;
            let e = Laya.timer.delta;
            for (let t = this.seatList.length; t--;) {
                if (this.seatList[t].onUpdate(e), this.leftDropList && this.leftDropList.length > 0) {
                    let e = this.getEmptySeat();
                    e && (this.showAirDropAnimate(e, this.leftDropList[0], GameModel.AirdropType.Normal), this.leftDropList.splice(0, 1))
                }
            }
            this.airdropSpine && this.visible != this.airdropSpine.visible && (this.airdropSpine.visible = this.visible), GameData.unlockTankId >= GameConfig.GameConf.rebox.tankId && !this.airdropShown && !this.rewardBoxNodeShown && (this.airdropTime += e, this.airdropTime >= 1e3 * GameConfig.GameConf.rebox.refreshtime && (this.airdropTime = 0, this.airdropShown = !0, this.showAirDrop()))
        }
        onAirDropClick() {
            this.rewardBoxNodeShown = !0, ne.show(() => {
                this.rewardBoxNodeShown = !1
            }), G.clickEvent(this.pageName, "空投箱", "other"), SoundManager.playSound(Model.AudioUrl.Click)
        }
        showAirDrop() {
            let e = ex.rand(1, 3),
                t = 0;
            t = 1 == e ? Laya.stage.width / 2 - 500 : 2 == e ? Laya.stage.width / 2 - 150 : Laya.stage.width / 2 + 500, this.airdropSpine.pos(t, -200), Laya.Tween.to(this.airdropSpine, {
                y: Laya.stage.height + 200
            }, 15e3, null, Laya.Handler.create(this, () => {
                this.airDropMoveEnd()
            }))
        }
        airDropMoveEnd() {
            this.airdropShown = !1
        }
        showAirBoxDownAni(e, t) {
            let i = this.airBoxDownTemplet.buildArmature(0);
            i.pos(e, t), i.zOrder = 2, this.addChild(i), i.play(0, !1), i.player.on(Laya.Event.STOPPED, this, () => {
                console.log("STOPPED"), i.destroy()
            })
        }
        showMergeAni(e, t) {
            this.mergeSpine.visible = !0, this.mergeSpine.pos(e, t), this.mergeSpine.play(0, !1)
        }
        buy(e) {
            let t = this.getEmptySeat();
            if (t && e <= GameData.unlockTankId) {
                let i = GameConfig.getTankPrice(e);
                if (GameData.payGold(i)) return t.addTank(e), GameData.buyTank(e), this.getEmptySeat() && ex.rand(1, 100) <= GameConfig.GameConf.boxadd && this.lobbyNode.randomFreeBox(GameModel.AirdropType.Double), !0;
                k.show(), SoundManager.playSound(Model.AudioUrl.GoldEnough)
            } else G.showToast({
                title: "Размещаемая область заполнена"
            });
            return !1
        }
        showAirDropList(e, t, i) {
            let a = 0;
            this.seatList.forEach((i, s) => {
                i.isEmpty && a < e.length && (this.showAirDropAnimate(i, e[a], t, 100 * a), a++)
            }), a > 0 && e.splice(0, a), e.length > 0 && (this.leftDropList = e), i && this.airDropMoveEnd()
        }
        showAirDropAnimate(e, t, i, a = 0) {
            e.setDropbox(t, i);
            let s = Laya.Pool.getItemByClass("tipsDrop", Laya.Image);
            s.skin = "resources/lobby/icon_dropbox.png", s.anchorX = .5, s.anchorY = 1, s.pos(e.x, e.y - 700), this.addChild(s), Laya.Tween.to(s, {
                y: e.y
            }, 800, null, Laya.Handler.create(null, () => {
                s.removeSelf(), Laya.Pool.recover("tipsDrop", s), e.showDropBox(), this.showAirBoxDownAni(e.x, e.tank.y)
            }), a)
        }
        exchangeTank(e, t) {
            let i = e.tank;
            e.changeTank(t.tank), t.changeTank(i)
        }
        mergeTank(e, t) {
            GuideUtils.showStep == Model.GuideStep.Merge && GuideUtils.destroy(), e.setTankPos(t.x - 30, t.tank.y), t.setTankPos(t.x + 30, t.tank.y), TimeLine.tween(e.tank).to(300, {
                x: t.x - 80
            }).to(300, {
                x: t.x
            }).start(), this.bMerging = !0, TimeLine.tween(t.tank).to(300, {
                x: t.x + 80
            }).to(300, {
                x: t.x
            }).callEnd(() => {
                e.removeTank(), t.upgradeTank(!0), this.bMerging = !1, this.showMergeAni(t.x, t.tank.y), SoundManager.playSound(Model.AudioUrl.Merge)
            }).start()
        }
        getHitNode(e, t) {
            e = null != e ? e : Laya.stage.mouseX, t = null != t ? t : Laya.stage.mouseY;
            for (let i = 0; i < this.seatList.length; i++) {
                let a = this.seatList[i];
                if (a.containsPoint(e, t)) return a
            }
            return null
        }
        onMouseDown(e) {
            if (-1 == this.m_TouchId) {
                this.m_TouchId = e.touchId;
                let t = this.getHitNode();
                t && (t.isBox ? (t.hasTank(), t.openBox(), this.showMergeAni(t.x, t.y)) : t.hasTank() && (this.selectedIndex = t.seatIdx, t.selecteTank(), this.refreshMovePos(), this.lobbyNode.showSellButton(t.tank.info), e.stopPropagation()))
            }
        }
        onMouseMove(e) {
            this.m_TouchId == e.touchId && this.refreshMovePos()
        }
        onMouseUp(e) {
            this.m_TouchId == e.touchId && this.touchEnd()
        }
        onMouseOut(e) {
            this.m_TouchId == e.touchId && this.touchEnd()
        }
        refreshMovePos() {
            if (this.selectedIndex >= 0) {
                this.mTouchPoint.setTo(Laya.stage.mouseX, Laya.stage.mouseY), this.globalToLocal(this.mTouchPoint), this.seatList[this.selectedIndex].setTankPos(this.mTouchPoint.x, this.mTouchPoint.y)
            }
        }
        touchEnd() {
            if (this.selectedIndex >= 0) {
                let e = this.seatList[this.selectedIndex],
                    t = this.getHitNode();
                if (!t || this.bMerging || t.isBox || t.seatIdx == this.selectedIndex) {
                    let t = Laya.stage.mouseX,
                        i = Laya.stage.mouseY;
                    this.lobbyNode.containsSell(t, i) ? e.sellTank() : e.resetTankPos()
                } else e.equalTank(t) && !e.isMaxTank() ? this.mergeTank(e, t) : this.exchangeTank(e, t);
                this.lobbyNode.hideSellButton(), this.selectedIndex = -1
            }
            this.m_TouchId = -1
        }
    }
    class ke extends Laya.Box {
        constructor() {
            super(...arguments), this.lock_bg = null, this.icon_lock = null, this.lock_label = null, this.icon_tank = null, this.gold_label = null, this.level_label = null, this.itemId = 0
        }
        onAwake() {
            this.lock_bg = this.getChildByName("lock_bg"), this.icon_lock = this.getChildByName("icon_lock"), this.lock_label = this.getChildByName("lock_label"), this.icon_tank = this.getChildByName("icon_tank"), this.gold_label = this.getChildByName("gold_label"), 
            this.level_label = this.getChildByName("level_label"), this.gold_label.font = GameModel.WHITE_GOLD, 
            this.level_label.font = GameModel.WHITE_GOLD, this.lock_label.font = GameModel.WHITE_GOLD, this.on(Laya.Event.CLICK, this, this.onClick)
        }
        updateItem(e) {
            this.itemId = e;
            let t = GameConfig.TankList[e],
                i = GameConfig.getTankPrice(t.id);
            this.gold_label.text = GA.formatNumber(i), this.level_label.text = "" + t.level, this.icon_tank.skin = "resources/lobby/tank/" + t.level + ".png";
            let a = !1;
            t.id > GameData.unlockTankId && (a = !0, this.lock_label.text = "LV." + t.level), this.lock_bg.visible = this.icon_lock.visible = this.lock_label.visible = a
        }
        onClick() {
            MSGEvent.sendEvent(MSGEvent.ITEM_CLICK, this.itemId)
        }
    }
    class ve extends Laya.Box {
        constructor() {
            super(...arguments), this.itemBg = null, this.icon_tank = null, this.name_label = null, this.selected = null
        }
        onAwake() {
            this.itemBg = this.getChildByName("item_bg"), this.icon_tank = this.getChildByName("icon_tank"), this.name_label = this.getChildByName("name_label"), this.selected = this.getChildByName("selected")
        }
        updateItem(e, t) {
            let i = GameConfig.TankList[e];
            i.id == GameData.currTank ? this.itemBg.skin = "resources/prefab/role_item_using.png" : this.itemBg.skin = "resources/prefab/role_item_bg.png", this.icon_tank.skin = "resources/lobby/tank/" + i.level + ".png", this.name_label.text = "Ур " + i.level + "\n" + i.name, this.selected.visible = e == t, i.id > GameData.unlockTankId ? this.icon_tank.disabled = !0 : this.icon_tank.disabled = !1
        }
        updateUAVItem(e, t) {
            let i = GameModel.UAVList[e],
                a = GameData.getUAVLevel(i),
                s = GameConfig.getUAVInfoWithLevel(i, a);
            s.type == GameData.currUAV ? this.itemBg.skin = "resources/prefab/role_item_using.png" : this.itemBg.skin = "resources/prefab/role_item_bg.png", this.icon_tank.skin = "resources/lobby/uav/" + s.typeNum + ".png", this.name_label.text = "Ур " + s.level + "\n" + s.name, this.selected.visible = e == t, this.icon_tank.disabled = a <= 0
        }
    }
    class Ae {
        constructor() {}
        static init() {
            var e = Laya.ClassUtils.regClass;
            e("game/GameUI.ts", Z), e("game/SkillButton.ts", Q), e("game/MatchNode.ts", te), 
            e("game/Revive.ts", ae), e("load/LoadUI.ts", se), e("prefab/FreeGold.ts", k), 
            e("prefab/FreeGrade.ts", oe), e("game/GameOver.ts", q), e("prefab/RewardBox.ts", ne), 
            e("prefab/RewardNative.ts", v), e("prefab/RewardTips.ts", b), e("prefab/UAVRestore.ts", S), 
            e("prefab/Unlock.ts", M), e("prefab/FreeBox.ts", re), e("prefab/FreeTrial.ts", T), 
            e("tcwad/AdSprite.ts", le), e("lobby/MergeNode.ts", ye), e("lobby/TankShopItem.ts", ke), 
            e("lobby/TankShop.ts", P), e("lobby/LobbyNode.ts", D), e("prefab/RoleItem.ts", ve), 
            e("prefab/RoleNode.ts", L), e("prefab/SignInNode.ts", C)
        }
    }
    Ae.width = 1280, Ae.height = 720, Ae.scaleMode = "fixedauto", 
    Ae.screenMode = "none", Ae.alignV = "middle", Ae.alignH = "center", 
    Ae.startScene = "scene/LoadScene.scene", Ae.sceneRoot = "", 
    Ae.debug = !1, Ae.stat = !0, Ae.physicsDebug = !1, 
    Ae.exportSceneToJson = !0, Ae.init();
    new class {
        constructor() {
            var e = 1280, t = 720;
            window.Laya3D ? (Laya3D.init(e, t, null, Laya.Handler.create(this, this.initMain)), Laya.stage.useRetinalCanvas = !0) : (Laya.init(1280, t, Laya.WebGL), this.initMain())
        }
        initMain() {
            Laya.Physics && Laya.Physics.enable(), Laya.DebugPanel && Laya.DebugPanel.enable(), 
            Laya.stage.scaleMode = Ae.scaleMode, Laya.stage.screenMode = Ae.screenMode, 
            Laya.stage.alignV = Ae.alignV, Laya.stage.alignH = Ae.alignH, 
            Laya.URL.exportSceneToJson = Ae.exportSceneToJson, 
            (Ae.debug || "true" == Laya.Utils.getQueryString("debug")) && Laya.enableDebugPanel(), 
            Ae.physicsDebug && Laya.PhysicsDebugDraw, Ae.stat, Laya.ResourceVersion.enable("version.json", 
            Laya.Handler.create(this, this.onVersionLoaded), Laya.ResourceVersion.FILENAME_VERSION), 
            console.log("Laya engine version ", Laya.version), console.log("Device Screen info:", 
            Laya.Browser.clientWidth.toFixed(), "x", Laya.Browser.clientHeight.toFixed(), " Pixel:", 
            Laya.Browser.width.toFixed(), "x", Laya.Browser.height.toFixed()), console.log("Design Screen info:", 
            Laya.stage.designWidth.toFixed(), "x", Laya.stage.designHeight.toFixed()), 
            console.log("Current Screen info:", Laya.stage.width.toFixed(), "x", 
            Laya.stage.height.toFixed()), ProjectConfig.check(), AdManager.check(), GameData.check(), G.check();
            Laya.SoundManager.useAudioMusic = false;
            //Laya.stage.on(Laya.Event.RESIZE, this, this.resizeView);
        }
        resizeView() {
            this.allDescendants(Laya.stage);
        }
        allDescendants (node) {
            if(!node._children)
                return;
            for (var i = 0; i < node._children.length; i++) {
                var child = node._children[i];
                allDescendants(child);
                if((child.height >= Laya.stage.height || child.height == 720) && child.width != Laya.stage.width){
                    child.width = Laya.stage.width;
                }
                if((child.width >= Laya.stage.width || child.width == 1280) && child.height != Laya.stage.height){
                    child.height = Laya.stage.height;
                }
            }
        }
        onVersionLoaded() {
            Laya.AtlasInfoManager.enable("fileconfig.json", Laya.Handler.create(this, this.onConfigLoaded))
        }
        onConfigLoaded() {
            Ae.startScene && Laya.Scene.open(Ae.startScene);
            this.allDescendants(Laya.stage);
        }
    }
}();