//*-------- Show Interstitial --------*//
function ShowInter(complete) {
	if (typeof gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined') {
		gdsdk.showAd()
		.then(response => {
			if(complete)
				complete();
		  })
		  .catch(error => {
			if(complete)
				complete();
		});
   }else{
	complete();
   }
}

//*-------- Show Rewarded --------*//
function ShowRewarded(success) {
	window.successReward = success;
	if (typeof gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined') {
		gdsdk.showAd('rewarded')
		.then(response => {
		  // Ad process done. You can track "SDK_REWARDED_WATCH_COMPLETE" event if that event triggered, that means the user watched the advertisement completely, you can give reward there.
		  PreloadRewarded();
		})
		.catch(error => {
		  // An error catched. Please don't give reward here.
		  PromptDialog("Advertising is currently unavailable, please try again later!");
		  PreloadRewarded();
		});
	  }
}

//*-------- Preload Rewarded --------*//
function PreloadRewarded() {
	if (typeof gdsdk !== 'undefined' && gdsdk.preloadAd !== 'undefined') {
		gdsdk
		  .preloadAd('rewarded')
		  .then(response => {
			// A rewarded ad can be shown to user when he/she clicked it.
		  })
		  .catch(error => {
			// Any Rewarded ad is not available to user.
		  });
	}
}

function ShowBanner(){
}

function HideBanner(){
}
window["GD_OPTIONS"] = {
    "gameId": "02143684ea9943a691c58002542929fb",
    "onEvent": function(event) {
        switch (event.name) {
            case "SDK_GAME_START":
                // advertisement done, resume game logic and unmute audio
				Laya.SoundManager.setMusicVolume(1);
				Laya.SoundManager.setSoundVolume(1);
				Laya.timer.scale = 1;
                break;
            case "SDK_GAME_PAUSE":
				Laya.SoundManager.setMusicVolume(0);
				Laya.SoundManager.setSoundVolume(0);
				Laya.timer.scale = 0;
                break;
            case "SDK_GDPR_TRACKING":
                // this event is triggered when your user doesn't want to be tracked
                break;
            case "SDK_GDPR_TARGETING":
                // this event is triggered when your user doesn't want personalised targeting of ads and such
                break;
            case "SDK_REWARDED_WATCH_COMPLETE":
                // this event is triggered when your user completely watched rewarded ad
				if(window.successReward)
					successReward();
                break;
        }
    },
};
(function(d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s);
    js.id = id;
    js.src = './patch/gamedistribution/main.js?html5.api.gamedistribution.com/main.min.js';
    fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'gamedistribution-jssdk'));

function PromptDialog(msg, duration = 3e3) {
	if (!this.prompt_) {
		this.prompt_ = document.createElement('div');
		this.prompt_.style.cssText = "font-family:siyuan;max-width:80%;min-width:320px;padding:10px 10px 10px 10px;min-height:40px;color: rgb(255, 255, 255);line-height: 20px;text-align:center;border-radius: 4px;position: fixed;top: 40%;left: 50%;transform: translate(-50%, -50%);z-index: 999999;background: rgba(0, 0, 0,.7);font-size: 16px;";
		document.body.appendChild(this.prompt_);
	}
	this.prompt_.innerHTML = msg;
	duration = isNaN(duration) ? 3e3 : duration;
	this.prompt_.style.display = "inline";
	this.prompt_.style.opacity = '1';
	setTimeout(function() {
		var d = 0.5;
		this.prompt_.style.webkitTransition = '-webkit-transform ' + d + 's ease-in, opacity ' + d + 's ease-in';
		this.prompt_.style.opacity = '0';
		this.prompt_.style.display = "none";
	}.bind(this), duration);
}