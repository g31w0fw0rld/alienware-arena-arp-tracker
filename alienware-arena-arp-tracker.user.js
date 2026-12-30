// ==UserScript==
// @name         Alienware Arena ARP Tracker
// @namespace    http://tampermonkey.net/
// @version      1.3.20
// @description  ARP panel for Alienware Arena. Almost everything you earn there expires —at 00:00 UTC, on Monday, when the season closes, when an event ends— and the site never says it in one place. This panel does: on any page, what you have left to do, how long you have and a warning before you lose it. It only reads, it never claims. Every line is explained in "Learn more", inside the panel, and the rest is in the repository. Eight languages.
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAAAAXNSR0IArs4c6QAACn9JREFUWIWlmVusXVUVhv//H3OtfW69AB56ihbFArXaCBargle84QOS4CWaGI3x8uCDGsX7PSaA6INKFOMDGhNNbNSgqDFi1aBYLVQUUFJAkEu5WECkUGw5e43hw5xz7bUBK8LMzj77rLPPXt/5xz/GmHMcLi4uYbiCAAESQohIRCuMhBlxVpxPnJcWjHPiTLKR1IqNaIQQjGAEwiMciIiI6BAeiHrFgQADEQAYERFAAMhXkHoQgADAKD9GEBEIRAQ86IAjPBgIB52Mgk+QJEUoHBH5ahQyIBjw/FEAIhwAyMJEIt8kX0kFb8g0rRjgQCA8Y0V0QQeif5CQMpVARmSmCEfWKxhgvhIgwICDQHlnAMxagZwoNFhE+VMQRAx+0bM2iC7QAQ4GWRQSRaqKk6MH9wAivH4CA94HpwSuRA0gGRGPBDStUCAAj2wEdlmhCC/KZYGzSBShHsgJZlP1Dw/AgyQBr1hkRDYcSB4cKPqoZVsGPNBFdIgusl8QZBBBUiIhUhEMRqbxqm6VmfCAAmCvUAlM9RDrjTmFMbkSAQe6CA90Dld0UR7jiC48a9YBIkVCUhAinE6EM4J0BOGecyVqmhEROdeYfWLz8ws5zwcQkwfLCxFEGCKRRiQyEZavE8Tw98tSdhWpkoXl03vX5d/q74V88SEh41CeybsjAg4uhzfuTnaOcefLkIlad/Ti2iMOs9T86+79u2/cOx6PzVqpJZOZkUHQKaDLCRbZeR45JyLgHgSDgShZxkGkeojMN/k24I5l+JjouuiefeJRb37HKS955TMXVsz2f8SB/cuX/u6mC7detXP7bdDIRDMjwS4IEp0Hq5+c5S4hIaIQcXFx7bRpMpz6Yg0IYQgBid7SZ9YsPumcc993yqnPPUg6XHHZ7s9/8td7bj+QNBNh4fDOu67zceedh0e4l2TNGeYl+21+bsW0dTBsHajPRGI0jLRh4zEXXPTl40849iA0AJaeuPKU05521eW33vmPB0wmGsvHApGdhGo+Vv8QoM3PrRxwlDDlxlRpDGGMxEhr1qz94UXnrT3iCQenyasdpRe9Yv3vfnXD/fcum6Xs7sgQ0d8vZ0CfE9QgWEAuKFOJVmLHMKL53Bc/sLT2UdHkNb/Qfvisk8ExGWaWUjIzM6MkiZJUUpL9q4GLBxAxuBIlaptP2PSqU1/46GnyOvbpi89/2ZEBN5OllFIyS7JMMOEoWCwK1ZxCHyxmX6M0K0Okt7z99P+XJq9TX78x0ElIyVJqLCUz01CevnCJqQqDKZ0yTWlMZKhp2scgT16bNi8trEjL+0OmlFtal8IjAqUE5FwDiEnIxBCLKhoGjjCEbXz60StXLTw2IDNt2nx4wClKZpYsmVnKNuLARxMPcVIAhzS5AhmgTc/c8Nho8lq/4VDACUgyyWT5S/b2wEZM/4WmSEWUUnTU+ic9HqC161bmukeRylQOORwuZwjueUuZHpGGE6aMq/8r2x++Djt8rm4vKeaEF2QhCAjvN9Bl+zEVqUGNzr42gqsPWfF4gFasHJW9et4yTbYECsDpwbKPTQ+jsUHHICLlRJuZGT0eoHZkWYC+TYgMiR6TWl225YPCSNh0SbT8TJj74+Hpg9IToVco05TtUb8tr/7tHV2eFYlIRLpv7wN/u3b3pz94/i037nn0HPfc/cD5526/cuet+/Yt146EClBoCtN06xCgQWM3RhJaRUuMGC0xuu3mu8Pxza/+/KXHnfGlMy8Yj7v/IUngwq1/eeurv7v1/CsOHOjuvGNfbq65K7C2916nvnKrWoeFJhLQECPFjDCnmDXMWrRXX3nzk5+6NDc7N17muWdd+LbTv7zvvv3/jWa83J3zsV99/Qs7fdykNHrK0YfdcM09lGGyj53wAFNkwyQXoyFaixnDjNgaG1NjbKT0+4t3NcleddpzzZpk7Y7fXP/O1523/98PPpym6/zMD//ykm23tu2clJ5x/NLimvk/7bhDSlWkXIsrSv4yUCiH1hStMFKMiIZM6h9KYrrzjr3bL776/Z967cpV82ZNSqOr/njbp977vYcDfePcHTsuvi2lFoAs3vG+Lbtv2vv3a/dmoClLV6X6PitJhLJjiJZIookm2BQTk5S+9bVtRx51+Ne3vnv1oQtmSqn5xY+v/sn3/jSk+fOlu7//rSskuXeWxmd89qQNmxZ/vHWX1PRAg2Y+cHdRSLZi5olEy2jEJFZtlIxNT0MmIt18w50vfPmmzc9bf9obtuy778CN19/lzqsuv+U1b9rSjhKA8dg/+q4f7r13uWl00snrPnL2izc9a2nP7fd/5azLTLMptYSQm3s/7qhH0VKnAa5dtYVohEQ2QhKbnOdCU45gkchcLXnclqO+87MzJAJ4YN+BSy+54Zq/3v6cF6x/1nOeDODv19217ae7jnnams0nrlu5aiZrdvZHLt7523+ORguylkHvHBHuXXQRnYfXR+fuERE8YtWJYiIaMUMkoeGAjDAxAaVQfeyc177xbc8/eM73a8dvbznrQ9tnRiubNEOmfBwfQES4w93dy1EkQqIRJpqY6nMylWdTMjViMjVJbbL2K2f+fPdN/3w0NPfde+C8sy9r02xKrZT6WpwLI1C2itXgykdcMbuYRhhV00oluQqlkqkxa5LaB/fz0+/5ftf971by1c/94f570TQzpobU5NwzbBo9Uz1w2+q59cP0Li7OEaxXrLxozBpT2nP7/QROOOkpB6G56EfXXfDt60ajhaaZJVMtPGWxr5BAIBAskwfADpmtQGzEhmzERsrfDkBlWTZTktKVO3dv2LR05FMPfUSaa/961+c/vj3ZfNPMmrWqKFNTB3JyOqtvCMAOmTtGTMaGTFZ9IzZSUzj6INJUvUXYJdv+tvH4tUccufohNNfvuvsz7/11Nx617ZylNu9QJzR9xyAHhbrqRdph8xuyGJa1YSM2pmHIrEplQ4d5x20/uUbixuOWzATAu/jpD3Z94RPbxw+2bTOX0kgyUUMa8SFgE4/ncQuPXjzN2IqN5QEvmhq7JNRpEEzsa7dJiTISeXi3+gkzJ5y0zpL95fI999w1btrZtplNaWTWSMqRqH20CBF15doT3q/gsYefXlDYWu+hUpbKYCq3FNJySpqSZJRJqgkCmZk1qRml1Jq1ZslklPq0mrJLxIDJK5m7e+4MpQhNNICx1ifSCOXhYRm1Ik+CTUyqB3WZWUo5DSUr6dxvx2pqFZ3IqMNZkRFBep6GpumSaEKh6bFKiYJhglIHdaAymazU0kwfJaGp4b5nmPAIIKOUgWP5pqYPmViDQuRRgNV7TxSqJwbVUWH57FLxJlNyMCCSkVWZBItlQgSxFiGUQWxmG3AUMfKk0khlVTg5uYgw0gbDmsrk+c4BR5kjsg7cWYfv+YSMqIYqB42+XuTGn3KMJpGa+MaqJPm5N9PUySryzDkP5AuNBxmdR//fBzEAUlBJsqm+Vn2WX2SFkgZeIUwTjhIylSm9pioHQLD888EjEA4HKHgY3HPsgk6KedBKU0yc/ZDdWTH1IKWLEvnsUdMKFKtak9j1e9/SjaL+2yLcHYiAFIqI/P4Q5ZDgQWM547OeNszqxEj/AUg44ksrXGkmAAAAAElFTkSuQmCC
// @match        https://www.alienwarearena.com/*
// @match        https://na.alienwarearena.com/*
// @author       g31w0fw0rld
// @license      MIT
// @downloadURL  https://github.com/g31w0fw0rld/alienware-arena-arp-tracker/raw/main/alienware-arena-arp-tracker.user.js
// @updateURL    https://github.com/g31w0fw0rld/alienware-arena-arp-tracker/raw/main/alienware-arena-arp-tracker.user.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SCRIPT_VERSION = '1.3.20';

    // ------------------------------------------------------------------
    // Idiomas
    // ------------------------------------------------------------------
    // Alienware Arena se traduce a ocho idiomas con Weglot, así que el script
    // habla los mismos ocho. El orden para decidir cuál usar es:
    //
    //   1. lo que el usuario haya elegido en el panel,
    //   2. el idioma que el usuario ya eligió EN EL SITIO,
    //   3. navigator.languages.
    //
    // El paso 2 parece contradecir la regla de «no leer el lang del documento»,
    // y no lo hace: esa regla vale para ADIVINAR la preferencia, porque ese lang
    // refleja la interfaz del sitio. Pero si el usuario ha tocado el selector de
    // AWA, ese lang ES su elección explícita, y seguirla es lo correcto.
    const LANGS = ['en', 'es', 'de', 'fr', 'pt', 'br', 'zh', 'hi'];
    const LANG_PREF_KEY = 'awa-arp-lang';

    function readLangPref() {
        try { const v = localStorage.getItem(LANG_PREF_KEY); return LANGS.indexOf(v) >= 0 ? v : ''; }
        catch (e) { return ''; }
    }

    function saveLangPref(v) {
        try {
            if (LANGS.indexOf(v) >= 0) localStorage.setItem(LANG_PREF_KEY, v);
            else localStorage.removeItem(LANG_PREF_KEY);
        } catch (e) { /* almacenamiento no disponible */ }
    }

    // Tres fuentes, en este orden, y el orden importa:
    //
    //   1. La API del propio Weglot, que es la única que SIEMPRE dice la verdad.
    //   2. Su selector, que marca la elección vigente con `.wgcurrent[data-l]`.
    //   3. El `lang` del <html>, que es el último recurso y el que engaña.
    //
    // El paso 3 engaña porque **el idioma del documento lo decide Weglot en tiempo
    // de ejecución**: el servidor puede servir la página en el idioma ORIGEN
    // —inglés— y dejar que Weglot aplique después la preferencia del usuario. Se
    // ve comparando volcados: los de `view-source` traen `lang="es"`, y el del DOM
    // ya renderizado trae `lang="en"` con el switcher de Weglot inyectado dentro
    // de `#weglot-switcher-1`. Leyendo al arrancar se lee el estado de ENTRADA, no
    // la elección del usuario, y el panel salía en inglés con el sitio en español.
    // Por eso el idioma no se decide una sola vez: se vigila (ver boot).
    function siteLang() {
        let fromApi = '';
        try {
            const wg = pageWindow().Weglot;
            if (wg && typeof wg.getCurrentLang === 'function') fromApi = wg.getCurrentLang() || '';
        } catch (e) { /* Weglot aún no está */ }
        const cur = document.querySelector('#weglot-switcher-1 .wg-li.wgcurrent[data-l], .weglot_switcher .wgcurrent[data-l], .wgcurrent[data-l]');
        const fromSwitcher = cur && cur.getAttribute('data-l');
        const fromHtml = document.documentElement.getAttribute('lang');
        const code = (fromApi || fromSwitcher || fromHtml || '').toLowerCase().split('-')[0];
        return LANGS.indexOf(code) >= 0 ? code : '';
    }

    function idiomaVigente() {
        return readLangPref() || siteLang() || detectLang();
    }

    function detectLang() {
        const langs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || 'en'];
        for (const l of langs) {
            const code = String(l).toLowerCase().split('-')[0];
            if (LANGS.indexOf(code) >= 0) return code;
        }
        return 'en';
    }

    let LANG = idiomaVigente();

    // Los ocho idiomas llevan TODAS las claves. Una clave ausente cae al inglés
    // por el operador de abajo, pero eso es una red de seguridad, no un plan:
    // dejar huecos a propósito es lo que hace que un script «multiidioma» esté
    // medio en inglés sin que se note.
    const I18N = {
        en: {
            goCC: 'Click this line to go to its section of the Control Center.', goHere: 'Click this line to scroll to its section and highlight it.', goPass: 'Click this line to go to the Battle Pass.', goStore: 'Click this line to go to the Battle Store.', goVault: 'Click this line to go to the Game Vault and bid. It also marks the warning as seen.',
            goDiscord: 'Click this line to open the «Arena Connect» channel of Alienware’s Discord in a NEW TAB — the one where the polls that pay this ARP are voted. It goes straight in, so you need to be a member of the server already.',
            aviMudo: 'You can turn these warnings off with the box at the bottom of the panel, or mark this one as seen by clicking its band there.', aviday: 'The day is ending', aviweek: 'The Steam week is ending', avidawn: 'A new day has started', aviSeen: 'Mark as seen',
            avitosfull: 'Time on site: today’s cap is in', avitwitchfull: 'Twitch: today’s cap is in, you can stop watching',
            title: 'ARP today', balance: '{v} ARP', tier: 'Tier {n}', streak: 'Day {n} streak', streakOf: 'Streak {v}/{c}', monthOf: 'Days {v}/{c}',
            tos: 'Time on site', twitch: 'Twitch', qDaily: 'Daily quests', qSteam: 'Steam quests',
            calendar: 'Campaign calendar', done: 'done',
            ofCap: '{v}/{c}', dailyReset: 'Day resets in {v}', weekReset: 'Steam week: {v}',
            noData: 'Could not read the Control Center',
            langLabel: 'Language', auto: 'Automatic (site)', move: 'Move panel',
            refresh: 'Refresh now', tipRefresh: 'Reads everything again, ignoring the cache. On its own it refreshes every 15 minutes, but only while this tab is in view, and only once for the whole browser. With the warnings on it also re-reads in the background in two cases: the last half hour of the day, and while time on site or Twitch is climbing towards its cap.',
            alertOn: 'Warn me before the reset', tipTos: 'Simply being on the site pays ARP up to a daily cap. It resets at 00:00 UTC.',
            tipTwitch: 'The site does state this cap, in its FAQ: up to 15 ARP a day. It is paid 1 at a time: as measured in September 2026, one every 2.5 min on Hive and Nexus channels and one every 5 min on the rest of the list.',
            tipTwitchZero: 'Watching alone earns nothing: the AWA widget must be active on one of the channels listed in the Control Center, with your Twitch account linked.',
            tipTwitchBonus: 'Today your cap is {c}, not 15: one of your equipped artifacts raises it. The extra is earned by watching, at the same pace, once the 15 are in.',
            tipTwitchPend: 'You have the 15, but the site says there is still Twitch ARP to earn: one of your equipped artifacts raises the cap, and its extra is earned by watching, at the same pace, now that the 15 are in. The Control Center does not say how much —the Twitch widget does—, hence the «+».',
            tipDaily: 'Single use: a daily quest never comes back. When its window ends it disappears, done or not.',
            tipSteam: 'These run Monday to Monday, not daily, and the site takes up to an hour to see your playtime — and to see a game you just added. If the fixed quest’s game is in the picker of the one that lets you choose, pick it: the same hour counts for both. And if that game is free and you don’t own it, add it to your Steam library and see whether it turns up in the picker: if it does, one hour covers both.',
            tipCalendar: 'This is the CAMPAIGN calendar, the one with an «Get item» button per day. It is claimed from the CAMPAIGN ICON UP IN THE TOP BAR, just left of the notifications bell —its picture changes with every campaign, so it is not always the same logo— and clicking this line opens it. It is not the daily login one: the 7-day streak and the 28-day calendar pay themselves when you come in, and you can see both next to your tier. Claiming goes through a captcha, so the script never does it for you.',
            tipReset: 'Alienware Arena starts its day at 00:00 UTC. Everything above is lost at that moment.',
            keysFor: '{n} keys for your country at tier {t}', keysNone: 'No keys for your country ({c})',
            keysTier: 'Keys only from tier {t} — you are tier {u}',
            tipKeys: 'Read from the giveaway’s own per-country, per-tier stock, before pressing anything.',
            qtSeen: '⏱ AWA sees {p} of {n} min · {f} to go', qtZero: '⏱ AWA sees no time here yet · this quest asks for {n} min',
            qtFull: '⏱ AWA sees {p} of the {n} min it asks for · the time is in', qtPct: '⏱ AWA sees {v} % of this quest',
            tipQuest: 'The page publishes only the bar’s percentage —not a single figure—; the minutes come from multiplying it by the time the quest asks for, which is written nowhere but in its description. And it is the last thing AWA knows, not the current minute: progress only counts once you close the game, and it can take up to an hour to show up —measured here, not assumed—. So if you have just been playing, less is left than this says.',
            mQuestTime: 'On a Steam quest page the bar carries no figure at all: only a width. The script turns it into minutes —the percentage times the time the quest asks for— and says how many are left. The percentage counts by the minute, so the number is the minute AWA has on file and not a rounding of ours; what it is not is the current minute, because the site takes up to an hour to see what you played and only counts a session you have closed.',
            afford: 'You can afford this', short: '{v} ARP short', tierShort: 'Needs tier {t}', soldOut: 'Sold out', bidFrom: 'Bid from {v} ARP', bidOpen: 'Auction open', bidOver: 'Auction over', bidPending: 'Not open yet', tipOpensAt: 'It opens on {d}, your local time. ', vaultOpens: '🔓 Opens {d}, your local time', aviauction: 'The Game Vault is open', bidRemind: '🔔 Remind me', bidUnremind: '🔕 Cancel reminder', tipRemind: 'Warns you when the Game Vault opens, on ANY page where the script runs — you do not have to be in the Vault. It is the same warning as the rest: a dialog you have to close, a 👽 on the tab, and a band in the panel. There is no sound: the browser refuses to play one on this site, see the script information. It does not bid for you: bidding goes through a captcha. It fires WHEN IT OPENS because what runs out first-come are the keys on the ordinary cards. For the auctions there is no rush: the site gives you 24 h to bid, the highest bid wins and not the fastest, and it locks your ARP the moment you bid — so bidding early only takes away balance you could claim a vault game with. Click again to cancel.', tipAuction: 'A blind auction is not a purchase: you place ONE bid and only the highest ones win, so the panel shows the entry price and not what it will end up costing. In the Dinoblade auction the entry was 100 ARP and the ten winning bids ran from 7,000 to 8,500. The site marks these cards as out of stock even while they are open, which is why they are read apart from the rest.',
            mIntro: 'Everything here is read from the page. The script never claims, bids or enters anything: those all go through a captcha, and doing them by script is what gets accounts banned.',
            mDaily: 'Resets at 00:00 UTC: time on site, Twitch, the calendar day and the login streak. That hour comes from the site’s own code, not from a guess.',
            mQuests: 'Quests do not reset. Each one is single use with its own window: the daily ones vanish when it ends, and the Steam ones run Monday to Monday.',
            mTwitch: 'Twitch ARP needs the AWA widget active on one of the channels listed in the Control Center. As measured in September 2026, it pays one ARP every 2.5 min on Hive and Nexus, which the site advertises at double speed, and one every 5 min on the rest; the site may change it. A zero here does not prove the widget is off — it also reads zero before you watch anything. Some artifacts raise the daily cap above 15: the extra is earned by watching, at the same pace, once the 15 are in, and the line then counts against the new cap.',
            mTopes: 'With the warnings on, the panel tells you when you reach today’s cap of time on site and of Twitch, so you know you can stop. It counts the cap you have today, also when an artifact raises it: the site sends the time-on-site cap already raised, and it does not give the Twitch one until the end, so that warning waits for the site to mark Twitch complete —with the artifact’s extra already in— and never fires at 15. It only warns if it saw the counter below the cap that same day: if you come in with everything done, the line is already green and nothing more is needed. With the tab in the background it re-reads the Control Center while one of the two counters is going up, working out when it should reach the cap —between every 5 and every 15 minutes—, and stops once it has gone half an hour without moving.',
            mLate: 'Steam is slow on purpose: playtime and game ownership can take up to an hour to register, so a red state may just be out of date.',
            simGo: 'Click this clock to simulate whether you reach the end of the pass: you tick what you do each day and it tells you where you end up.',
            simTitle: 'Will you finish the pass?', simLeftK: 'Still to go:', simLeftV: '{f} ARP · you are on milestone {n} of {t}', simBoostK: 'From the pass:', simBoostV: '+{v} ARP in boosts', simBoostUnk: '{n} with no amount, not counted',
            simEndK: 'Closes:', simEndV: '{d} · in {v}', simNeedK: 'You need:', simPerDay: '{v} ARP/day', simSources: 'What you do each day', simLoading: 'Reading your ARP log…',
            simNoLog: 'Your ARP log could not be read: every figure is the typical one.',
            simNoSteps: 'What each milestone still needs could not be read. Open the pass page and try again.',
            simNotStarted: 'Your pass has not started: until you press «Start» on its page, nothing you earn counts.',
            simYes: '✅ With what is ticked, {v} ARP/day: you finish the pass around {d}, {n} days before it closes.',
            simNo: '❌ With what is ticked, {v} ARP/day: you stop at milestone {h}, with {p} of {c} ARP. You are {f} ARP/day short.',
            simDone: '✅ You already have every milestone of the pass.',
            simNote: 'Each figure is your daily average over the last {d} days, taken from your ARP log; Twitch and time on site count your best day for every day you did them. Figures marked ≈ are not in your log: they are what it usually pays someone who does it. It is a projection: real ARP goes up and down from one day to the next.',
            simOwn: 'Your log: {s} ARP over the last {d} days.',
            simOwnCap: 'You did it {n} of the last {d} days, and your best day paid {c}: that is what counts for every day you did it, because it is what it pays once it reaches the cap.',
            simTypical: 'Not in your log for the last {d} days. It is what it pays someone who does it, measured on an active account in October and November 2026.',
            simTypicalCap: 'Not in your log for the last {d} days. The daily cap, {c}, is counted.',
            simStreak: '7-day streak', simMonth: '28-day calendar', simPrize: 'Game prize', simEvents: 'Community events', simOther: 'Other',
            tipSimPrize: 'What your log calls «Game Prize»: a prize of varying size that usually drops on the day you complete the daily quest. It is not fixed and it does not always drop.',
            tipSimOther: 'What your log carries that is not a daily source: {n}. It starts unticked because it rarely repeats.',
            mSim: 'The Battle Pass clock opens a simulator. You tick what you do each day and it tells you whether you finish the pass before it closes, or which milestone you stop at and how much ARP a day you are short. What each milestone still needs and the ARP boosts the pass itself still gives come from its page; your pace, from the last 28 days of your ARP log, which is only requested when you open it, and once a day.',
            mPassPage: 'On the Battle Pass page, the script brings the milestone that matters into view and highlights it: the first one ready to claim, with its popup open so the button is at hand, or, if there is none, the one under way. And when you claim one, it reloads the page: the site marks it as claimed without reloading, but neither the next milestone nor the tokens catch up until the page loads again. Claiming is still up to you.',
            discord: 'Discord', tipDiscord: 'The site says Discord pays for two things — the polls and the «Arena Adventures» — and states no amount for either. The 5 here is what a day has been seen to pay; if a day pays more, this line shows it. There is no counter for it anywhere on the site, so it is read from your own ARP log, filtered to today. It only pays MONDAY TO FRIDAY: at the weekend the line goes quiet instead of asking you for something you cannot do.',
            store: 'Battle Store', storePack: '{a} ARP for {f}', storeShort: '{n} tokens short', qPass: 'Battle Pass', passNone: 'not started', passClosed: 'season over', passClaim: '{n} to claim',
            tipPassStep: 'Milestone {n} of {t}: you have {v} of the {c} ARP it asks for.', tipPassLeft: 'To finish the whole pass you need {f} more ARP.', passEnds: 'Battle Pass: {v}', storeEnds: 'Battle Store: {v}', tipPassEnds: 'When the Battle Pass ends. Until then ARP counts towards its milestones. Your tokens are NOT wiped at that point: the Battle Store opens then, for a few days.', tipStoreEnds: 'When the Battle Store closes: any tokens you have not spent are wiped then.', tipStoreHave: 'You have {n} tokens.', avistore: 'The Battle Store is closing and you have unspent tokens', storeAll: 'all bought', storeSpent: 'tokens spent', storeNone: 'not enough for any pack', tipStoreNoMore: 'The pass is over, so no more tokens can be earned: the ones you have are all there is.', tipRemindStore: 'Warns you when the Battle Store opens, on ANY page where the script runs. It is the same warning as the rest: a dialog you have to close, a 👽 on the tab and a band in the panel. It matters for the games: in Season 0 they were all gone within sixteen minutes. The ARP packs do not run out, and the panel already warns you about leftover tokens before the store closes. It does not buy anything for you. Click again to cancel.', avistoreopen: 'The Battle Store is open',
            evento: "Community event", evJoin: "not joined", evOwn: "game missing", evMin: "{v}/{c} min", evAll: "all milestones", evEnds: "Event: {v}", evNamed: "Event: {n}", goEvento: "Click this line to go to the event page.", tipEv: "Steam community events pay ARP for playtime, in milestones that need TWO things at once: the whole community reaching a total of hours, and you reaching your own. Your progress is shown in MINUTES because the site rounds to hours, so anything under one hour reads as 0 there and you cannot tell it apart from nothing at all.", tipEvJoin: "The event is live and you are NOT in it. Joining is a button on the event page, and until you press it nothing counts: playtime from before you join is thrown away — that is measured, not guessed. Joining is one way only, there is no leave button.", tipEvOwn: "The event needs the game and the site does not think you have it. If the game is Free to Play that is expected: Steam only reports free games you have actually PLAYED, so open it for a few minutes and close it. The site then takes up to an hour to notice. The «sync games» button is capped at once per hour and does not fix this on its own.",
            evOn: "under way",
            mEvento: "Steam community events pay for playtime in milestones, and each one needs the whole community to reach a total of hours AND you to reach your own. Nothing counts until you press Join on the event page, and playtime from before you join is thrown away — so the panel warns you when an event is live and you are not in it. If more than one is live, each gets its own line, the one ending soonest first. On an event page you have joined, the milestone carousel moves to the one you are on —or, once yours are all done, to the first one the community still needs—, highlights it, and the page scrolls down to it. On one you have not joined it goes to the first milestone the community still needs, without scrolling the page away from the join button.",
            tipPass: 'The pass advances with ARP from any source, milestone by milestone, and it has to be STARTED by hand when a season opens. Unclaimed milestones are handed out at the end of the season, but the battle tokens are wiped when the Battle Store closes, a few days after the pass: those are the ones with a deadline.',
            tipStore: 'The Battle Store sells ARP packs for Battle Tokens at a fixed rate, and they change from one season to the next (the last ones read: {p}), each one only once, and this line shows the most ARP your tokens already reach combining the ones you have not bought yet. It also sells games and fragments, but only the ARP has a fixed value and does not run out: in Season 0 the five games were already sold out sixteen minutes after the store opened. It matters because the store only opens once the pass ends, and only for a few days —seven in Season 0—; when it closes, the tokens left are WIPED, so they are ARP with an expiry date. It is deliberately not amber: it never feeds the end-of-day warning. The store has its own, six hours before it closes, if you still have tokens.',
            fold: 'Fold the panel', tipAcct: 'Your balance, tier and the two login counts. The streak of 7 and the calendar of 28 are NOT the same number, and neither one is the day of the month: the streak breaks if you miss a day, while the calendar counts the days you have logged in, whenever they fall. The site says so itself — its rewards go by total login days, not by the date. So you can be on streak day 1 with 8 days logged in. Both only exist in the Control Center, so on other pages they arrive a moment later.',
            tipAlert: 'Three warnings: thirty minutes before the day ends if anything of the day is still pending; SIX hours before the Steam week ends if any of those is unfinished —those take playing, not clicking—; and when the new day starts, to get going — that one greets you WHENEVER you come in, not only at midnight, and stays quiet only in the last half hour, when it would contradict the other. Each one marks the tab —a 👽 on the title and on the favicon— and leaves a band in the panel; those stay until you mark them as seen. There is also a DIALOG you have to close, but never in a background tab: the browser swallows those without showing them, so it waits until you come back. There is no sound: the browser refuses to play one on this site, see the script information. Switching this box off and on again FORGETS everything already marked, so the warnings come back. And one more, only at the end of a season: six hours before the Battle Store closes, if you still have tokens. And two with good news, so you know when you can stop: when you reach today’s cap of time on site, and of Twitch. It is the cap you have today, also when an artifact raises it —for Twitch, only once the site says it is complete, never at 15—, and only if the panel saw it below the cap that same day. With the tab in the background it re-reads only while one of those counters is going up, timed to when it should reach the cap, and stops as soon as it stalls.',
            tipLang: 'Automatic follows the language you picked on Alienware Arena.',
            tipNoData: 'The daily counters live in the Control Center. If the request fails, the panel says so instead of showing zeros that would look like «nothing pending».',
            tipTag: 'It costs {p} ARP and you have {b}.',
            tipTagDisc: 'With your artifact discount it costs {p} ARP instead of {l}, and you have {b}.',
            infoTitle: 'Script information', infoName: 'Name:', infoVersion: 'Version:',
            infoAuthor: 'Author:', infoGitHub: 'GitHub:', infoDescription: 'Description:',
            infoPrivacy: 'Privacy:', accept: 'Accept', info: 'Information',
            infoDescriptionText: 'Shows what expires and when: time on site and Twitch reset at 00:00 UTC, daily quests are single use and never come back, Steam quests run Monday to Monday, and the campaign calendar has a day waiting. When there are two Steam quests and the game of the fixed one is in the picker of the one that lets you choose, picking it makes the same hour count for both. If it is a free game you don’t own, adding it to your Steam library may be enough to get it into that picker. Discord only pays Monday to Friday, so at the weekend that line goes quiet instead of asking, and clicking it opens the «Arena Connect» channel, where the polls are voted. The Battle Pass line says how far you are into the milestone you are on, and a clock counts down to the end of the pass; its tokens are wiped when the Battle Store closes, a few days later, so the panel says what yours are worth in ARP and warns you six hours before the store closes if you have any left. The packs change from one season to the next, so it reads them from the store itself every time you pass by it; and once the pass is over it stops saying how many tokens you are short, because no more can be earned. On the store page, while it is still closed, a bell like the Vault one can warn you when it opens: the games there run out in minutes. Each line says in its tooltip which clock it answers to, and two countdowns —the day and the Steam week— are redrawn on their own. The lines you complete in the Control Center take you straight to their section of it and highlight it, even if you are already there. On a giveaway page it reads the giveaway’s own per-country, per-tier stock and says whether there are keys for you before you press anything. In the Marketplace and the Vault it marks every card with what you can afford, what needs a higher tier and what is sold out. With a Marketplace discount artifact equipped, it counts the discounted price, which is what you actually pay. It can also warn you three times —before the day ends, six hours before the Steam week ends, and when the new day starts— with a dialog you have to close. And twice more with good news: when you reach today’s cap of time on site and of Twitch —the cap you have today, also when an artifact raises it—, so you know you can stop. There is no sound: it was tried three ways on this site and the browser blocks it every time, while the very same code does play on other sites; from inside the page there is nothing left to fix. A dialog, the 👽 mark on the tab and a band in the panel do reach you, and none of them needs a permission we do not have. It re-reads on its own every 15 minutes, and the ⟳ button re-reads everything right away. It only reads: it never claims, bids or enters anything, because all of that goes through a captcha.',
            infoPrivacyText: 'Your settings —language, panel corner, the warning— stay in your browser only. The script reads the page you are on and asks the site, with your session, only for pages of your own: the Control Center, your ARP log, the Battle Pass and its store, the home page and the Steam events; the pass simulator also reads the last 28 days of your log, only when you open it, and keeps nothing but each source’s total. No third parties, and nothing is sent to the script author.',
        },
        es: {
            goCC: 'Pulsa esta línea para ir a su sección del Centro de control.', goHere: 'Pulsa esta línea para bajar a su sección y resaltarla.', goPass: 'Pulsa esta línea para ir al pase de batalla.', goStore: 'Pulsa esta línea para ir a la tienda de batalla.', goVault: 'Pulsa esta línea para ir a la Bóveda y pujar. Además marca el aviso como visto.',
            goDiscord: 'Pulsa esta línea para abrir el canal «Arena Connect» del Discord de Alienware en una PESTAÑA NUEVA —el canal donde se vota en las encuestas que pagan este ARP—. Va directo, así que hay que ser miembro del servidor ya.',
            aviMudo: 'Puedes desactivar estos avisos con la casilla del pie del panel, o marcar este como visto pulsando su banda ahí mismo.', aviday: 'Se acaba el día', aviweek: 'Se acaba la semana de Steam', avidawn: 'Empieza un día nuevo', aviSeen: 'Marcar como visto',
            avitosfull: 'Tiempo en el sitio: ya tienes el tope de hoy', avitwitchfull: 'Twitch: ya tienes el tope de hoy, puedes dejar de verlo',
            title: 'ARP de hoy', balance: '{v} ARP', tier: 'Nivel {n}', streak: 'Racha día {n}', streakOf: 'Racha {v}/{c}', monthOf: 'Días {v}/{c}',
            tos: 'Tiempo en el sitio', twitch: 'Twitch', qDaily: 'Quests diarias', qSteam: 'Quests de Steam',
            calendar: 'Calendario de campaña', done: 'hecho',
            ofCap: '{v}/{c}', dailyReset: 'El día reinicia en {v}', weekReset: 'Semana de Steam: {v}',
            noData: 'No se pudo leer el Centro de control',
            langLabel: 'Idioma', auto: 'Automático (el del sitio)', move: 'Mover el panel',
            refresh: 'Actualizar ahora', tipRefresh: 'Vuelve a leerlo todo, saltándose la caché. Solo se refresca cada 15 minutos mientras miras esta pestaña, y una vez para todo el navegador. Con los avisos activados relee también de fondo en dos casos: la última media hora del día, y mientras el tiempo en el sitio o Twitch suben hacia su tope.',
            alertOn: 'Avisarme antes del reinicio', tipTos: 'Estar en el sitio ya paga ARP, hasta un tope diario. Se reinicia a las 00:00 UTC.',
            tipTwitch: 'El tope lo dice el propio sitio en su FAQ: hasta 15 ARP al día. Se paga de uno en uno: según lo medido en septiembre de 2026, uno cada 2,5 min en los canales de Colmena (Hive) y Nexus, y uno cada 5 min en el resto de la lista.',
            tipTwitchZero: 'Verlo no basta: el widget de AWA tiene que estar activo en uno de los canales de la lista del Centro de control, y con tu cuenta de Twitch vinculada.',
            tipTwitchBonus: 'Hoy tu tope es {c}, no 15: lo sube uno de tus artefactos equipados. El extra se gana viendo, al mismo ritmo, cuando ya tienes los 15.',
            tipTwitchPend: 'Tienes los 15, pero el sitio dice que aún queda ARP de Twitch por ganar: uno de tus artefactos equipados sube el tope, y su extra se gana viendo, al mismo ritmo, ahora que ya tienes los 15. El Centro de control no dice cuánto —el widget de Twitch sí—, de ahí el «+».',
            tipDaily: 'De un solo uso: una quest diaria no vuelve. Al acabar su ventana desaparece, hecha o sin hacer.',
            tipSteam: 'Estas van de lunes a lunes, no por días, y el sitio tarda hasta una hora en ver lo que jugaste —y en ver un juego que acabas de añadir—. Si el juego de la quest fija sale en el selector de la que te deja elegir, elígelo: la misma hora cuenta para las dos. Y si ese juego es gratis y no lo tienes, añádelo a tu biblioteca de Steam y mira si aparece en el selector: si aparece, una hora vale para las dos.',
            tipCalendar: 'Este es el calendario de CAMPAÑA, el que tiene un botón «Obtener artículo» por día. Se cobra en el ICONO DE LA CAMPAÑA DE LA BARRA DE ARRIBA, justo a la izquierda de la campana de avisos —su dibujo cambia con cada campaña, así que no siempre es el mismo logo— y pulsando esta línea se abre. No es el de entrar cada día: la racha de 7 y el calendario de 28 se pagan solos al entrar, y los dos se ven al lado de tu nivel. Reclamar pasa por un captcha, así que el script no lo hace por ti.',
            tipReset: 'Alienware Arena empieza su día a las 00:00 UTC. Todo lo de arriba se pierde en ese momento.',
            keysFor: '{n} claves para tu país en el nivel {t}', keysNone: 'Sin claves para tu país ({c})',
            keysTier: 'Claves solo desde el nivel {t} — tú eres nivel {u}',
            tipKeys: 'Leído del inventario por país y por nivel del propio sorteo, antes de pulsar nada.',
            qtSeen: '⏱ AWA te ve {p} de {n} min · le faltan {f}', qtZero: '⏱ AWA aún no te ve tiempo aquí · la quest pide {n} min',
            qtFull: '⏱ AWA te ve {p} de los {n} min que pide · el tiempo ya está', qtPct: '⏱ AWA te ve el {v} % de esta quest',
            tipQuest: 'La página solo publica el porcentaje de la barra —ni una cifra—; los minutos salen de multiplicarlo por el tiempo que pide la quest, que no está escrito en ningún sitio más que en su descripción. Y es lo último que AWA sabe, no el minuto actual: el progreso solo cuenta cuando cierras el juego, y puede tardar hasta una hora en aparecer —medido aquí, no supuesto—. Así que si acabas de jugar, te falta menos de lo que dice.',
            mQuestTime: 'En la página de una quest de Steam la barra no lleva ni una cifra: solo un ancho. El script lo convierte en minutos —el porcentaje por el tiempo que pide la quest— y dice cuántos faltan. El porcentaje cuenta al minuto, así que el número es el minuto que AWA tiene apuntado y no un redondeo nuestro; lo que no es es el minuto actual, porque el sitio tarda hasta una hora en ver lo que jugaste y solo cuenta una sesión que hayas cerrado.',
            afford: 'Te alcanza', short: 'te faltan {v} ARP', tierShort: 'Pide nivel {t}', soldOut: 'Agotado', bidFrom: 'Puja desde {v} ARP', bidOpen: 'Subasta abierta', bidOver: 'Subasta terminada', bidPending: 'Aún no abre', tipOpensAt: 'Abre el {d}, en tu hora local. ', vaultOpens: '🔓 Abre el {d}, en tu hora local', aviauction: 'El Game Vault está abierto', bidRemind: '🔔 Avísame', bidUnremind: '🔕 No avisar', tipRemind: 'Te avisa cuando el Game Vault abra, en CUALQUIER página donde corra el script — no hace falta que estés en la Bóveda. Es el mismo aviso que el resto: un diálogo que hay que cerrar, un 👽 en la pestaña y una banda en el panel. No hay sonido: el navegador se niega a reproducirlo en este sitio, lo cuenta la información del script. No puja por ti: pujar pasa por un captcha. Salta AL ABRIR porque lo que se agota por orden de llegada son las claves de las tarjetas normales. Para las subastas no corre prisa: el sitio da 24 h para pujar, gana la puja más alta y no la más rápida, y te bloquea el ARP en cuanto pujas — así que pujar pronto solo te quita saldo para reclamar un juego de la bóveda. Vuelve a pulsar para cancelarlo.', tipAuction: 'Una subasta a ciegas no es una compra: pones UNA puja y solo ganan las más altas, así que el panel enseña la entrada y no lo que va a acabar costando. En la de Dinoblade la entrada eran 100 ARP y las diez ganadoras fueron de 7.000 a 8.500. El sitio marca estas tarjetas como agotadas incluso con la subasta abierta, y por eso se leen aparte de las demás.',
            mIntro: 'Todo lo de aquí se lee de la página. El script no reclama, no puja y no participa en nada: todo eso pasa por un captcha, y hacerlo por script es lo que hace que baneen cuentas.',
            mDaily: 'Se reinician a las 00:00 UTC: el tiempo en el sitio, Twitch, el día del calendario y la racha de login. Esa hora sale del código del propio sitio, no de una suposición.',
            mQuests: 'Las quests no se reinician. Cada una es de un solo uso con su ventana: las diarias desaparecen al acabarla, y las de Steam van de lunes a lunes.',
            mTwitch: 'El ARP de Twitch necesita el widget de AWA activo en uno de los canales de la lista del Centro de control. Según lo medido en septiembre de 2026, paga un ARP cada 2,5 min en Colmena (Hive) y Nexus, que el sitio anuncia al doble de velocidad, y uno cada 5 min en el resto; el sitio puede cambiarlo. Un cero aquí no demuestra que esté apagado: también marca cero antes de que veas nada. Algunos artefactos suben el tope diario por encima de 15: el extra se gana viendo, al mismo ritmo, cuando ya tienes los 15, y la línea pasa a contar contra el tope nuevo.',
            mTopes: 'Con los avisos activados, el panel te dice cuándo llegas al tope de hoy de tiempo en el sitio y de Twitch, para que sepas que ya puedes parar. Cuenta el tope que tengas hoy, también si un artefacto lo sube: el de tiempo en el sitio lo manda el propio sitio ya subido, y el de Twitch no lo da hasta el final, así que ese aviso espera a que el sitio dé Twitch por completo —con el extra del artefacto ya cobrado— y nunca salta al llegar a 15. Solo avisa si vio el contador por debajo del tope ese mismo día: si entras con todo hecho, la línea ya sale en verde y no hace falta más. Con la pestaña de fondo relee el Centro de control mientras uno de los dos contadores sube, calculando cuándo debería llegar al tope —entre cada 5 y cada 15 minutos—, y deja de hacerlo en cuanto lleva media hora sin moverse.',
            mLate: 'Steam va con retraso por diseño: el tiempo jugado y la propiedad de un juego tardan hasta una hora en registrarse, así que un estado en rojo puede ser solo un dato viejo.',
            simGo: 'Pulsa este reloj para simular si llegas al final del pase: marcas lo que haces cada día y te dice dónde acabas.',
            simTitle: '¿Llegas al final del pase?', simLeftK: 'Te falta:', simLeftV: '{f} ARP · vas por el hito {n} de {t}', simBoostK: 'Lo pone el pase:', simBoostV: '+{v} ARP en aumentos', simBoostUnk: '{n} sin cifra, no se cuentan',
            simEndK: 'Cierra:', simEndV: '{d} · dentro de {v}', simNeedK: 'Necesitas:', simPerDay: '{v} ARP/día', simSources: 'Lo que haces cada día', simLoading: 'Leyendo tu registro de ARP…',
            simNoLog: 'No se pudo leer tu registro de ARP: todas las cifras son las típicas.',
            simNoSteps: 'No se pudo leer lo que le falta a cada hito. Abre la página del pase y vuelve a probar.',
            simNotStarted: 'Tu pase está sin empezar: hasta que pulses «Iniciar» en su página no cuenta nada de lo que ganes.',
            simYes: '✅ Con lo marcado, {v} ARP/día: completas el pase hacia el {d}, {n} días antes de que cierre.',
            simNo: '❌ Con lo marcado, {v} ARP/día: te quedas en el hito {h}, con {p} de {c} ARP. Te faltan {f} ARP/día.',
            simDone: '✅ Ya tienes todos los hitos del pase.',
            simNote: 'Cada cifra es tu media diaria de los últimos {d} días, sacada de tu registro de ARP; Twitch y el tiempo en el sitio cuentan tu mejor día por cada día que los hiciste. Las cifras con ≈ no salen en tu registro: son lo que suele dar a quien lo hace. Es una proyección: el ARP de verdad sube y baja de un día a otro.',
            simOwn: 'Tu registro: {s} ARP en los últimos {d} días.',
            simOwnCap: 'Lo hiciste {n} de los últimos {d} días, y tu mejor día dio {c}: eso es lo que cuenta por cada día que lo hiciste, porque es lo que da en cuanto llega al tope.',
            simTypical: 'No sale en tu registro de los últimos {d} días. Es lo que da a quien lo hace, medido en una cuenta activa en octubre y noviembre de 2026.',
            simTypicalCap: 'No sale en tu registro de los últimos {d} días. Se cuenta el tope diario, {c}.',
            simStreak: 'Racha de 7 días', simMonth: 'Calendario de 28 días', simPrize: 'Premio del juego', simEvents: 'Eventos comunitarios', simOther: 'Otros',
            tipSimPrize: 'Lo que tu registro llama «Game Prize»: un premio de cantidad variable que suele caer el día que completas la quest diaria. No es fijo y no siempre cae.',
            tipSimOther: 'Lo que tu registro trae sin ser una fuente de cada día: {n}. Va sin marcar porque no suele repetirse.',
            mSim: 'El reloj del pase de batalla abre un simulador. Marcas lo que haces cada día y te dice si completas el pase antes de que cierre, o en qué hito te quedas y cuánto ARP al día te falta. Lo que le falta a cada hito y los aumentos de ARP que aún da el propio pase salen de su página; tu ritmo, de los últimos 28 días de tu registro de ARP, que solo se pide al abrirlo, y una vez al día.',
            mPassPage: 'En la página del pase, el script lleva la vista al hito que toca y lo resalta: el primero por reclamar, con su ventana abierta para que tengas el botón a mano, o, si no hay ninguno, el que está en curso. Y cuando reclamas uno, recarga la página: el sitio lo marca como cobrado sin recargar, pero ni el hito siguiente ni las fichas se ponen al día hasta que se vuelve a cargar. Reclamar lo sigues haciendo tú.',
            discord: 'Discord', tipDiscord: 'El sitio dice que Discord paga por dos cosas —las encuestas y las «Arena Adventures»— y no publica el importe de ninguna. Los 5 de aquí son lo que se ha visto pagar en un día; si un día paga más, la línea lo enseña. No hay contador para esto en ninguna parte del sitio, así que se lee de tu propio registro de ARP, filtrado a hoy. Solo paga de LUNES A VIERNES: el fin de semana la línea se calla en vez de pedirte algo que no se puede hacer.',
            store: 'Tienda de batalla', storePack: '{a} ARP por {f}', storeShort: 'faltan {n} fichas', qPass: 'Pase de batalla', passNone: 'sin empezar', passClosed: 'temporada cerrada', passClaim: '{n} por reclamar',
            tipPassStep: 'Hito {n} de {t}: llevas {v} de los {c} ARP que pide.', tipPassLeft: 'Para completar el pase entero faltan {f} ARP.', passEnds: 'Pase de batalla: {v}', storeEnds: 'Tienda de batalla: {v}', tipPassEnds: 'Cuándo termina el pase de batalla. Hasta entonces el ARP cuenta para sus hitos. Las fichas NO se borran en ese momento: es cuando abre la tienda de batalla, por unos días.', tipStoreEnds: 'Cuándo cierra la tienda de batalla: las fichas que no hayas gastado se borran entonces.', tipStoreHave: 'Tienes {n} fichas.', avistore: 'Cierra la tienda de batalla y te quedan fichas', storeAll: 'todos comprados', storeSpent: 'fichas gastadas', storeNone: 'no alcanza para ningún paquete', tipStoreNoMore: 'El pase ya terminó, así que ya no se ganan más fichas: las que tienes son las que hay.', tipRemindStore: 'Te avisa cuando abra la Tienda de Batalla, en CUALQUIER página donde corra el script. Es el mismo aviso que el resto: un diálogo que hay que cerrar, un 👽 en la pestaña y una banda en el panel. Importa por los juegos: en la Temporada 0 se agotaron todos en menos de dieciséis minutos. Los paquetes de ARP no se agotan, y de las fichas que te queden ya avisa el panel antes de que cierre la tienda. No compra nada por ti. Vuelve a pulsar para cancelarlo.', avistoreopen: 'La tienda de batalla está abierta',
            evento: "Evento comunitario", evJoin: "sin unirte", evOwn: "falta el juego", evMin: "{v}/{c} min", evAll: "todos los hitos", evEnds: "Evento: {v}", evNamed: "Evento: {n}", goEvento: "Pulsa esta línea para ir a la página del evento.", tipEv: "Los eventos comunitarios de Steam pagan ARP por tiempo jugado, en hitos que exigen DOS cosas a la vez: que toda la comunidad llegue a un total de horas y que llegues tú a las tuyas. Tu progreso va en MINUTOS porque el sitio redondea a horas, así que por debajo de una hora él muestra 0 y no se distingue de no haber jugado nada.", tipEvJoin: "El evento está en vivo y NO estás dentro. Unirse es un botón de la página del evento, y hasta que lo pulsas no cuenta nada: el tiempo jugado antes de unirte se tira — está medido, no supuesto. Unirse es de ida: no hay botón para salirse.", tipEvOwn: "El evento pide el juego y el sitio no cree que lo tengas. Si el juego es Free to Play es lo esperable: Steam solo informa de los juegos gratis que has JUGADO de verdad, así que ábrelo unos minutos y ciérralo. El sitio tarda hasta una hora en enterarse. El botón de «sincronizar juegos» está limitado a una vez por hora y por sí solo no arregla esto.",
            evOn: "en marcha",
            mEvento: "Los eventos comunitarios de Steam pagan por tiempo jugado en hitos, y cada uno exige que la comunidad entera llegue a un total de horas Y que llegues tú a las tuyas. No cuenta nada hasta que pulsas «unirse» en la página del evento, y el tiempo jugado antes de unirte se tira — por eso el panel avisa cuando hay un evento vivo y no estás dentro. Si hay más de uno vivo, cada uno va en su propia línea, primero el que acaba antes. En la página de un evento al que te has unido, el carrusel de hitos se coloca en el que te toca —o, si ya tienes todos, en el primero que le falta a la comunidad—, lo resalta y la página baja hasta él. En uno al que no te has unido va al primer hito que le falta a la comunidad, sin bajar la página para no quitarte de delante el botón de unirte.",
            tipPass: 'El pase avanza con ARP de cualquier fuente, hito a hito, y hay que EMPEZARLO a mano cuando abre una temporada. Los hitos sin reclamar se entregan al cerrar, pero las fichas de batalla se borran al cerrar la tienda de batalla, unos días después del pase: esas son las que tienen prisa.',
            tipStore: 'La Tienda de Batalla vende con fichas paquetes de ARP a precio fijo, que cambian de una temporada a otra (los últimos leídos: {p}), cada uno una sola vez, y esta línea enseña lo más que te dan ya tus fichas juntando los que aún no has comprado. También vende juegos y fragmentos, pero solo el ARP tiene valor fijo y no se agota: en la Temporada 0 los cinco juegos ya estaban agotados a los dieciséis minutos de abrir la tienda. Importa porque la tienda solo abre cuando termina el pase, y por pocos días —siete en la Temporada 0—; al cerrarla, las fichas que queden SE BORRAN, así que son ARP con fecha de caducidad. No sale en amarillo a propósito: nunca alimenta el aviso de fin de día. La tienda tiene el suyo, seis horas antes de cerrar, si te quedan fichas.',
            fold: 'Plegar el panel', tipAcct: 'Tu saldo, tu nivel y las dos cuentas de inicio de sesión. La racha de 7 y el calendario de 28 NO son el mismo número, y ninguno es el día del mes: la racha se rompe si fallas un día, mientras que el calendario cuenta los días que has entrado, caigan cuando caigan. Lo dice el propio sitio: sus recompensas van por días de conexión acumulados, no por la fecha. Así que puedes ir por el día 1 de racha con 8 días entrados. Los dos solo están en el Centro de control, así que en otras páginas llegan un momento después.',
            tipAlert: 'Tres avisos: media hora antes de que acabe el día si queda algo del día por hacer; SEIS horas antes de que acabe la semana de Steam si queda alguna sin hacer —esas se cumplen jugando, no pulsando—; y al empezar el día nuevo, para arrancar —ese te saluda ENTRES CUANDO ENTRES, no solo a medianoche, y solo se calla la última media hora, cuando diría lo contrario que el otro—. Cada uno marca la pestaña —un 👽 en el título y en el favicon— y deja una banda en el panel; esas se quedan hasta que las marcas como vistas. Hay además un DIÁLOGO que hay que cerrar, pero nunca en una pestaña de fondo: esos el navegador se los queda sin enseñarlos, así que espera a que vuelvas. No hay sonido: el navegador se niega a reproducirlo en este sitio, lo cuenta la información del script. Apagar y encender esta casilla OLVIDA todo lo ya marcado, así que los avisos vuelven. Y uno más, solo al final de una temporada: seis horas antes de que cierre la tienda de batalla, si aún te quedan fichas. Y dos de buenas noticias, para que sepas cuándo puedes parar: al llegar al tope de hoy de tiempo en el sitio, y al de Twitch. Es el tope que tengas hoy, también si un artefacto lo sube —el de Twitch, solo cuando el sitio lo da por completo, nunca al llegar a 15—, y solo si el panel lo vio por debajo ese mismo día. Con la pestaña de fondo relee solo mientras uno de esos contadores sube, a la hora en que debería llegar al tope, y deja de hacerlo en cuanto se para.',
            tipLang: 'El automático sigue al idioma que elegiste en Alienware Arena.',
            tipNoData: 'Los contadores del día viven en el Centro de control. Si la petición falla, el panel lo dice en vez de enseñar ceros, que se leerían como «no queda nada».',
            tipTag: 'Cuesta {p} ARP y tienes {b}.',
            tipTagDisc: 'Con el descuento de tu artefacto cuesta {p} ARP en vez de {l}, y tienes {b}.',
            infoTitle: 'Información del script', infoName: 'Nombre:', infoVersion: 'Versión:',
            infoAuthor: 'Autor:', infoGitHub: 'GitHub:', infoDescription: 'Descripción:',
            infoPrivacy: 'Privacidad:', accept: 'Aceptar', info: 'Información',
            infoDescriptionText: 'Enseña qué caduca y cuándo: el tiempo en el sitio y Twitch se reinician a las 00:00 UTC, las quests diarias son de un solo uso y no vuelven, las de Steam van de lunes a lunes, y el calendario de campaña puede tener un día esperando. Cuando hay dos quests de Steam y el juego de la fija sale en el selector de la que te deja elegir, elegirlo hace que la misma hora cuente para las dos. Y si es un juego gratis que no tienes, añadirlo a tu biblioteca de Steam puede bastar para que salga en ese selector. Discord solo paga de lunes a viernes, así que el fin de semana esa línea se calla en vez de pedirlo, y al pulsarla abre el canal «Arena Connect», que es donde se vota en las encuestas. La línea del pase de batalla dice cuánto llevas del hito en el que vas, y un reloj cuenta lo que le queda al pase; sus fichas se borran cuando cierra la tienda de batalla, unos días después, así que el panel dice cuánto ARP valen las tuyas y te avisa seis horas antes de que cierre si te quedan. Los paquetes cambian de una temporada a otra, así que los lee de la propia tienda cada vez que pasas por ella; y en cuanto termina el pase deja de decir cuántas fichas te faltan, porque ya no se gana ninguna. En la página de la tienda, mientras no abre, una campana como la de la Bóveda puede avisarte cuando abra: sus juegos se agotan en minutos. Cada línea dice en su tooltip a qué reloj responde, y dos cuentas atrás —el día y la semana de Steam— se repintan solas. Las líneas que se cumplen en el Centro de control te llevan directo a su sección y la resaltan, aunque ya estés ahí. En la ficha de un sorteo lee el inventario por país y por nivel del propio sorteo y dice si hay claves para ti antes de pulsar nada. En el Marketplace y la Bóveda marca cada tarjeta con lo que te alcanza, lo que pide más nivel y lo que está agotado. Si llevas un artefacto de descuento del Marketplace, cuenta con el precio rebajado, que es el que se paga. También puede avisarte tres veces —antes de que acabe el día, seis horas antes de que acabe la semana de Steam, y al empezar el día nuevo— con un diálogo que hay que cerrar. Y dos más con buenas noticias: al llegar al tope de hoy de tiempo en el sitio y al de Twitch —el que tengas hoy, también si un artefacto lo sube—, para que sepas que ya puedes parar. No hay sonido: se intentó de tres maneras en este sitio y el navegador lo bloquea siempre, mientras que ese mismo código sí suena en otros; desde dentro de la página no queda nada que arreglar. Un diálogo, la marca 👽 en la pestaña y una banda en el panel sí te alcanzan, y ninguno depende de un permiso que no tenemos. Se relee solo cada 15 minutos, y el botón ⟳ vuelve a leerlo todo al instante. Solo lee: no reclama, no puja y no participa en nada, porque todo eso pasa por un captcha.',
            infoPrivacyText: 'Tus ajustes —idioma, esquina del panel, el aviso— se guardan solo en tu navegador. El script lee la página en la que estás y le pide al sitio, con tu sesión, solo páginas tuyas: el Centro de control, tu registro de ARP, el pase de batalla y su tienda, la portada y los eventos de Steam; el simulador del pase lee además los últimos 28 días de tu registro, solo al abrirlo, y no guarda más que el total de cada fuente. No hay terceros y no se envía nada al autor del script.',
        },
        de: {
            goCC: 'Klicke auf diese Zeile, um zu ihrem Abschnitt im Control Center zu gehen.', goHere: 'Klicke auf diese Zeile, um zu ihrem Abschnitt zu scrollen und ihn hervorzuheben.', goPass: 'Klicke auf diese Zeile, um zum Battle Pass zu gehen.', goStore: 'Klicke auf diese Zeile, um zum Battle Store zu gehen.', goVault: 'Klicke auf diese Zeile, um zum Game Vault zu gehen und zu bieten. Sie markiert die Warnung außerdem als gesehen.',
            goDiscord: 'Klicke auf diese Zeile, um den Kanal «Arena Connect» in Alienwares Discord in einem NEUEN TAB zu öffnen — den Kanal, in dem über die Umfragen abgestimmt wird, die dieses ARP zahlen. Er führt direkt hinein, du musst also schon Mitglied des Servers sein.',
            aviMudo: 'Du kannst diese Warnungen mit dem Kästchen unten im Panel abschalten oder diese hier als gesehen markieren, indem du dort auf ihr Band klickst.', aviday: 'Der Tag geht zu Ende', aviweek: 'Die Steam-Woche geht zu Ende', avidawn: 'Ein neuer Tag hat begonnen', aviSeen: 'Als gesehen markieren',
            avitosfull: 'Zeit auf der Seite: das Tageslimit ist erreicht', avitwitchfull: 'Twitch: das Tageslimit ist erreicht, du kannst aufhören zuzuschauen',
            title: 'ARP heute', balance: '{v} ARP', tier: 'Stufe {n}', streak: 'Tag {n} in Folge', streakOf: 'Serie {v}/{c}', monthOf: 'Tage {v}/{c}',
            tos: 'Zeit auf der Seite', twitch: 'Twitch', qDaily: 'Tagesquests', qSteam: 'Steam-Quests',
            calendar: 'Kampagnen-Kalender', done: 'erledigt',
            ofCap: '{v}/{c}', dailyReset: 'Tag endet in {v}', weekReset: 'Steam-Woche: {v}',
            noData: 'Control Center konnte nicht gelesen werden',
            langLabel: 'Sprache', auto: 'Automatisch (Seite)', move: 'Panel verschieben',
            refresh: 'Jetzt aktualisieren', tipRefresh: 'Liest alles neu ein, am Cache vorbei. Von selbst nur alle 15 Minuten, nur solange dieser Tab sichtbar ist, und einmal für den ganzen Browser. Mit eingeschalteten Warnungen liest es in zwei Fällen auch im Hintergrund neu: in der letzten halben Stunde des Tages und solange die Zeit auf der Seite oder Twitch auf ihr Limit zusteigt.',
            alertOn: 'Vor dem Reset warnen', tipTos: 'Schon das Verweilen auf der Seite bringt ARP, bis zu einem Tageslimit. Reset um 00:00 UTC.',
            tipTwitch: 'Die Seite nennt dieses Limit selbst, in ihren FAQ: bis zu 15 ARP pro Tag. Ausgezahlt wird in 1er-Schritten: laut Messung vom September 2026 einer alle 2,5 Min. auf Hive- und Nexus-Kanälen und einer alle 5 Min. auf den übrigen Kanälen der Liste.',
            tipTwitchZero: 'Zuschauen allein bringt nichts: das AWA-Widget muss auf einem der im Control Center gelisteten Kanäle aktiv sein, mit verknüpftem Twitch-Konto.',
            tipTwitchBonus: 'Heute liegt dein Limit bei {c}, nicht bei 15: eines deiner ausgerüsteten Artefakte erhöht es. Das Extra verdienst du durchs Zuschauen, im selben Takt, sobald die 15 da sind.',
            tipTwitchPend: 'Du hast die 15, aber laut Seite gibt es noch Twitch-ARP zu holen: eines deiner ausgerüsteten Artefakte erhöht das Limit, und sein Extra verdienst du durchs Zuschauen, im selben Takt, jetzt wo die 15 da sind. Wie viel, sagt das Control Center nicht – das Twitch-Widget schon –, daher das «+».',
            tipDaily: 'Einmalig: eine Tagesquest kommt nicht zurück. Endet ihr Zeitfenster, verschwindet sie — erledigt oder nicht.',
            tipSteam: 'Diese laufen von Montag zu Montag, nicht täglich, und die Seite braucht bis zu einer Stunde, um Spielzeit — oder ein neu gekauftes Spiel — zu sehen. Taucht das Spiel der festen Quest in der Auswahl der frei wählbaren auf, wähle es: dieselbe Stunde zählt für beide. Und ist dieses Spiel kostenlos und du hast es nicht, füge es deiner Steam-Bibliothek hinzu und schau, ob es in der Auswahl auftaucht: wenn ja, deckt eine Stunde beide ab.',
            tipCalendar: 'Das ist der KAMPAGNEN-Kalender, der mit einer «Gegenstand holen»-Schaltfläche pro Tag. Abgeholt wird er über das KAMPAGNEN-SYMBOL OBEN IN DER LEISTE, direkt links von der Benachrichtigungsglocke —sein Bild wechselt mit jeder Kampagne, es ist also nicht immer dasselbe Logo— und ein Klick auf diese Zeile öffnet ihn. Nicht der fürs tägliche Einloggen: die 7-Tage-Serie und der 28-Tage-Kalender zahlen sich beim Hereinkommen von selbst, und beide stehen neben deiner Stufe. Das Abholen läuft über ein Captcha, das Skript macht es also nie für dich.',
            tipReset: 'Alienware Arena beginnt seinen Tag um 00:00 UTC. Alles oben verfällt in diesem Moment.',
            keysFor: '{n} Keys für dein Land auf Stufe {t}', keysNone: 'Keine Keys für dein Land ({c})',
            keysTier: 'Keys erst ab Stufe {t} — du hast Stufe {u}',
            tipKeys: 'Aus dem Bestand des Gewinnspiels nach Land und Stufe gelesen, ohne etwas anzuklicken.',
            qtSeen: '⏱ AWA sieht {p} von {n} Min. · {f} fehlen', qtZero: '⏱ AWA sieht hier noch keine Zeit · diese Quest verlangt {n} Min.',
            qtFull: '⏱ AWA sieht {p} der verlangten {n} Min. · die Zeit ist voll', qtPct: '⏱ AWA sieht {v} % dieser Quest',
            tipQuest: 'Die Seite veröffentlicht nur den Prozentwert des Balkens —keine einzige Zahl—; die Minuten ergeben sich, indem man ihn mit der von der Quest verlangten Zeit multipliziert, und die steht nirgends außer in ihrer Beschreibung. Und es ist das Letzte, was AWA weiß, nicht die aktuelle Minute: der Fortschritt zählt erst, wenn du das Spiel schließt, und kann bis zu einer Stunde brauchen, bis er auftaucht —hier gemessen, nicht vermutet—. Wenn du also gerade gespielt hast, fehlt weniger als hier steht.',
            mQuestTime: 'Auf der Seite einer Steam-Quest trägt der Balken keine einzige Zahl: nur eine Breite. Das Skript rechnet sie in Minuten um —der Prozentwert mal die von der Quest verlangte Zeit— und sagt, wie viele fehlen. Der Prozentwert zählt minutengenau, die Zahl ist also die Minute, die AWA notiert hat, und keine Rundung von uns; was sie nicht ist, ist die aktuelle Minute, denn die Seite braucht bis zu einer Stunde, um deine Spielzeit zu sehen, und zählt nur eine Sitzung, die du beendet hast.',
            afford: 'Kannst du dir leisten', short: '{v} ARP fehlen', tierShort: 'Braucht Stufe {t}', soldOut: 'Ausverkauft', bidFrom: 'Gebot ab {v} ARP', bidOpen: 'Auktion offen', bidOver: 'Auktion beendet', bidPending: 'Noch nicht offen', tipOpensAt: 'Sie öffnet am {d}, deine Ortszeit. ', vaultOpens: '🔓 Öffnet am {d}, deine Ortszeit', aviauction: 'Der Game Vault ist offen', bidRemind: '🔔 Erinnere mich', bidUnremind: '🔕 Nicht erinnern', tipRemind: 'Warnt dich, wenn der Game Vault öffnet, auf JEDER Seite, auf der das Skript läuft — du musst nicht im Vault sein. Es ist dieselbe Warnung wie die übrigen: ein Dialog, den du schließen musst, ein 👽 im Tab und ein Band im Panel. Ton gibt es keinen: der Browser spielt auf dieser Seite keinen ab, siehe Skript-Informationen. Es bietet nicht für dich: Bieten läuft über ein Captcha. Sie kommt BEIM ÖFFNEN, weil das, was nach Reihenfolge ausgeht, die Keys der normalen Karten sind. Bei den Auktionen eilt nichts: die Seite gibt dir 24 h zum Bieten, es gewinnt das höchste Gebot und nicht das schnellste, und sie sperrt dein ARP, sobald du bietest — früh zu bieten nimmt dir also nur Guthaben, mit dem du ein Vault-Spiel holen könntest. Zum Abbrechen erneut klicken.', tipAuction: 'Eine Blindauktion ist kein Kauf: du gibst EIN Gebot ab und nur die höchsten gewinnen, also zeigt das Panel den Einstieg und nicht den Endpreis. Bei Dinoblade lag der Einstieg bei 100 ARP und die zehn Gewinngebote zwischen 7.000 und 8.500. Die Seite markiert diese Karten als ausverkauft, auch solange sie offen sind — deshalb werden sie getrennt gelesen.',
            mIntro: 'Alles hier wird von der Seite gelesen. Das Skript holt nichts ab, bietet nicht und nimmt an nichts teil: das läuft alles über ein Captcha, und per Skript ist es der Grund, warum Konten gesperrt werden.',
            mDaily: 'Reset um 00:00 UTC: Zeit auf der Seite, Twitch, der Kalendertag und die Login-Serie. Diese Uhrzeit stammt aus dem Code der Seite, nicht aus einer Vermutung.',
            mQuests: 'Quests werden nicht zurückgesetzt. Jede ist einmalig mit eigenem Zeitfenster: Tagesquests verschwinden am Ende, Steam-Quests laufen von Montag zu Montag.',
            mTwitch: 'Twitch-ARP braucht das aktive AWA-Widget auf einem der im Control Center gelisteten Kanäle. Laut Messung vom September 2026 gibt es ein ARP alle 2,5 Min. auf Hive und Nexus, die die Seite mit doppelter Geschwindigkeit bewirbt, und eines alle 5 Min. auf den übrigen; die Seite kann das ändern. Eine Null beweist nicht, dass es aus ist — sie steht auch da, bevor du etwas ansiehst. Manche Artefakte heben das Tageslimit über 15: das Extra verdienst du durchs Zuschauen, im selben Takt, sobald die 15 da sind, und die Zeile zählt dann gegen das neue Limit.',
            mTopes: 'Mit eingeschalteten Warnungen sagt dir das Panel, wann du das heutige Limit für die Zeit auf der Seite und für Twitch erreichst, damit du weißt, dass du aufhören kannst. Es zählt das Limit, das du heute hast, auch wenn ein Artefakt es anhebt: das Limit für die Zeit auf der Seite schickt die Seite schon angehoben, und das von Twitch verrät sie erst am Ende, also wartet diese Warnung, bis die Seite Twitch als abgeschlossen meldet —mit dem Extra des Artefakts schon gutgeschrieben— und kommt nie bei 15. Es warnt nur, wenn es den Zähler am selben Tag unter dem Limit gesehen hat: kommst du herein, wenn schon alles erledigt ist, ist die Zeile bereits grün und mehr braucht es nicht. Im Hintergrund-Tab liest es das Control Center neu, solange einer der beiden Zähler steigt, und rechnet aus, wann er das Limit erreichen sollte —zwischen alle 5 und alle 15 Minuten—; nach einer halben Stunde ohne Bewegung hört es auf.',
            mLate: 'Steam ist absichtlich langsam: Spielzeit und Spielbesitz brauchen bis zu einer Stunde, ein roter Status kann also nur veraltet sein.',
            simGo: 'Klick auf diese Uhr, um zu simulieren, ob du das Ende des Passes erreichst: Du hakst ab, was du jeden Tag machst, und sie sagt dir, wo du landest.',
            simTitle: 'Schaffst du den ganzen Pass?', simLeftK: 'Es fehlen:', simLeftV: '{f} ARP · du bist bei Meilenstein {n} von {t}', simBoostK: 'Vom Pass:', simBoostV: '+{v} ARP an Boosts', simBoostUnk: '{n} ohne Betrag, nicht gezählt',
            simEndK: 'Endet:', simEndV: '{d} · in {v}', simNeedK: 'Du brauchst:', simPerDay: '{v} ARP/Tag', simSources: 'Was du jeden Tag machst', simLoading: 'Dein ARP-Log wird gelesen…',
            simNoLog: 'Dein ARP-Log konnte nicht gelesen werden: Alle Werte sind die typischen.',
            simNoSteps: 'Was jedem Meilenstein noch fehlt, konnte nicht gelesen werden. Öffne die Pass-Seite und versuch es noch einmal.',
            simNotStarted: 'Dein Pass ist nicht gestartet: Bis du auf seiner Seite «Starten» drückst, zählt nichts, was du verdienst.',
            simYes: '✅ Mit dem Angehakten, {v} ARP/Tag: Du schließt den Pass etwa am {d} ab, {n} Tage vor dem Ende.',
            simNo: '❌ Mit dem Angehakten, {v} ARP/Tag: Du bleibst bei Meilenstein {h} stehen, mit {p} von {c} ARP. Dir fehlen {f} ARP/Tag.',
            simDone: '✅ Du hast schon alle Meilensteine des Passes.',
            simNote: 'Jeder Wert ist dein Tagesschnitt der letzten {d} Tage, aus deinem ARP-Log; Twitch und Zeit auf der Seite zählen deinen besten Tag für jeden Tag, an dem du sie gemacht hast. Werte mit ≈ stehen nicht in deinem Log: Sie sind das, was es jemandem, der es macht, normalerweise bringt. Es ist eine Hochrechnung: Echtes ARP schwankt von Tag zu Tag.',
            simOwn: 'Dein Log: {s} ARP in den letzten {d} Tagen.',
            simOwnCap: 'Du hast es an {n} der letzten {d} Tage gemacht, und dein bester Tag brachte {c}: Das zählt für jeden Tag, an dem du es gemacht hast, weil es das ist, was es bringt, sobald es das Limit erreicht.',
            simTypical: 'Nicht in deinem Log der letzten {d} Tage. Das bringt es jemandem, der es macht, gemessen an einem aktiven Konto im Oktober und November 2026.',
            simTypicalCap: 'Nicht in deinem Log der letzten {d} Tage. Gezählt wird das Tageslimit, {c}.',
            simStreak: '7-Tage-Serie', simMonth: '28-Tage-Kalender', simPrize: 'Spielpreis', simEvents: 'Community-Events', simOther: 'Sonstiges',
            tipSimPrize: 'Was dein Log «Game Prize» nennt: ein Preis von wechselnder Höhe, der meist an dem Tag fällt, an dem du die Tagesquest abschließt. Er ist nicht fest und fällt nicht immer.',
            tipSimOther: 'Was dein Log enthält, ohne eine tägliche Quelle zu sein: {n}. Es ist nicht angehakt, weil es sich selten wiederholt.',
            mSim: 'Die Uhr des Battle Pass öffnet einen Simulator. Du hakst ab, was du jeden Tag machst, und er sagt dir, ob du den Pass vor dem Ende abschließt oder bei welchem Meilenstein du stehen bleibst und wie viel ARP pro Tag dir fehlt. Was jedem Meilenstein noch fehlt und die ARP-Boosts, die der Pass selbst noch gibt, kommen von seiner Seite; dein Tempo aus den letzten 28 Tagen deines ARP-Logs, das nur beim Öffnen abgefragt wird, und einmal am Tag.',
            mPassPage: 'Auf der Battle-Pass-Seite holt das Skript den Meilenstein, auf den es ankommt, ins Bild und hebt ihn hervor: den ersten, der abgeholt werden kann, mit geöffnetem Fenster, damit du den Knopf zur Hand hast, oder, wenn es keinen gibt, den laufenden. Und wenn du einen abholst, lädt es die Seite neu: Die Seite markiert ihn ohne Neuladen als abgeholt, aber weder der nächste Meilenstein noch die Marken werden aktualisiert, bis sie neu geladen wird. Abholen musst du weiterhin selbst.',
            discord: 'Discord', tipDiscord: 'Laut Seite zahlt Discord für zwei Dinge — die Umfragen und die «Arena Adventures» — und nennt für keines einen Betrag. Die 5 hier sind das, was ein Tag bisher gebracht hat; bringt ein Tag mehr, zeigt die Zeile es. Einen Zähler dafür gibt es auf der Seite nirgends, also wird aus deinem eigenen ARP-Log gelesen, auf heute gefiltert. Es zahlt nur von MONTAG BIS FREITAG: am Wochenende schweigt die Zeile, statt dich um etwas Unmögliches zu bitten.',
            store: 'Battle Store', storePack: '{a} ARP für {f}', storeShort: '{n} Marken fehlen', qPass: 'Battle Pass', passNone: 'nicht gestartet', passClosed: 'Saison beendet', passClaim: '{n} abzuholen',
            tipPassStep: 'Meilenstein {n} von {t}: du hast {v} der {c} ARP, die er verlangt.', tipPassLeft: 'Bis zum Ende des ganzen Pass fehlen {f} ARP.', passEnds: 'Battle Pass: {v}', storeEnds: 'Battle Store: {v}', tipPassEnds: 'Wann der Battle Pass endet. Bis dahin zählt ARP für seine Meilensteine. Deine Marken werden dann NICHT gelöscht: genau dann öffnet der Battle Store, für ein paar Tage.', tipStoreEnds: 'Wann der Battle Store schließt: nicht ausgegebene Marken werden dann gelöscht.', tipStoreHave: 'Du hast {n} Marken.', avistore: 'Der Battle Store schließt und du hast noch Marken', storeAll: 'alle gekauft', storeSpent: 'Marken ausgegeben', storeNone: 'reicht für kein Paket', tipStoreNoMore: 'Der Pass ist vorbei, neue Marken gibt es keine mehr: die du hast, sind alle.', tipRemindStore: 'Warnt dich, wenn der Battle Store öffnet, auf JEDER Seite, auf der das Skript läuft. Es ist dieselbe Warnung wie die übrigen: ein Dialog, den du schließen musst, ein 👽 im Tab und ein Band im Panel. Wichtig ist das wegen der Spiele: in Saison 0 waren alle in weniger als sechzehn Minuten weg. Die ARP-Pakete gehen nicht aus, und vor übrigen Marken warnt das Panel schon, bevor der Store schließt. Es kauft nichts für dich. Zum Abbrechen erneut klicken.', avistoreopen: 'Der Battle Store ist offen',
            evento: "Community-Event", evJoin: "nicht beigetreten", evOwn: "Spiel fehlt", evMin: "{v}/{c} Min.", evAll: "alle Meilensteine", evEnds: "Event: {v}", evNamed: "Event: {n}", goEvento: "Klicke auf diese Zeile, um zur Event-Seite zu gehen.", tipEv: "Steam-Community-Events zahlen ARP für Spielzeit, in Meilensteinen, die ZWEI Dinge gleichzeitig verlangen: dass die ganze Community eine Gesamtstundenzahl erreicht und dass du deine eigene erreichst. Dein Fortschritt steht in MINUTEN, weil die Seite auf Stunden rundet — unter einer Stunde zeigt sie 0 an, ununterscheidbar von gar nichts.", tipEvJoin: "Das Event läuft und du bist NICHT dabei. Der Beitritt ist ein Knopf auf der Event-Seite, und bis du ihn drückst, zählt nichts: Spielzeit von vor dem Beitritt wird verworfen — gemessen, nicht vermutet. Der Beitritt ist endgültig, es gibt keinen Austritt.", tipEvOwn: "Das Event verlangt das Spiel und die Seite glaubt nicht, dass du es hast. Bei einem Free-to-Play-Spiel ist das zu erwarten: Steam meldet kostenlose Spiele nur, wenn du sie wirklich GESPIELT hast. Öffne es also ein paar Minuten und schließe es. Die Seite braucht danach bis zu einer Stunde. Der Knopf «Spiele synchronisieren» ist auf einmal pro Stunde begrenzt und löst das allein nicht.",
            evOn: "läuft",
            mEvento: "Steam-Community-Events zahlen für Spielzeit in Meilensteinen, und jeder verlangt, dass die ganze Community eine Gesamtstundenzahl erreicht UND dass du deine eigene erreichst. Nichts zählt, bevor du auf der Event-Seite auf «Beitreten» drückst, und Spielzeit von vorher wird verworfen — deshalb warnt das Panel, wenn ein Event läuft und du nicht dabei bist. Laufen mehrere gleichzeitig, bekommt jedes seine eigene Zeile, das zuerst endende oben. Auf der Seite eines Events, dem du beigetreten bist, springt das Meilenstein-Karussell zu dem, an dem du gerade bist —oder, wenn du alle hast, zum ersten, der der Community noch fehlt—, hebt ihn hervor, und die Seite scrollt dorthin. Bei einem, dem du nicht beigetreten bist, springt es zum ersten Meilenstein, der der Community noch fehlt, ohne die Seite vom Beitreten-Knopf wegzuscrollen.",
            tipPass: 'Der Pass läuft mit ARP aus jeder Quelle, Meilenstein für Meilenstein, und muss bei Saisonstart von Hand GESTARTET werden. Nicht abgeholte Meilensteine gibt es am Saisonende, die Battle-Token werden aber gelöscht, wenn der Battle Store schließt, ein paar Tage nach dem Pass: die haben es eilig.',
            tipStore: 'Der Battle Store verkauft ARP-Pakete gegen Marken zu festen Preisen, die sich von Saison zu Saison ändern (zuletzt gelesen: {p}), jedes nur einmal, und diese Zeile zeigt, wie viel ARP deine Marken schon erreichen, wenn du die noch nicht gekauften kombinierst. Er verkauft auch Spiele und Fragmente, aber nur ARP hat einen festen Wert und geht nicht aus: in Saison 0 waren die fünf Spiele sechzehn Minuten nach der Öffnung schon ausverkauft. Wichtig ist es, weil der Store erst öffnet, wenn der Pass endet, und nur für ein paar Tage —sieben in Saison 0—; schließt er, werden die übrigen Marken GELÖSCHT: es sind ARP mit Verfallsdatum. Bewusst nicht gelb: es speist nie die Tageswarnung. Der Store hat seine eigene, sechs Stunden vor dem Schließen, wenn du noch Marken hast.',
            fold: 'Panel einklappen', tipAcct: 'Dein Guthaben, deine Stufe und die zwei Login-Zähler. Die 7-Tage-Serie und der 28-Tage-Kalender sind NICHT dieselbe Zahl, und keine davon ist der Tag des Monats: die Serie reißt, wenn du einen Tag auslässt, während der Kalender die Tage zählt, an denen du dich angemeldet hast, wann immer sie liegen. Die Seite sagt es selbst — ihre Belohnungen richten sich nach den gesamten Login-Tagen, nicht nach dem Datum. Du kannst also bei Serientag 1 und 8 Login-Tagen stehen. Beide gibt es nur im Control Center, auf anderen Seiten kommen sie einen Moment später.',
            tipAlert: 'Drei Warnungen: dreißig Minuten vor Tagesende, wenn vom Tag noch etwas offen ist; SECHS Stunden vor Ende der Steam-Woche, wenn dort etwas offen ist —die erledigt man durch Spielen, nicht durch Klicken—; und wenn der neue Tag beginnt, zum Loslegen — die begrüßt dich, WANN IMMER du hereinschaust, nicht nur um Mitternacht, und schweigt nur in der letzten halben Stunde, wo sie der anderen widersprechen würde. Jede markiert den Tab —ein 👽 im Titel und im Favicon— und hinterlässt ein Band im Panel; beide bleiben, bis du sie als gesehen markierst. Dazu kommt ein DIALOG, den du schließen musst, aber nie in einem Hintergrund-Tab: die schluckt der Browser, ohne sie zu zeigen, also wartet er, bis du zurückkommst. Ton gibt es keinen: der Browser spielt auf dieser Seite keinen ab, siehe Skript-Informationen. Dieses Kästchen aus- und wieder einzuschalten VERGISST alles bereits Markierte, die Warnungen kommen also zurück. Und noch eine, nur am Saisonende: sechs Stunden bevor der Battle Store schließt, wenn du noch Marken hast. Und zwei mit guten Nachrichten, damit du weißt, wann du aufhören kannst: wenn du das heutige Limit für die Zeit auf der Seite erreichst, und das von Twitch. Es ist das Limit, das du heute hast, auch wenn ein Artefakt es anhebt —bei Twitch erst, wenn die Seite es als abgeschlossen meldet, nie bei 15—, und nur, wenn das Panel den Zähler am selben Tag unter dem Limit gesehen hat. Im Hintergrund-Tab liest es nur neu, solange einer dieser Zähler steigt, abgestimmt auf den Moment, in dem er das Limit erreichen sollte, und hört auf, sobald er stehen bleibt.',
            tipLang: 'Automatisch folgt der Sprache, die du auf Alienware Arena gewählt hast.',
            tipNoData: 'Die Tageszähler stehen im Control Center. Scheitert die Abfrage, sagt das Panel es — statt Nullen zu zeigen, die wie «nichts offen» aussehen.',
            tipTag: 'Kostet {p} ARP, du hast {b}.',
            tipTagDisc: 'Mit dem Rabatt deines Artefakts kostet es {p} ARP statt {l}, du hast {b}.',
            infoTitle: 'Skript-Informationen', infoName: 'Name:', infoVersion: 'Version:',
            infoAuthor: 'Autor:', infoGitHub: 'GitHub:', infoDescription: 'Beschreibung:',
            infoPrivacy: 'Datenschutz:', accept: 'Akzeptieren', info: 'Informationen',
            infoDescriptionText: 'Zeigt, was verfällt und wann: Zeit auf der Seite und Twitch werden um 00:00 UTC zurückgesetzt, Tagesquests sind einmalig und kommen nicht zurück, Steam-Quests laufen von Montag zu Montag, und im Kampagnenkalender wartet vielleicht ein Tag. Gibt es zwei Steam-Quests und taucht das Spiel der festen in der Auswahl der frei wählbaren auf, dann zählt dieselbe Stunde für beide, wenn du es wählst. Und ist es ein kostenloses Spiel, das du nicht hast, kann es genügen, es der Steam-Bibliothek hinzuzufügen, damit es in dieser Auswahl erscheint. Discord zahlt nur von Montag bis Freitag, am Wochenende schweigt diese Zeile also, und ein Klick darauf öffnet den Kanal «Arena Connect», in dem über die Umfragen abgestimmt wird. Die Battle-Pass-Zeile zeigt, wie weit du im aktuellen Meilenstein bist, und eine Uhr zählt bis zum Ende des Pass; seine Marken werden gelöscht, wenn der Battle Store ein paar Tage später schließt, deshalb sagt das Panel, wie viel ARP deine wert sind, und warnt dich sechs Stunden vor dem Schließen, wenn du noch welche hast. Die Pakete ändern sich von Saison zu Saison, deshalb liest es sie bei jedem Besuch aus dem Store selbst; und sobald der Pass vorbei ist, sagt es nicht mehr, wie viele Marken dir fehlen, weil es keine neuen mehr gibt. Auf der Store-Seite kann dich, solange er noch zu ist, eine Glocke wie die des Vault beim Öffnen warnen: die Spiele dort sind in Minuten weg. Jede Zeile nennt in ihrem Tooltip die zuständige Uhr, und zwei Countdowns —der Tag und die Steam-Woche— aktualisieren sich selbst. Die Zeilen, die im Control Center erledigt werden, bringen dich direkt zu ihrem Abschnitt und heben ihn hervor, auch wenn du schon dort bist. Auf einer Gewinnspielseite liest es den Bestand nach Land und Stufe und sagt, ob es Keys für dich gibt, bevor du etwas anklickst. Im Marketplace und im Vault markiert es jede Karte: leistbar, höhere Stufe nötig oder ausverkauft. Trägst du ein Artefakt mit Marketplace-Rabatt, rechnet es mit dem reduzierten Preis, den du tatsächlich zahlst. Es kann dich außerdem dreimal warnen —vor Tagesende, sechs Stunden vor Ende der Steam-Woche und wenn der neue Tag beginnt— mit einem Dialog, den du schließen musst. Und zweimal mit guten Nachrichten: wenn du das heutige Limit für die Zeit auf der Seite und für Twitch erreichst —das Limit, das du heute hast, auch wenn ein Artefakt es anhebt—, damit du weißt, dass du aufhören kannst. Ton gibt es keinen: auf dieser Seite wurde es dreimal versucht und der Browser blockiert ihn jedes Mal, während derselbe Code auf anderen Seiten sehr wohl klingt; von der Seite aus lässt sich nichts mehr richten. Ein Dialog, die 👽-Markierung im Tab und ein Band im Panel erreichen dich, und keines davon braucht eine Erlaubnis, die wir nicht haben. Es liest sich alle 15 Minuten von selbst neu ein, und die Schaltfläche ⟳ liest sofort alles neu. Es liest nur: es holt nichts ab, bietet nicht und nimmt an nichts teil, denn das läuft alles über ein Captcha.',
            infoPrivacyText: 'Deine Einstellungen —Sprache, Panel-Ecke, die Warnung— bleiben nur in deinem Browser. Das Skript liest die Seite, auf der du bist, und fragt mit deiner Sitzung nur deine eigenen Seiten ab: das Control Center, dein ARP-Log, den Battle Pass und seinen Store, die Startseite und die Steam-Events; der Pass-Simulator liest außerdem die letzten 28 Tage deines Logs, nur wenn du ihn öffnest, und behält nur die Summe jeder Quelle. Keine Dritten, und an den Autor des Skripts wird nichts gesendet.',
        },
        fr: {
            goCC: 'Clique sur cette ligne pour aller à sa section du Centre de contrôle.', goHere: 'Clique sur cette ligne pour descendre jusqu’à sa section et la mettre en évidence.', goPass: 'Clique sur cette ligne pour aller au pass de combat.', goStore: 'Clique sur cette ligne pour aller à la boutique de combat.', goVault: 'Clique sur cette ligne pour aller au Game Vault et enchérir. Elle marque aussi l’alerte comme vue.',
            goDiscord: 'Clique sur cette ligne pour ouvrir le salon «Arena Connect» du Discord d’Alienware dans un NOUVEL ONGLET — celui où l’on vote aux sondages qui paient cet ARP. Il y mène directement : il faut donc déjà être membre du serveur.',
            aviMudo: 'Tu peux désactiver ces alertes avec la case en bas du panneau, ou marquer celle-ci comme vue en cliquant sur son bandeau.', aviday: 'La journée se termine', aviweek: 'La semaine Steam se termine', avidawn: 'Un nouveau jour commence', aviSeen: 'Marquer comme vu',
            avitosfull: 'Temps sur le site : le plafond du jour est atteint', avitwitchfull: 'Twitch : le plafond du jour est atteint, tu peux arrêter de regarder',
            title: 'ARP du jour', balance: '{v} ARP', tier: 'Niveau {n}', streak: 'Série jour {n}', streakOf: 'Série {v}/{c}', monthOf: 'Jours {v}/{c}',
            tos: 'Temps sur le site', twitch: 'Twitch', qDaily: 'Quêtes du jour', qSteam: 'Quêtes Steam',
            calendar: 'Calendrier de campagne', done: 'fait',
            ofCap: '{v}/{c}', dailyReset: 'Le jour se réinitialise dans {v}', weekReset: 'Semaine Steam : {v}',
            noData: 'Impossible de lire le Centre de contrôle',
            langLabel: 'Langue', auto: 'Automatique (site)', move: 'Déplacer le panneau',
            refresh: 'Actualiser maintenant', tipRefresh: 'Relit tout, sans passer par le cache. Tout seul, il ne se rafraîchit que toutes les 15 minutes, uniquement si cet onglet est visible, et une seule fois pour tout le navigateur. Avec les alertes activées, il relit aussi en arrière-plan dans deux cas : la dernière demi-heure du jour, et tant que le temps sur le site ou Twitch monte vers son plafond.',
            alertOn: 'M’avertir avant la réinitialisation', tipTos: 'Rester sur le site rapporte déjà de l’ARP, jusqu’à un plafond quotidien. Remise à zéro à 00:00 UTC.',
            tipTwitch: 'Le site annonce lui-même ce plafond, dans sa FAQ : jusqu’à 15 ARP par jour. Versés 1 par 1 : d’après les mesures de septembre 2026, un toutes les 2,5 min sur les chaînes Hive et Nexus, et un toutes les 5 min sur le reste de la liste.',
            tipTwitchZero: 'Regarder ne suffit pas : le widget AWA doit être actif sur l’une des chaînes listées dans le Centre de contrôle, avec ton compte Twitch lié.',
            tipTwitchBonus: 'Aujourd’hui ton plafond est de {c}, pas 15 : l’un de tes artefacts équipés le relève. Le bonus se gagne en regardant, au même rythme, une fois les 15 acquis.',
            tipTwitchPend: 'Tu as les 15, mais le site dit qu’il reste de l’ARP Twitch à gagner : l’un de tes artefacts équipés relève le plafond, et son bonus se gagne en regardant, au même rythme, maintenant que les 15 sont acquis. Le Centre de contrôle ne dit pas combien — le widget Twitch, si —, d’où le « + ».',
            tipDaily: 'Usage unique : une quête du jour ne revient pas. Sa fenêtre terminée, elle disparaît, faite ou non.',
            tipSteam: 'Celles-ci vont de lundi à lundi, pas au jour, et le site met jusqu’à une heure à voir ton temps de jeu — ou un jeu ajouté à l’instant. Si le jeu de la quête imposée apparaît dans le sélecteur de celle au choix, choisis-le : la même heure compte pour les deux. Et si ce jeu est gratuit et que tu ne l’as pas, ajoute-le à ta bibliothèque Steam et regarde s’il apparaît dans le sélecteur : si oui, une heure couvre les deux.',
            tipCalendar: 'C’est le calendrier de CAMPAGNE, celui avec un bouton «Obtenir l’objet» par jour. Il se récupère depuis l’ICÔNE DE LA CAMPAGNE EN HAUT DANS LA BARRE, juste à gauche de la cloche de notifications —son image change à chaque campagne, ce n’est donc pas toujours le même logo— et un clic sur cette ligne l’ouvre. Ce n’est pas celui de la connexion quotidienne : la série de 7 jours et le calendrier de 28 jours se paient tout seuls à l’arrivée, et les deux s’affichent à côté de ton niveau. La récupération passe par un captcha : le script ne la fait jamais à ta place.',
            tipReset: 'Alienware Arena commence sa journée à 00:00 UTC. Tout ce qui est au-dessus est perdu à ce moment-là.',
            keysFor: '{n} clés pour ton pays au niveau {t}', keysNone: 'Aucune clé pour ton pays ({c})',
            keysTier: 'Clés seulement à partir du niveau {t} — tu es niveau {u}',
            tipKeys: 'Lu dans le stock par pays et par niveau du tirage lui-même, sans rien cliquer.',
            qtSeen: '⏱ AWA voit {p} des {n} min · il en manque {f}', qtZero: '⏱ AWA ne voit encore aucun temps ici · cette quête demande {n} min',
            qtFull: '⏱ AWA voit {p} des {n} min demandées · le temps est fait', qtPct: '⏱ AWA voit {v} % de cette quête',
            tipQuest: 'La page ne publie que le pourcentage de la barre —pas un seul chiffre— ; les minutes viennent de sa multiplication par le temps demandé par la quête, qui n’est écrit nulle part ailleurs que dans sa description. Et c’est la dernière chose que AWA sait, pas la minute actuelle : la progression ne compte qu’une fois le jeu fermé, et peut mettre jusqu’à une heure à apparaître —mesuré ici, pas supposé—. Donc si tu viens de jouer, il t’en manque moins que ce qui est affiché.',
            mQuestTime: 'Sur la page d’une quête Steam, la barre ne porte aucun chiffre : seulement une largeur. Le script la convertit en minutes —le pourcentage multiplié par le temps demandé par la quête— et dit combien il en manque. Le pourcentage compte à la minute, donc le nombre est la minute qu’AWA a notée et non un arrondi de notre part ; ce qu’il n’est pas, c’est la minute actuelle, car le site met jusqu’à une heure à voir ce que tu as joué et ne compte qu’une session que tu as fermée.',
            afford: 'Tu peux te le permettre', short: 'il manque {v} ARP', tierShort: 'Demande le niveau {t}', soldOut: 'Épuisé', bidFrom: 'Enchère dès {v} ARP', bidOpen: 'Enchère ouverte', bidOver: 'Enchère terminée', bidPending: 'Pas encore ouverte', tipOpensAt: 'Elle ouvre le {d}, à ton heure locale. ', vaultOpens: '🔓 Ouvre le {d}, à ton heure locale', aviauction: 'Le Game Vault est ouvert', bidRemind: '🔔 Préviens-moi', bidUnremind: '🔕 Annuler le rappel', tipRemind: 'Te prévient quand le Game Vault ouvre, sur N’IMPORTE QUELLE page où le script tourne — tu n’as pas besoin d’être dans le Vault. C’est la même alerte que les autres : une boîte de dialogue à fermer, un 👽 sur l’onglet et un bandeau dans le panneau. Il n’y a pas de son : le navigateur refuse d’en jouer sur ce site, voir les informations du script. Il n’enchérit pas à ta place : enchérir passe par un captcha. Elle arrive À L’OUVERTURE parce que ce qui part dans l’ordre d’arrivée, ce sont les clés des cartes ordinaires. Pour les enchères rien ne presse : le site donne 24 h pour enchérir, c’est l’enchère la plus haute qui gagne et non la plus rapide, et il bloque ton ARP dès que tu enchéris — enchérir tôt ne fait donc que te retirer du solde pour réclamer un jeu du Vault. Clique à nouveau pour annuler.', tipAuction: 'Une enchère à l’aveugle n’est pas un achat : tu poses UNE enchère et seules les plus hautes gagnent, donc le panneau affiche l’entrée et non le prix final. Pour Dinoblade l’entrée était à 100 ARP et les dix enchères gagnantes allaient de 7 000 à 8 500. Le site marque ces cartes comme épuisées même quand elles sont ouvertes ; c’est pourquoi elles sont lues à part.',
            mIntro: 'Tout ici est lu depuis la page. Le script ne récupère rien, n’enchérit pas et ne participe à rien : tout cela passe par un captcha, et le faire par script est ce qui fait bannir des comptes.',
            mDaily: 'Réinitialisation à 00:00 UTC : temps sur le site, Twitch, le jour du calendrier et la série de connexions. Cette heure vient du code du site, pas d’une supposition.',
            mQuests: 'Les quêtes ne se réinitialisent pas. Chacune est à usage unique avec sa fenêtre : celles du jour disparaissent à la fin, celles de Steam vont de lundi à lundi.',
            mTwitch: 'L’ARP Twitch exige le widget AWA actif sur l’une des chaînes listées dans le Centre de contrôle. D’après les mesures de septembre 2026, il verse un ARP toutes les 2,5 min sur Hive et Nexus, que le site annonce à vitesse double, et un toutes les 5 min sur le reste ; le site peut le changer. Un zéro ne prouve pas qu’il est éteint : il affiche zéro aussi avant que tu ne regardes quoi que ce soit. Certains artefacts relèvent le plafond quotidien au-delà de 15 : le bonus se gagne en regardant, au même rythme, une fois les 15 acquis, et la ligne compte alors sur le nouveau plafond.',
            mTopes: 'Avec les alertes activées, le panneau te dit quand tu atteins le plafond du jour du temps sur le site et de Twitch, pour que tu saches que tu peux t’arrêter. Il compte le plafond que tu as aujourd’hui, y compris quand un artefact le relève : le site envoie le plafond du temps sur le site déjà relevé, et ne donne celui de Twitch qu’à la fin, donc cette alerte attend que le site déclare Twitch complet —avec le bonus de l’artefact déjà encaissé— et ne se déclenche jamais à 15. Il n’avertit que s’il a vu le compteur sous le plafond le jour même : si tu arrives avec tout fait, la ligne est déjà verte et il n’en faut pas plus. Dans un onglet en arrière-plan, il relit le Centre de contrôle tant que l’un des deux compteurs monte, en calculant quand il devrait atteindre le plafond —entre toutes les 5 et toutes les 15 minutes—, et s’arrête dès qu’il reste une demi-heure sans bouger.',
            mLate: 'Steam est lent par conception : le temps de jeu et la possession d’un jeu mettent jusqu’à une heure à être pris en compte, un état rouge peut n’être qu’une donnée périmée.',
            simGo: 'Clique sur cette horloge pour simuler si tu arrives au bout du pass : tu coches ce que tu fais chaque jour et elle te dit où tu finis.',
            simTitle: 'Arriveras-tu au bout du pass ?', simLeftK: 'Il te manque :', simLeftV: '{f} ARP · tu es au palier {n} sur {t}', simBoostK: 'Donné par le pass :', simBoostV: '+{v} ARP en boosts', simBoostUnk: '{n} sans montant, non comptés',
            simEndK: 'Se termine :', simEndV: '{d} · dans {v}', simNeedK: 'Il te faut :', simPerDay: '{v} ARP/jour', simSources: 'Ce que tu fais chaque jour', simLoading: 'Lecture de ton journal d’ARP…',
            simNoLog: 'Ton journal d’ARP n’a pas pu être lu : tous les chiffres sont les chiffres habituels.',
            simNoSteps: 'Impossible de lire ce qu’il manque à chaque palier. Ouvre la page du pass et réessaie.',
            simNotStarted: 'Ton pass n’est pas démarré : tant que tu n’appuies pas sur «Démarrer» sur sa page, rien de ce que tu gagnes ne compte.',
            simYes: '✅ Avec ce qui est coché, {v} ARP/jour : tu termines le pass vers le {d}, {n} jours avant la fin.',
            simNo: '❌ Avec ce qui est coché, {v} ARP/jour : tu t’arrêtes au palier {h}, avec {p} sur {c} ARP. Il te manque {f} ARP/jour.',
            simDone: '✅ Tu as déjà tous les paliers du pass.',
            simNote: 'Chaque chiffre est ta moyenne par jour sur les {d} derniers jours, tirée de ton journal d’ARP ; Twitch et le temps sur le site comptent ta meilleure journée pour chaque jour où tu les as faits. Les chiffres marqués ≈ ne sont pas dans ton journal : c’est ce que ça rapporte d’habitude à qui le fait. C’est une projection : l’ARP réel monte et descend d’un jour à l’autre.',
            simOwn: 'Ton journal : {s} ARP sur les {d} derniers jours.',
            simOwnCap: 'Tu l’as fait {n} des {d} derniers jours, et ta meilleure journée a rapporté {c} : c’est ce qui compte pour chaque jour où tu l’as fait, parce que c’est ce que ça rapporte une fois au plafond.',
            simTypical: 'Absent de ton journal des {d} derniers jours. C’est ce que ça rapporte à qui le fait, mesuré sur un compte actif en octobre et novembre 2026.',
            simTypicalCap: 'Absent de ton journal des {d} derniers jours. C’est le plafond quotidien, {c}, qui compte.',
            simStreak: 'Série de 7 jours', simMonth: 'Calendrier de 28 jours', simPrize: 'Prix du jeu', simEvents: 'Événements communautaires', simOther: 'Autres',
            tipSimPrize: 'Ce que ton journal appelle «Game Prize» : un prix de montant variable qui tombe d’habitude le jour où tu termines la quête du jour. Il n’est pas fixe et ne tombe pas toujours.',
            tipSimOther: 'Ce que ton journal contient sans être une source quotidienne : {n}. Ce n’est pas coché parce que ça se répète rarement.',
            mSim: 'L’horloge du pass de combat ouvre un simulateur. Tu coches ce que tu fais chaque jour et il te dit si tu termines le pass avant la fin, ou à quel palier tu t’arrêtes et combien d’ARP par jour il te manque. Ce qu’il manque à chaque palier et les boosts d’ARP que le pass donne encore viennent de sa page ; ton rythme, des 28 derniers jours de ton journal d’ARP, demandés seulement quand tu l’ouvres, et une fois par jour.',
            mPassPage: 'Sur la page du pass de combat, le script amène à l’écran le palier qui compte et le met en évidence : le premier à récupérer, avec sa fenêtre ouverte pour que tu aies le bouton sous la main, ou, s’il n’y en a aucun, celui en cours. Et quand tu en récupères un, il recharge la page : le site le marque comme récupéré sans recharger, mais ni le palier suivant ni les jetons ne se mettent à jour avant le rechargement. Récupérer reste ton affaire.',
            discord: 'Discord', tipDiscord: 'Le site dit que Discord paie pour deux choses — les sondages et les «Arena Adventures» — et n’annonce le montant d’aucune. Le 5 ici est ce qu’une journée a rapporté jusqu’ici ; si une journée rapporte plus, la ligne l’affiche. Il n’y a de compteur pour ça nulle part sur le site, donc c’est lu depuis ton propre journal d’ARP, filtré sur aujourd’hui. Ça ne paie que du LUNDI AU VENDREDI : le week-end, la ligne se tait au lieu de te demander l’impossible.',
            store: 'Boutique de combat', storePack: '{a} ARP pour {f}', storeShort: 'il manque {n} jetons', qPass: 'Pass de combat', passNone: 'pas démarré', passClosed: 'saison terminée', passClaim: '{n} à récupérer',
            tipPassStep: 'Palier {n} sur {t} : tu as {v} des {c} ARP qu’il demande.', tipPassLeft: 'Pour terminer tout le pass, il manque {f} ARP.', passEnds: 'Pass de combat : {v}', storeEnds: 'Boutique de combat : {v}', tipPassEnds: 'La fin du pass de combat. Jusque-là, l’ARP compte pour ses paliers. Tes jetons ne sont PAS effacés à ce moment : c’est là que la boutique de combat ouvre, pour quelques jours.', tipStoreEnds: 'La fermeture de la boutique de combat : les jetons non dépensés sont alors effacés.', tipStoreHave: 'Tu as {n} jetons.', avistore: 'La boutique de combat ferme et il te reste des jetons', storeAll: 'tous achetés', storeSpent: 'jetons dépensés', storeNone: 'aucun lot à ta portée', tipStoreNoMore: 'Le pass est terminé, on ne gagne donc plus de jetons : ceux que tu as sont les derniers.', tipRemindStore: 'Te prévient quand la boutique de combat ouvre, sur N’IMPORTE QUELLE page où le script tourne. C’est la même alerte que les autres : une boîte de dialogue à fermer, un 👽 sur l’onglet et un bandeau dans le panneau. C’est pour les jeux : lors de la Saison 0, ils sont tous partis en moins de seize minutes. Les lots d’ARP ne s’épuisent pas, et le panneau t’avertit déjà des jetons restants avant la fermeture. Il n’achète rien à ta place. Clique à nouveau pour annuler.', avistoreopen: 'La boutique de combat est ouverte',
            evento: "Événement communautaire", evJoin: "non rejoint", evOwn: "jeu manquant", evMin: "{v}/{c} min", evAll: "tous les paliers", evEnds: "Événement : {v}", evNamed: "Événement : {n}", goEvento: "Cliquez sur cette ligne pour aller à la page de l’événement.", tipEv: "Les événements communautaires Steam paient de l’ARP pour le temps de jeu, par paliers qui exigent DEUX choses à la fois : que toute la communauté atteigne un total d’heures et que vous atteigniez les vôtres. Votre progression est en MINUTES parce que le site arrondit aux heures : en dessous d’une heure il affiche 0, impossible à distinguer de rien du tout.", tipEvJoin: "L’événement est en cours et vous n’y êtes PAS. Rejoindre est un bouton sur la page de l’événement, et tant que vous ne l’avez pas pressé rien ne compte : le temps joué avant de rejoindre est perdu — c’est mesuré, pas supposé. Rejoindre est sans retour : il n’y a pas de bouton pour quitter.", tipEvOwn: "L’événement demande le jeu et le site ne pense pas que vous l’ayez. Si le jeu est Free to Play, c’est normal : Steam ne signale les jeux gratuits que si vous y avez vraiment JOUÉ. Ouvrez-le quelques minutes puis fermez-le. Le site met ensuite jusqu’à une heure à s’en apercevoir. Le bouton « synchroniser les jeux » est limité à une fois par heure et ne règle pas ça à lui seul.",
            evOn: "en cours",
            mEvento: "Les événements communautaires Steam paient le temps de jeu par paliers, et chacun exige que toute la communauté atteigne un total d’heures ET que vous atteigniez le vôtre. Rien ne compte tant que vous n’avez pas cliqué sur « rejoindre » sur la page de l’événement, et le temps joué avant est perdu — c’est pourquoi le panneau vous prévient quand un événement est en cours et que vous n’y êtes pas. S'il y en a plusieurs en cours, chacun a sa propre ligne, celui qui se termine le plus tôt en premier. Sur la page d’un événement que vous avez rejoint, le carrousel des paliers se place sur celui où vous en êtes —ou, si vous les avez tous, sur le premier qui manque encore à la communauté—, le met en évidence, et la page descend jusqu’à lui. Sur un événement que vous n’avez pas rejoint, il va au premier palier qui manque encore à la communauté, sans faire descendre la page loin du bouton pour rejoindre.",
            tipPass: 'Le pass avance avec l’ARP de n’importe quelle source, palier par palier, et il faut le DÉMARRER à la main quand une saison ouvre. Les paliers non récupérés sont remis à la fin, mais les jetons de combat sont effacés à la fermeture de la boutique de combat, quelques jours après le pass : ce sont eux qui pressent.',
            tipStore: 'La Boutique de combat vend contre des jetons des lots d’ARP à prix fixe, qui changent d’une saison à l’autre (les derniers lus : {p}), chacun une seule fois, et cette ligne montre le maximum d’ARP que tes jetons atteignent déjà en combinant ceux que tu n’as pas encore achetés. Elle vend aussi des jeux et des fragments, mais seul l’ARP a une valeur fixe et ne s’épuise pas : lors de la Saison 0, les cinq jeux étaient déjà épuisés seize minutes après l’ouverture. C’est important parce que la boutique n’ouvre qu’à la fin du pass, et pour quelques jours seulement —sept lors de la Saison 0— ; à sa fermeture, les jetons restants sont EFFACÉS : ce sont des ARP avec une date de péremption. Volontairement pas en jaune : ça n’alimente jamais l’alerte de fin de journée. La boutique a la sienne, six heures avant de fermer, s’il te reste des jetons.',
            fold: 'Replier le panneau', tipAcct: 'Ton solde, ton niveau et les deux compteurs de connexion. La série de 7 et le calendrier de 28 ne sont PAS le même nombre, et aucun des deux n’est le jour du mois : la série se casse si tu sautes un jour, tandis que le calendrier compte les jours où tu t’es connecté, quels qu’ils soient. Le site le dit lui-même : ses récompenses suivent le total de jours de connexion, pas la date. Tu peux donc être au jour 1 de série avec 8 jours connectés. Les deux n’existent que dans le Centre de contrôle ; ailleurs ils arrivent un instant plus tard.',
            tipAlert: 'Trois alertes : trente minutes avant la fin du jour s’il reste quelque chose du jour ; SIX heures avant la fin de la semaine Steam s’il en reste une —celles-là se font en jouant, pas en cliquant— ; et au début du nouveau jour, pour s’y mettre — celle-là te salue QUAND QUE TU ARRIVES, pas seulement à minuit, et ne se tait que la dernière demi-heure, où elle dirait le contraire de l’autre. Chacune marque l’onglet —un 👽 dans le titre et dans le favicon— et laisse un bandeau dans le panneau ; ceux-là restent jusqu’à ce que tu les marques comme vus. Il y a aussi une BOÎTE DE DIALOGUE à fermer, mais jamais dans un onglet en arrière-plan : celles-là, le navigateur les avale sans les montrer, donc elle attend ton retour. Il n’y a pas de son : le navigateur refuse d’en jouer sur ce site, voir les informations du script. Décocher puis recocher cette case OUBLIE tout ce qui est déjà marqué, donc les alertes reviennent. Et une de plus, seulement en fin de saison : six heures avant la fermeture de la boutique de combat, s’il te reste des jetons. Et deux qui apportent une bonne nouvelle, pour savoir quand tu peux t’arrêter : quand tu atteins le plafond du jour du temps sur le site, et celui de Twitch. C’est le plafond que tu as aujourd’hui, y compris quand un artefact le relève —pour Twitch, seulement quand le site le déclare complet, jamais à 15—, et seulement si le panneau l’a vu sous le plafond le jour même. Dans un onglet en arrière-plan, il ne relit que tant que l’un de ces compteurs monte, au moment où il devrait atteindre le plafond, et s’arrête dès qu’il ne bouge plus.',
            tipLang: 'Automatique suit la langue choisie sur Alienware Arena.',
            tipNoData: 'Les compteurs du jour vivent dans le Centre de contrôle. Si la requête échoue, le panneau le dit au lieu d’afficher des zéros qui se liraient «rien à faire».',
            tipTag: 'Coûte {p} ARP et tu en as {b}.',
            tipTagDisc: 'Avec la remise de ton artefact, ça coûte {p} ARP au lieu de {l}, et tu en as {b}.',
            infoTitle: 'Informations du script', infoName: 'Nom :', infoVersion: 'Version :',
            infoAuthor: 'Auteur :', infoGitHub: 'GitHub :', infoDescription: 'Description :',
            infoPrivacy: 'Confidentialité :', accept: 'Accepter', info: 'Informations',
            infoDescriptionText: 'Montre ce qui expire et quand : le temps sur le site et Twitch se réinitialisent à 00:00 UTC, les quêtes du jour sont à usage unique et ne reviennent pas, celles de Steam vont de lundi à lundi, et le calendrier de campagne peut avoir un jour en attente. Quand il y a deux quêtes Steam et que le jeu de la quête imposée figure dans le sélecteur de celle au choix, le choisir fait compter la même heure pour les deux. Et s’il s’agit d’un jeu gratuit que tu n’as pas, l’ajouter à ta bibliothèque Steam peut suffire à le faire apparaître dans ce sélecteur. Discord ne paie que du lundi au vendredi : le week-end, cette ligne se tait au lieu de réclamer, et un clic dessus ouvre le salon «Arena Connect», où l’on vote aux sondages. La ligne du Pass de combat dit où tu en es du palier en cours, et une horloge décompte la fin du pass ; ses jetons sont effacés à la fermeture de la boutique de combat, quelques jours plus tard, donc le panneau dit ce que les tiens valent en ARP et t’avertit six heures avant la fermeture s’il t’en reste. Les lots changent d’une saison à l’autre, donc il les lit dans la boutique elle-même à chaque passage ; et dès que le pass est terminé, il cesse de dire combien de jetons il te manque, puisqu’on n’en gagne plus. Sur la page de la boutique, tant qu’elle est fermée, une cloche comme celle du Vault peut t’avertir à l’ouverture : ses jeux partent en quelques minutes. Chaque ligne indique dans son infobulle l’horloge dont elle dépend, et deux comptes à rebours —le jour et la semaine Steam— se rafraîchissent seuls. Les lignes qui se font dans le Centre de contrôle t’amènent directement à leur section et la mettent en évidence, même si tu y es déjà. Sur la page d’un tirage, il lit le stock par pays et par niveau du tirage lui-même et dit s’il y a des clés pour toi avant de cliquer. Dans le Marketplace et le Vault, il marque chaque carte : à ta portée, niveau insuffisant ou épuisé. Si tu portes un artefact de remise sur le Marketplace, il compte le prix réduit, celui que tu paies vraiment. Il peut aussi t’avertir trois fois —avant la fin du jour, six heures avant la fin de la semaine Steam, et au début du nouveau jour— avec une boîte de dialogue à fermer. Et deux fois de plus avec une bonne nouvelle : quand tu atteins le plafond du jour du temps sur le site et celui de Twitch —celui que tu as aujourd’hui, y compris quand un artefact le relève—, pour que tu saches que tu peux t’arrêter. Il n’y a pas de son : trois approches ont été essayées sur ce site et le navigateur le bloque à chaque fois, alors que le même code fonctionne sur d’autres sites ; depuis la page, il n’y a plus rien à corriger. Une boîte de dialogue, la marque 👽 sur l’onglet et un bandeau dans le panneau, eux, te parviennent, et aucun ne dépend d’une permission que nous n’avons pas. Il se relit tout seul toutes les 15 minutes, et le bouton ⟳ relit tout immédiatement. Il ne fait que lire : il ne récupère rien, n’enchérit pas et ne participe à rien, car tout cela passe par un captcha.',
            infoPrivacyText: 'Tes réglages —langue, coin du panneau, l’alerte— restent uniquement dans ton navigateur. Le script lit la page où tu es et ne demande au site, avec ta session, que tes propres pages : le Centre de contrôle, ton journal d’ARP, le pass de combat et sa boutique, l’accueil et les événements Steam ; le simulateur du pass lit en plus les 28 derniers jours de ton journal, seulement quand tu l’ouvres, et n’en garde que le total de chaque source. Aucun tiers, et rien n’est envoyé à l’auteur du script.',
        },
        pt: {
            goCC: 'Prime esta linha para ires à sua secção do Centro de controlo.', goHere: 'Prime esta linha para desceres até à sua secção e a destacares.', goPass: 'Prime esta linha para ires ao passe de batalha.', goStore: 'Prime esta linha para ires à loja de batalha.', goVault: 'Prime esta linha para ires ao Cofre e licitar. Marca também o aviso como visto.',
            goDiscord: 'Prime esta linha para abrir o canal «Arena Connect» do Discord da Alienware num SEPARADOR NOVO — aquele onde se vota nos inquéritos que pagam este ARP. Vai direto, por isso já tens de ser membro do servidor.',
            aviMudo: 'Podes desativar estes avisos na caixa ao fundo do painel, ou marcar este como visto premindo a sua faixa aí mesmo.', aviday: 'O dia está a acabar', aviweek: 'A semana de Steam está a acabar', avidawn: 'Começou um dia novo', aviSeen: 'Marcar como visto',
            avitosfull: 'Tempo no site: já tens o limite de hoje', avitwitchfull: 'Twitch: já tens o limite de hoje, podes deixar de ver',
            title: 'ARP de hoje', balance: '{v} ARP', tier: 'Nível {n}', streak: 'Sequência dia {n}', streakOf: 'Sequência {v}/{c}', monthOf: 'Dias {v}/{c}',
            tos: 'Tempo no site', twitch: 'Twitch', qDaily: 'Missões diárias', qSteam: 'Missões de Steam',
            calendar: 'Calendário de campanha', done: 'feito',
            ofCap: '{v}/{c}', dailyReset: 'O dia reinicia em {v}', weekReset: 'Semana de Steam: {v}',
            noData: 'Não foi possível ler o Centro de controlo',
            langLabel: 'Idioma', auto: 'Automático (do site)', move: 'Mover o painel',
            refresh: 'Atualizar agora', tipRefresh: 'Volta a ler tudo, ignorando a cache. Sozinho só se atualiza a cada 15 minutos, apenas enquanto olhas para este separador, e uma vez para todo o navegador. Com os avisos ligados também volta a ler em segundo plano em dois casos: na última meia hora do dia, e enquanto o tempo no site ou o Twitch sobem até ao limite.',
            alertOn: 'Avisar-me antes do reinício', tipTos: 'Estar no site já dá ARP, até um limite diário. Reinicia às 00:00 UTC.',
            tipTwitch: 'O limite está na FAQ do próprio site: até 15 ARP por dia. São pagos 1 a 1: segundo o medido em setembro de 2026, um a cada 2,5 min nos canais Hive e Nexus e um a cada 5 min no resto da lista.',
            tipTwitchZero: 'Ver não basta: o widget da AWA tem de estar ativo num dos canais da lista do Centro de controlo, com a tua conta Twitch ligada.',
            tipTwitchBonus: 'Hoje o teu limite é {c}, não 15: um dos teus artefactos equipados aumenta-o. O extra ganha-se a ver, ao mesmo ritmo, quando já tens os 15.',
            tipTwitchPend: 'Já tens os 15, mas o site diz que ainda há ARP da Twitch por ganhar: um dos teus artefactos equipados sobe o limite, e o extra ganha-se a ver, ao mesmo ritmo, agora que já tens os 15. O Centro de controlo não diz quanto — o widget da Twitch diz —, daí o «+».',
            tipDaily: 'Uso único: uma missão diária não volta. Terminada a sua janela desaparece, feita ou não.',
            tipSteam: 'Estas vão de segunda a segunda, não por dias, e o site leva até uma hora a ver o que jogaste — e a ver um jogo que acabaste de adicionar. Se o jogo da missão fixa aparecer no seletor da que te deixa escolher, escolhe-o: a mesma hora conta para as duas. E se esse jogo for gratuito e não o tiveres, adiciona-o à tua biblioteca Steam e vê se aparece no seletor: se aparecer, uma hora conta para as duas.',
            tipCalendar: 'Este é o calendário de CAMPANHA, o que tem um botão «Obter artigo» por dia. Reclama-se no ÍCONE DA CAMPANHA LÁ EM CIMA NA BARRA, mesmo à esquerda da campainha de avisos —o seu desenho muda com cada campanha, por isso nem sempre é o mesmo logótipo— e premir esta linha abre-o. Não é o de entrar todos os dias: a sequência de 7 e o calendário de 28 pagam-se sozinhos ao entrares, e ambos aparecem ao lado do teu nível. Reclamar passa por um captcha, portanto o script nunca o faz por ti.',
            tipReset: 'A Alienware Arena começa o seu dia às 00:00 UTC. Tudo o que está acima perde-se nesse momento.',
            keysFor: '{n} chaves para o teu país no nível {t}', keysNone: 'Sem chaves para o teu país ({c})',
            keysTier: 'Chaves só a partir do nível {t} — tu és nível {u}',
            tipKeys: 'Lido do stock por país e por nível do próprio sorteio, antes de premir nada.',
            qtSeen: '⏱ A AWA vê {p} de {n} min · faltam {f}', qtZero: '⏱ A AWA ainda não vê tempo aqui · esta quest pede {n} min',
            qtFull: '⏱ A AWA vê {p} dos {n} min que pede · o tempo já está', qtPct: '⏱ A AWA vê {v} % desta quest',
            tipQuest: 'A página só publica a percentagem da barra —nem um número—; os minutos saem de multiplicá-la pelo tempo que a quest pede, que não está escrito em nenhum sítio além da sua descrição. E é o último que a AWA sabe, não o minuto atual: o progresso só conta quando fechas o jogo, e pode levar até uma hora a aparecer —medido aqui, não suposto—. Portanto, se acabaste de jogar, falta-te menos do que diz.',
            mQuestTime: 'Na página de uma quest de Steam a barra não traz um único número: só uma largura. O script converte-a em minutos —a percentagem pelo tempo que a quest pede— e diz quantos faltam. A percentagem conta ao minuto, por isso o valor é o minuto que a AWA tem apontado e não um arredondamento nosso; o que não é é o minuto atual, porque o site leva até uma hora a ver o que jogaste e só conta uma sessão que tenhas fechado.',
            afford: 'Dá-te para isto', short: 'faltam-te {v} ARP', tierShort: 'Pede nível {t}', soldOut: 'Esgotado', bidFrom: 'Licitação desde {v} ARP', bidOpen: 'Leilão aberto', bidOver: 'Leilão terminado', bidPending: 'Ainda não abriu', tipOpensAt: 'Abre a {d}, na tua hora local. ', vaultOpens: '🔓 Abre a {d}, na tua hora local', aviauction: 'O Cofre está aberto', bidRemind: '🔔 Avisa-me', bidUnremind: '🔕 Não avisar', tipRemind: 'Avisa-te quando o Cofre abrir, em QUALQUER página onde o script corra — não precisas de estar no Cofre. É o mesmo aviso que os outros: uma caixa de diálogo que tens de fechar, um 👽 no separador e uma faixa no painel. Não há som: o navegador recusa-se a tocá-lo neste site, di-lo a informação do script. Não licita por ti: licitar passa por um captcha. Salta AO ABRIR porque o que se esgota por ordem de chegada são as chaves dos cartões normais. Para os leilões não há pressa: o site dá 24 h para licitar, ganha a licitação mais alta e não a mais rápida, e bloqueia o teu ARP assim que licitas — por isso licitar cedo só te tira saldo para reclamar um jogo do Cofre. Prime outra vez para cancelar.', tipAuction: 'Um leilão às cegas não é uma compra: fazes UMA licitação e só as mais altas ganham, por isso o painel mostra a entrada e não o que vai acabar por custar. No de Dinoblade a entrada eram 100 ARP e as dez vencedoras foram de 7.000 a 8.500. O site marca estas cartas como esgotadas mesmo com o leilão aberto, e por isso são lidas à parte.',
            mIntro: 'Tudo aqui é lido da página. O script não reclama, não licita e não participa em nada: isso passa todo por um captcha, e fazê-lo por script é o que faz banir contas.',
            mDaily: 'Reiniciam às 00:00 UTC: o tempo no site, o Twitch, o dia do calendário e a sequência de login. Essa hora vem do código do próprio site, não de um palpite.',
            mQuests: 'As missões não reiniciam. Cada uma é de uso único com a sua janela: as diárias desaparecem no fim, e as de Steam vão de segunda a segunda.',
            mTwitch: 'O ARP do Twitch precisa do widget da AWA ativo num dos canais da lista do Centro de controlo. Segundo o medido em setembro de 2026, paga um ARP a cada 2,5 min em Hive e Nexus, que o site anuncia a velocidade dupla, e um a cada 5 min no resto; o site pode mudá-lo. Um zero aqui não prova que esteja desligado: também marca zero antes de veres algo. Alguns artefactos sobem o limite diário acima de 15: o extra ganha-se a ver, ao mesmo ritmo, quando já tens os 15, e a linha passa a contar sobre o novo limite.',
            mTopes: 'Com os avisos ligados, o painel diz-te quando chegas ao limite de hoje do tempo no site e do Twitch, para saberes que já podes parar. Conta o limite que tiveres hoje, também se um artefacto o subir: o do tempo no site, o próprio site já o manda subido, e o do Twitch só se sabe no fim, por isso esse aviso espera que o site dê o Twitch como completo —com o extra do artefacto já recebido— e nunca salta aos 15. Só avisa se viu o contador abaixo do limite nesse mesmo dia: se entrares com tudo feito, a linha já aparece a verde e não é preciso mais nada. Com o separador em segundo plano volta a ler o Centro de controlo enquanto um dos dois contadores sobe, calculando quando deveria chegar ao limite —entre cada 5 e cada 15 minutos—, e deixa de o fazer assim que passa meia hora sem se mexer.',
            mLate: 'O Steam é lento por desenho: o tempo jogado e a posse de um jogo levam até uma hora a registar, logo um estado vermelho pode ser só um dado velho.',
            simGo: 'Prime este relógio para simular se chegas ao fim do passe: marcas o que fazes todos os dias e ele diz-te onde acabas.',
            simTitle: 'Chegas ao fim do passe?', simLeftK: 'Falta-te:', simLeftV: '{f} ARP · vais no marco {n} de {t}', simBoostK: 'Dado pelo passe:', simBoostV: '+{v} ARP em aumentos', simBoostUnk: '{n} sem valor, não contam',
            simEndK: 'Fecha:', simEndV: '{d} · daqui a {v}', simNeedK: 'Precisas de:', simPerDay: '{v} ARP/dia', simSources: 'O que fazes todos os dias', simLoading: 'A ler o teu registo de ARP…',
            simNoLog: 'Não foi possível ler o teu registo de ARP: todos os valores são os habituais.',
            simNoSteps: 'Não foi possível ler o que falta a cada marco. Abre a página do passe e tenta outra vez.',
            simNotStarted: 'O teu passe está por começar: até premires «Iniciar» na página dele, nada do que ganhes conta.',
            simYes: '✅ Com o que está marcado, {v} ARP/dia: completas o passe por volta de {d}, {n} dias antes de fechar.',
            simNo: '❌ Com o que está marcado, {v} ARP/dia: ficas no marco {h}, com {p} de {c} ARP. Faltam-te {f} ARP/dia.',
            simDone: '✅ Já tens todos os marcos do passe.',
            simNote: 'Cada valor é a tua média diária dos últimos {d} dias, tirada do teu registo de ARP; o Twitch e o tempo no site contam o teu melhor dia por cada dia em que os fizeste. Os valores com ≈ não aparecem no teu registo: são o que costuma dar a quem o faz. É uma projeção: o ARP real sobe e desce de um dia para o outro.',
            simOwn: 'O teu registo: {s} ARP nos últimos {d} dias.',
            simOwnCap: 'Fizeste-o em {n} dos últimos {d} dias, e o teu melhor dia deu {c}: é isso que conta por cada dia em que o fizeste, porque é o que dá quando chega ao limite.',
            simTypical: 'Não aparece no teu registo dos últimos {d} dias. É o que dá a quem o faz, medido numa conta ativa em outubro e novembro de 2026.',
            simTypicalCap: 'Não aparece no teu registo dos últimos {d} dias. Conta o limite diário, {c}.',
            simStreak: 'Sequência de 7 dias', simMonth: 'Calendário de 28 dias', simPrize: 'Prémio do jogo', simEvents: 'Eventos da comunidade', simOther: 'Outros',
            tipSimPrize: 'O que o teu registo chama «Game Prize»: um prémio de valor variável que costuma cair no dia em que completas a missão diária. Não é fixo e nem sempre cai.',
            tipSimOther: 'O que o teu registo traz sem ser uma fonte diária: {n}. Fica por marcar porque raramente se repete.',
            mSim: 'O relógio do passe de batalha abre um simulador. Marcas o que fazes todos os dias e ele diz-te se completas o passe antes de fechar, ou em que marco ficas e quanto ARP por dia te falta. O que falta a cada marco e os aumentos de ARP que o próprio passe ainda dá saem da página dele; o teu ritmo, dos últimos 28 dias do teu registo de ARP, que só é pedido quando o abres, e uma vez por dia.',
            mPassPage: 'Na página do passe, o script leva a vista ao marco que interessa e destaca-o: o primeiro a reclamar, com a janela aberta para teres o botão à mão, ou, se não houver nenhum, o que está em curso. E quando reclamas um, recarrega a página: o site marca-o como reclamado sem recarregar, mas nem o marco seguinte nem as fichas se atualizam até a página voltar a carregar. Reclamar continua a ser contigo.',
            discord: 'Discord', tipDiscord: 'O site diz que o Discord paga por duas coisas —os inquéritos e as «Arena Adventures»— e não publica o valor de nenhuma. Os 5 daqui são o que se viu um dia pagar; se um dia pagar mais, a linha mostra-o. Não há contador para isto em lado nenhum do site, por isso lê-se do teu próprio registo de ARP, filtrado a hoje. Só paga de SEGUNDA A SEXTA: ao fim de semana a linha cala-se em vez de te pedir algo que não dá para fazer.',
            store: 'Loja de batalha', storePack: '{a} ARP por {f}', storeShort: 'faltam {n} fichas', qPass: 'Passe de batalha', passNone: 'por começar', passClosed: 'temporada fechada', passClaim: '{n} a reclamar',
            tipPassStep: 'Marco {n} de {t}: levas {v} dos {c} ARP que pede.', tipPassLeft: 'Para completar o passe inteiro faltam {f} ARP.', passEnds: 'Passe de batalha: {v}', storeEnds: 'Loja de batalha: {v}', tipPassEnds: 'Quando acaba o passe de batalha. Até lá o ARP conta para os seus marcos. As fichas NÃO são apagadas nesse momento: é quando abre a loja de batalha, por alguns dias.', tipStoreEnds: 'Quando fecha a loja de batalha: as fichas que não gastaste são apagadas nessa altura.', tipStoreHave: 'Tens {n} fichas.', avistore: 'A loja de batalha vai fechar e ainda tens fichas', storeAll: 'todos comprados', storeSpent: 'fichas gastas', storeNone: 'não chega para nenhum pacote', tipStoreNoMore: 'O passe já acabou, por isso já não se ganham mais fichas: as que tens são as que há.', tipRemindStore: 'Avisa-te quando a loja de batalha abrir, em QUALQUER página onde o script corra. É o mesmo aviso que os outros: uma caixa de diálogo que tens de fechar, um 👽 no separador e uma faixa no painel. Importa pelos jogos: na Temporada 0 esgotaram todos em menos de dezasseis minutos. Os pacotes de ARP não esgotam, e das fichas que sobrarem o painel já avisa antes de a loja fechar. Não compra nada por ti. Prime outra vez para cancelar.', avistoreopen: 'A loja de batalha está aberta',
            evento: "Evento da comunidade", evJoin: "sem participar", evOwn: "falta o jogo", evMin: "{v}/{c} min", evAll: "todos os marcos", evEnds: "Evento: {v}", evNamed: "Evento: {n}", goEvento: "Clica nesta linha para ir à página do evento.", tipEv: "Os eventos da comunidade de Steam pagam ARP por tempo de jogo, em marcos que exigem DUAS coisas ao mesmo tempo: que toda a comunidade chegue a um total de horas e que chegues tu às tuas. O teu progresso vai em MINUTOS porque o site arredonda para horas, por isso abaixo de uma hora mostra 0 e não se distingue de não teres jogado nada.", tipEvJoin: "O evento está a decorrer e NÃO estás dentro. Participar é um botão na página do evento, e até o carregares nada conta: o tempo jogado antes de participares é deitado fora — está medido, não suposto. Participar é só de ida: não há botão para sair.", tipEvOwn: "O evento pede o jogo e o site não acha que o tenhas. Se o jogo for Free to Play é o esperado: a Steam só reporta jogos gratuitos que tenhas mesmo JOGADO, por isso abre-o uns minutos e fecha-o. O site demora depois até uma hora a dar por isso. O botão de «sincronizar jogos» está limitado a uma vez por hora e por si só não resolve isto.",
            evOn: "a decorrer",
            mEvento: "Os eventos da comunidade de Steam pagam por tempo de jogo em marcos, e cada um exige que toda a comunidade chegue a um total de horas E que chegues tu aos teus. Nada conta até carregares em «participar» na página do evento, e o tempo jogado antes é deitado fora — por isso o painel avisa quando há um evento a decorrer e não estás dentro. Se houver mais do que um a decorrer, cada um tem a sua linha, primeiro o que acaba mais cedo. Na página de um evento em que participas, o carrossel de marcos vai para aquele em que estás —ou, se já os tens todos, para o primeiro que ainda falta à comunidade—, destaca-o e a página desce até ele. Num evento em que não participas, vai para o primeiro marco que ainda falta à comunidade, sem descer a página para não te tirar da frente o botão de participar.",
            tipPass: 'O passe avança com ARP de qualquer fonte, marco a marco, e tem de ser INICIADO à mão quando abre uma temporada. Os marcos por reclamar são entregues no fim, mas as fichas de batalha são apagadas quando fecha a loja de batalha, alguns dias depois do passe: essas é que têm pressa.',
            tipStore: 'A Loja de Batalha vende por fichas pacotes de ARP a preço fixo, que mudam de uma temporada para outra (os últimos lidos: {p}), cada um só uma vez, e esta linha mostra o máximo de ARP que as tuas fichas já alcançam juntando os que ainda não compraste. Também vende jogos e fragmentos, mas só o ARP tem valor fixo e não esgota: na Temporada 0 os cinco jogos já estavam esgotados dezasseis minutos depois de a loja abrir. Importa porque a loja só abre quando acaba o passe, e por poucos dias —sete na Temporada 0—; ao fechar, as fichas que sobrarem SÃO APAGADAS, por isso são ARP com prazo. De propósito não fica amarela: nunca alimenta o aviso de fim de dia. A loja tem o seu, seis horas antes de fechar, se ainda tiveres fichas.',
            fold: 'Recolher o painel', tipAcct: 'O teu saldo, o teu nível e as duas contagens de login. A sequência de 7 e o calendário de 28 NÃO são o mesmo número, e nenhum deles é o dia do mês: a sequência quebra se falhares um dia, enquanto o calendário conta os dias em que entraste, caiam quando caírem. O próprio site o diz: as suas recompensas seguem o total de dias de ligação, não a data. Por isso podes ir no dia 1 de sequência com 8 dias entrados. Ambos só existem no Centro de controlo; noutras páginas chegam um momento depois.',
            tipAlert: 'Três avisos: meia hora antes de acabar o dia se ficar algo do dia por fazer; SEIS horas antes de acabar a semana de Steam se ficar alguma —essas cumprem-se a jogar, não a premir—; e ao começar o dia novo, para arrancar —esse cumprimenta-te ENTRES QUANDO ENTRARES, não só à meia-noite, e só se cala na última meia hora, quando diria o contrário do outro—. Cada um marca o separador —um 👽 no título e no favicon— e deixa uma faixa no painel; essas ficam até as marcares como vistas. Há ainda uma CAIXA DE DIÁLOGO que tens de fechar, mas nunca num separador em segundo plano: essas o navegador engole-as sem as mostrar, por isso espera que voltes. Não há som: o navegador recusa-se a tocá-lo neste site, di-lo a informação do script. Desligar e voltar a ligar esta caixa ESQUECE tudo o que já marcaste, portanto os avisos voltam. E mais um, só no fim de uma temporada: seis horas antes de fechar a loja de batalha, se ainda tiveres fichas. E dois de boas notícias, para saberes quando podes parar: ao chegares ao limite de hoje do tempo no site, e ao do Twitch. É o limite que tiveres hoje, também se um artefacto o subir —o do Twitch, só quando o site o dá como completo, nunca aos 15—, e só se o painel o viu abaixo do limite nesse mesmo dia. Com o separador em segundo plano só volta a ler enquanto um desses contadores sobe, à hora em que deveria chegar ao limite, e deixa de o fazer assim que para.',
            tipLang: 'O automático segue o idioma que escolheste na Alienware Arena.',
            tipNoData: 'Os contadores do dia vivem no Centro de controlo. Se o pedido falhar, o painel di-lo em vez de mostrar zeros, que se leriam como «não falta nada».',
            tipTag: 'Custa {p} ARP e tens {b}.',
            tipTagDisc: 'Com o desconto do teu artefacto custa {p} ARP em vez de {l}, e tens {b}.',
            infoTitle: 'Informação do script', infoName: 'Nome:', infoVersion: 'Versão:',
            infoAuthor: 'Autor:', infoGitHub: 'GitHub:', infoDescription: 'Descrição:',
            infoPrivacy: 'Privacidade:', accept: 'Aceitar', info: 'Informação',
            infoDescriptionText: 'Mostra o que caduca e quando: o tempo no site e o Twitch reiniciam às 00:00 UTC, as missões diárias são de uso único e não voltam, as de Steam vão de segunda a segunda, e o calendário de campanha pode ter um dia à espera. Quando há duas missões de Steam e o jogo da fixa aparece no seletor da que te deixa escolher, escolhê-lo faz a mesma hora contar para as duas. E se for um jogo gratuito que não tens, adicioná-lo à tua biblioteca Steam pode bastar para que apareça nesse seletor. O Discord só paga de segunda a sexta, por isso ao fim de semana essa linha cala-se em vez de pedir, e ao premi-la abre o canal «Arena Connect», onde se vota nos inquéritos. A linha do passe de batalha diz quanto levas do marco em que vais, e um relógio conta o que falta para o passe acabar; as suas fichas são apagadas quando fecha a loja de batalha, alguns dias depois, por isso o painel diz quanto ARP valem as tuas e avisa-te seis horas antes de fechar se ainda tiveres. Os pacotes mudam de uma temporada para outra, por isso lê-os da própria loja sempre que lá passas; e assim que o passe acaba deixa de dizer quantas fichas te faltam, porque já não se ganha nenhuma. Na página da loja, enquanto não abre, uma campainha como a do Cofre pode avisar-te quando abrir: os jogos de lá esgotam em minutos. Cada linha diz na sua dica a que relógio responde, e duas contagens decrescentes —o dia e a semana de Steam— atualizam-se sozinhas. As linhas que se cumprem no Centro de controlo levam-te diretamente à sua secção e destacam-na, mesmo que já lá estejas. Na página de um sorteio lê o stock por país e por nível do próprio sorteio e diz se há chaves para ti antes de premires nada. No Marketplace e no Cofre marca cada cartão: dá para ti, pede nível superior ou está esgotado. Se tiveres equipado um artefacto de desconto do Marketplace, conta com o preço reduzido, que é o que se paga. Também te pode avisar três vezes —antes de acabar o dia, seis horas antes de acabar a semana de Steam, e ao começar o dia novo— com uma caixa de diálogo que tens de fechar. E mais duas com boas notícias: ao chegares ao limite de hoje do tempo no site e ao do Twitch —o que tiveres hoje, também se um artefacto o subir—, para saberes que já podes parar. Não há som: tentou-se de três maneiras neste site e o navegador bloqueia-o sempre, enquanto o mesmo código toca noutros sites; de dentro da página não resta nada por arranjar. Uma caixa de diálogo, a marca 👽 no separador e uma faixa no painel chegam até ti, e nenhuma depende de uma permissão que não temos. Relê-se sozinho a cada 15 minutos, e o botão ⟳ volta a ler tudo na hora. Só lê: não reclama, não licita e não participa em nada, porque isso passa todo por um captcha.',
            infoPrivacyText: 'As tuas preferências —idioma, canto do painel, o aviso— ficam só no teu navegador. O script lê a página onde estás e pede ao site, com a tua sessão, apenas páginas tuas: o Centro de controlo, o teu registo de ARP, o passe de batalha e a sua loja, a página inicial e os eventos da Steam; o simulador do passe lê ainda os últimos 28 dias do teu registo, só quando o abres, e não guarda mais do que o total de cada fonte. Sem terceiros, e nada é enviado ao autor do script.',
        },
        br: {
            goCC: 'Clique nesta linha para ir à seção dela no Centro de controle.', goHere: 'Clique nesta linha para descer até a seção dela e destacá-la.', goPass: 'Clique nesta linha para ir ao passe de batalha.', goStore: 'Clique nesta linha para ir à loja de batalha.', goVault: 'Clique nesta linha para ir ao Cofre e dar lance. Também marca o aviso como visto.',
            goDiscord: 'Clique nesta linha para abrir o canal «Arena Connect» do Discord da Alienware em uma ABA NOVA — aquele onde se vota nas enquetes que pagam esse ARP. Vai direto, então você já precisa ser membro do servidor.',
            aviMudo: 'Você pode desativar estes avisos na caixa no rodapé do painel, ou marcar este como visto clicando na faixa dele ali mesmo.', aviday: 'O dia está acabando', aviweek: 'A semana da Steam está acabando', avidawn: 'Começou um dia novo', aviSeen: 'Marcar como visto',
            avitosfull: 'Tempo no site: você já tem o limite de hoje', avitwitchfull: 'Twitch: você já tem o limite de hoje, pode parar de assistir',
            title: 'ARP de hoje', balance: '{v} ARP', tier: 'Nível {n}', streak: 'Sequência dia {n}', streakOf: 'Sequência {v}/{c}', monthOf: 'Dias {v}/{c}',
            tos: 'Tempo no site', twitch: 'Twitch', qDaily: 'Missões diárias', qSteam: 'Missões da Steam',
            calendar: 'Calendário de campanha', done: 'feito',
            ofCap: '{v}/{c}', dailyReset: 'O dia reinicia em {v}', weekReset: 'Semana da Steam: {v}',
            noData: 'Não foi possível ler o Centro de controle',
            langLabel: 'Idioma', auto: 'Automático (do site)', move: 'Mover o painel',
            refresh: 'Atualizar agora', tipRefresh: 'Lê tudo de novo, ignorando o cache. Sozinho só se atualiza a cada 15 minutos, apenas enquanto você olha para esta aba, e uma vez para o navegador inteiro. Com os avisos ligados, ele também lê de novo em segundo plano em dois casos: na última meia hora do dia, e enquanto o tempo no site ou a Twitch sobem até o limite.',
            alertOn: 'Me avisar antes do reset', tipTos: 'Só ficar no site já rende ARP, até um limite diário. Reseta às 00:00 UTC.',
            tipTwitch: 'O limite está no FAQ do próprio site: até 15 ARP por dia. São pagos de 1 em 1: segundo o medido em setembro de 2026, um a cada 2,5 min nos canais Hive e Nexus e um a cada 5 min no resto da lista.',
            tipTwitchZero: 'Assistir não basta: o widget da AWA precisa estar ativo num dos canais da lista do Centro de controle, com sua conta da Twitch vinculada.',
            tipTwitchBonus: 'Hoje seu limite é {c}, não 15: um dos seus artefatos equipados aumenta ele. O extra se ganha assistindo, no mesmo ritmo, quando você já tem os 15.',
            tipTwitchPend: 'Você já tem os 15, mas o site diz que ainda há ARP da Twitch para ganhar: um dos seus artefatos equipados aumenta o limite, e o extra se ganha assistindo, no mesmo ritmo, agora que você já tem os 15. O Centro de controle não diz quanto — o widget da Twitch diz —, por isso o «+».',
            tipDaily: 'Uso único: uma missão diária não volta. Quando a janela dela acaba, ela desaparece, feita ou não.',
            tipSteam: 'Estas vão de segunda a segunda, não por dia, e o site leva até uma hora para ver o que você jogou — e para ver um jogo que você acabou de adicionar. Se o jogo da missão fixa aparecer no seletor da que deixa você escolher, escolha ele: a mesma hora conta para as duas. E se esse jogo for gratuito e você não tiver, adicione ele à sua biblioteca da Steam e veja se aparece no seletor: se aparecer, uma hora cobre as duas.',
            tipCalendar: 'Este é o calendário de CAMPANHA, o que tem um botão «Obter item» por dia. Ele é resgatado no ÍCONE DA CAMPANHA LÁ EM CIMA NA BARRA, logo à esquerda do sininho de avisos —o desenho dele muda a cada campanha, então nem sempre é a mesma logo— e clicar nesta linha abre ele. Não é o de entrar todo dia: a sequência de 7 e o calendário de 28 se pagam sozinhos quando você entra, e os dois aparecem ao lado do seu nível. O resgate passa por um captcha, então o script nunca faz isso por você.',
            tipReset: 'A Alienware Arena começa o dia às 00:00 UTC. Tudo o que está acima é perdido nesse momento.',
            keysFor: '{n} chaves para o seu país no nível {t}', keysNone: 'Sem chaves para o seu país ({c})',
            keysTier: 'Chaves só a partir do nível {t} — você é nível {u}',
            tipKeys: 'Lido do estoque por país e por nível do próprio sorteio, antes de clicar em nada.',
            qtSeen: '⏱ A AWA vê {p} de {n} min · faltam {f}', qtZero: '⏱ A AWA ainda não vê tempo aqui · esta quest pede {n} min',
            qtFull: '⏱ A AWA vê {p} dos {n} min que pede · o tempo já está', qtPct: '⏱ A AWA vê {v} % desta quest',
            tipQuest: 'A página só publica a porcentagem da barra —nem um número—; os minutos saem de multiplicá-la pelo tempo que a quest pede, que não está escrito em nenhum lugar além da descrição dela. E é o último que a AWA sabe, não o minuto atual: o progresso só conta quando você fecha o jogo, e pode levar até uma hora para aparecer —medido aqui, não suposto—. Então, se você acabou de jogar, falta menos do que diz aqui.',
            mQuestTime: 'Na página de uma quest da Steam a barra não traz um único número: só uma largura. O script converte isso em minutos —a porcentagem pelo tempo que a quest pede— e diz quantos faltam. A porcentagem conta por minuto, então o valor é o minuto que a AWA tem anotado e não um arredondamento nosso; o que ele não é é o minuto atual, porque o site leva até uma hora para ver o que você jogou e só conta uma sessão que você fechou.',
            afford: 'Dá para você', short: 'faltam {v} ARP', tierShort: 'Exige nível {t}', soldOut: 'Esgotado', bidFrom: 'Lance a partir de {v} ARP', bidOpen: 'Leilão aberto', bidOver: 'Leilão encerrado', bidPending: 'Ainda não abriu', tipOpensAt: 'Abre em {d}, no seu horário local. ', vaultOpens: '🔓 Abre em {d}, no seu horário local', aviauction: 'O Cofre está aberto', bidRemind: '🔔 Me avise', bidUnremind: '🔕 Não avisar', tipRemind: 'Te avisa quando o Cofre abrir, em QUALQUER página onde o script rodar — você não precisa estar no Cofre. É o mesmo aviso dos outros: uma caixa de diálogo que você precisa fechar, um 👽 na aba e uma faixa no painel. Não tem som: o navegador se recusa a tocar um neste site, as informações do script explicam. Ele não dá lance por você: dar lance passa por captcha. Dispara AO ABRIR porque o que acaba por ordem de chegada são as chaves dos cards normais. Para os leilões não tem pressa: o site dá 24 h para dar lance, ganha o lance mais alto e não o mais rápido, e bloqueia seu ARP assim que você dá o lance — então dar lance cedo só tira saldo que você usaria para resgatar um jogo do Cofre. Clique de novo para cancelar.', tipAuction: 'Um leilão às cegas não é uma compra: você dá UM lance e só os mais altos ganham, então o painel mostra o lance de entrada e não o que vai custar no fim. No do Dinoblade a entrada era 100 ARP e os dez lances vencedores ficaram entre 7.000 e 8.500. O site marca esses cards como esgotados mesmo com o leilão aberto, e é por isso que eles são lidos separados dos outros.',
            mIntro: 'Tudo aqui é lido da página. O script não resgata, não dá lances e não participa de nada: isso tudo passa por captcha, e fazer por script é o que faz banir contas.',
            mDaily: 'Resetam às 00:00 UTC: tempo no site, Twitch, o dia do calendário e a sequência de login. Esse horário vem do código do próprio site, não de um chute.',
            mQuests: 'As missões não resetam. Cada uma é de uso único com a sua janela: as diárias desaparecem no fim, e as da Steam vão de segunda a segunda.',
            mTwitch: 'O ARP da Twitch precisa do widget da AWA ativo num dos canais da lista do Centro de controle. Segundo o medido em setembro de 2026, paga um ARP a cada 2,5 min em Hive e Nexus, que o site anuncia com velocidade dobrada, e um a cada 5 min no resto; o site pode mudar isso. Um zero aqui não prova que ele está desligado: também marca zero antes de você assistir nada. Alguns artefatos aumentam o limite diário acima de 15: o extra se ganha assistindo, no mesmo ritmo, quando você já tem os 15, e a linha passa a contar sobre o novo limite.',
            mTopes: 'Com os avisos ligados, o painel diz quando você chega ao limite de hoje do tempo no site e da Twitch, para você saber que já pode parar. Conta o limite que você tiver hoje, também se um artefato aumentar: o do tempo no site o próprio site já manda aumentado, e o da Twitch só se sabe no fim, então esse aviso espera o site dar a Twitch como completa —com o extra do artefato já recebido— e nunca dispara aos 15. Só avisa se viu o contador abaixo do limite no mesmo dia: se você entrar com tudo feito, a linha já aparece em verde e não precisa de mais nada. Com a aba em segundo plano, ele lê de novo o Centro de controle enquanto um dos dois contadores sobe, calculando quando deveria chegar ao limite —entre a cada 5 e a cada 15 minutos—, e para assim que passa meia hora sem se mexer.',
            mLate: 'A Steam é lenta de propósito: tempo jogado e posse de um jogo levam até uma hora para registrar, então um estado vermelho pode ser só um dado velho.',
            simGo: 'Clique neste relógio para simular se você chega ao fim do passe: você marca o que faz todo dia e ele diz onde você termina.',
            simTitle: 'Você chega ao fim do passe?', simLeftK: 'Falta:', simLeftV: '{f} ARP · você está no marco {n} de {t}', simBoostK: 'Dado pelo passe:', simBoostV: '+{v} ARP em aumentos', simBoostUnk: '{n} sem valor, não contam',
            simEndK: 'Fecha:', simEndV: '{d} · em {v}', simNeedK: 'Você precisa de:', simPerDay: '{v} ARP/dia', simSources: 'O que você faz todo dia', simLoading: 'Lendo seu registro de ARP…',
            simNoLog: 'Não deu para ler seu registro de ARP: todos os valores são os típicos.',
            simNoSteps: 'Não deu para ler o que falta em cada marco. Abra a página do passe e tente de novo.',
            simNotStarted: 'Seu passe não foi iniciado: até você clicar em «Iniciar» na página dele, nada do que você ganhar conta.',
            simYes: '✅ Com o que está marcado, {v} ARP/dia: você completa o passe por volta de {d}, {n} dias antes de fechar.',
            simNo: '❌ Com o que está marcado, {v} ARP/dia: você para no marco {h}, com {p} de {c} ARP. Faltam {f} ARP/dia.',
            simDone: '✅ Você já tem todos os marcos do passe.',
            simNote: 'Cada valor é a sua média diária dos últimos {d} dias, tirada do seu registro de ARP; Twitch e tempo no site contam o seu melhor dia para cada dia em que você os fez. Os valores com ≈ não aparecem no seu registro: são o que costuma render para quem faz. É uma projeção: o ARP de verdade sobe e desce de um dia para o outro.',
            simOwn: 'Seu registro: {s} ARP nos últimos {d} dias.',
            simOwnCap: 'Você fez isso em {n} dos últimos {d} dias, e seu melhor dia rendeu {c}: é isso que conta para cada dia em que você fez, porque é o que rende quando chega ao limite.',
            simTypical: 'Não aparece no seu registro dos últimos {d} dias. É o que rende para quem faz, medido numa conta ativa em outubro e novembro de 2026.',
            simTypicalCap: 'Não aparece no seu registro dos últimos {d} dias. Conta o limite diário, {c}.',
            simStreak: 'Sequência de 7 dias', simMonth: 'Calendário de 28 dias', simPrize: 'Prêmio do jogo', simEvents: 'Eventos da comunidade', simOther: 'Outros',
            tipSimPrize: 'O que seu registro chama de «Game Prize»: um prêmio de valor variável que costuma cair no dia em que você completa a missão diária. Não é fixo e nem sempre cai.',
            tipSimOther: 'O que seu registro traz sem ser uma fonte diária: {n}. Fica desmarcado porque raramente se repete.',
            mSim: 'O relógio do passe de batalha abre um simulador. Você marca o que faz todo dia e ele diz se você completa o passe antes de fechar, ou em que marco você para e quanto ARP por dia falta. O que falta em cada marco e os aumentos de ARP que o próprio passe ainda dá saem da página dele; o seu ritmo, dos últimos 28 dias do seu registro de ARP, que só é pedido quando você o abre, e uma vez por dia.',
            mPassPage: 'Na página do passe, o script leva a tela até o marco que importa e o destaca: o primeiro para resgatar, com a janela aberta para você ter o botão à mão, ou, se não houver nenhum, o que está em andamento. E quando você resgata um, ele recarrega a página: o site o marca como resgatado sem recarregar, mas nem o marco seguinte nem as fichas se atualizam até a página carregar de novo. Resgatar continua sendo com você.',
            discord: 'Discord', tipDiscord: 'O site diz que o Discord paga por duas coisas —as enquetes e as «Arena Adventures»— e não informa o valor de nenhuma. Os 5 daqui são o que já se viu um dia pagar; se um dia pagar mais, a linha mostra. Não existe contador para isso em lugar nenhum do site, então é lido do seu próprio registro de ARP, filtrado para hoje. Só paga de SEGUNDA A SEXTA: no fim de semana a linha se cala em vez de pedir algo que não dá para fazer.',
            store: 'Loja de batalha', storePack: '{a} ARP por {f}', storeShort: 'faltam {n} fichas', qPass: 'Passe de batalha', passNone: 'não iniciado', passClosed: 'temporada encerrada', passClaim: '{n} para resgatar',
            tipPassStep: 'Marco {n} de {t}: você tem {v} dos {c} ARP que ele pede.', tipPassLeft: 'Para completar o passe inteiro faltam {f} ARP.', passEnds: 'Passe de batalha: {v}', storeEnds: 'Loja de batalha: {v}', tipPassEnds: 'Quando o passe de batalha acaba. Até lá o ARP conta para os marcos dele. As fichas NÃO são apagadas nesse momento: é quando a loja de batalha abre, por alguns dias.', tipStoreEnds: 'Quando a loja de batalha fecha: as fichas que você não gastou são apagadas nessa hora.', tipStoreHave: 'Você tem {n} fichas.', avistore: 'A loja de batalha vai fechar e você ainda tem fichas', storeAll: 'todos comprados', storeSpent: 'fichas gastas', storeNone: 'não dá para nenhum pacote', tipStoreNoMore: 'O passe já acabou, então não dá mais para ganhar fichas: as que você tem são as últimas.', tipRemindStore: 'Te avisa quando a loja de batalha abrir, em QUALQUER página onde o script rodar. É o mesmo aviso dos outros: uma caixa de diálogo que você precisa fechar, um 👽 na aba e uma faixa no painel. Importa por causa dos jogos: na Temporada 0 esgotaram todos em menos de dezesseis minutos. Os pacotes de ARP não esgotam, e das fichas que sobrarem o painel já avisa antes de a loja fechar. Ele não compra nada por você. Clique de novo para cancelar.', avistoreopen: 'A loja de batalha está aberta',
            evento: "Evento da comunidade", evJoin: "sem entrar", evOwn: "falta o jogo", evMin: "{v}/{c} min", evAll: "todos os marcos", evEnds: "Evento: {v}", evNamed: "Evento: {n}", goEvento: "Clique nesta linha para ir à página do evento.", tipEv: "Os eventos da comunidade da Steam pagam ARP por tempo de jogo, em marcos que exigem DUAS coisas ao mesmo tempo: a comunidade inteira chegar a um total de horas e você chegar às suas. Seu progresso aparece em MINUTOS porque o site arredonda para horas, então abaixo de uma hora ele mostra 0 e não dá para diferenciar de não ter jogado nada.", tipEvJoin: "O evento está no ar e você NÃO está dentro. Entrar é um botão na página do evento, e até você clicar nada conta: o tempo jogado antes de entrar é descartado — isso está medido, não suposto. Entrar é só de ida: não existe botão para sair.", tipEvOwn: "O evento pede o jogo e o site não acha que você tem. Se o jogo for Free to Play, isso é o esperado: a Steam só informa jogos gratuitos que você realmente JOGOU, então abra por alguns minutos e feche. Depois disso o site leva até uma hora para perceber. O botão «sincronizar jogos» é limitado a uma vez por hora e sozinho não resolve.",
            evOn: "em andamento",
            mEvento: "Os eventos da comunidade da Steam pagam por tempo de jogo em marcos, e cada um exige que a comunidade inteira chegue a um total de horas E que você chegue aos seus. Nada conta até você clicar em «entrar» na página do evento, e o tempo jogado antes é descartado — por isso o painel avisa quando há um evento no ar e você não está dentro. Se houver mais de um no ar, cada um ganha sua própria linha, primeiro o que acaba antes. Na página de um evento em que você entrou, o carrossel de marcos vai para aquele em que você está —ou, se você já tem todos, para o primeiro que ainda falta para a comunidade—, destaca ele e a página desce até lá. Em um evento em que você não entrou, ele vai para o primeiro marco que ainda falta para a comunidade, sem descer a página para não tirar da frente o botão de entrar.",
            tipPass: 'O passe avança com ARP de qualquer fonte, marco a marco, e precisa ser INICIADO na mão quando abre uma temporada. Os marcos não resgatados são entregues no fim, mas as fichas de batalha são apagadas quando a loja de batalha fecha, alguns dias depois do passe: essas é que têm prazo.',
            tipStore: 'A Loja de Batalha vende por fichas pacotes de ARP a preço fixo, que mudam de uma temporada para a outra (os últimos lidos: {p}), cada um só uma vez, e esta linha mostra o máximo de ARP que suas fichas já alcançam juntando os que você ainda não comprou. Também vende jogos e fragmentos, mas só o ARP tem valor fixo e não esgota: na Temporada 0 os cinco jogos já estavam esgotados dezesseis minutos depois de a loja abrir. Importa porque a loja só abre quando o passe acaba, e por poucos dias —sete na Temporada 0—; quando ela fecha, as fichas que sobrarem SÃO APAGADAS, então são ARP com prazo de validade. De propósito ela não fica amarela: nunca alimenta o aviso de fim de dia. A loja tem o dela, seis horas antes de fechar, se você ainda tiver fichas.',
            fold: 'Recolher o painel', tipAcct: 'Seu saldo, seu nível e as duas contagens de login. A sequência de 7 e o calendário de 28 NÃO são o mesmo número, e nenhum dos dois é o dia do mês: a sequência quebra se você falhar um dia, enquanto o calendário conta os dias em que você entrou, caiam quando caírem. O próprio site diz isso: as recompensas dele seguem o total de dias de login, não a data. Então você pode estar no dia 1 de sequência com 8 dias entrados. Os dois só existem no Centro de controle; em outras páginas chegam um instante depois.',
            tipAlert: 'Três avisos: meia hora antes de acabar o dia se ainda faltar algo do dia; SEIS horas antes de acabar a semana da Steam se faltar alguma —essas se cumprem jogando, não clicando—; e quando o dia novo começa, para você emendar —esse te cumprimenta SEMPRE QUE VOCÊ ENTRAR, não só à meia-noite, e só fica quieto na última meia hora, quando diria o contrário do outro—. Cada um marca a aba —um 👽 no título e no favicon— e deixa uma faixa no painel; essas ficam até você marcar como visto. Tem ainda uma CAIXA DE DIÁLOGO que você precisa fechar, mas nunca numa aba em segundo plano: essas o navegador engole sem mostrar, então ela espera você voltar. Não tem som: o navegador se recusa a tocar um neste site, as informações do script explicam. Desligar e ligar de novo esta caixa ESQUECE tudo o que já foi marcado, então os avisos voltam. E mais um, só no fim de uma temporada: seis horas antes de a loja de batalha fechar, se você ainda tiver fichas. E dois de boas notícias, para você saber quando pode parar: quando chegar ao limite de hoje do tempo no site, e ao da Twitch. É o limite que você tiver hoje, também se um artefato aumentar —o da Twitch, só quando o site o dá como completo, nunca aos 15—, e só se o painel o viu abaixo do limite no mesmo dia. Com a aba em segundo plano, ele só lê de novo enquanto um desses contadores sobe, na hora em que deveria chegar ao limite, e para assim que o contador para.',
            tipLang: 'O automático segue o idioma que você escolheu na Alienware Arena.',
            tipNoData: 'Os contadores do dia ficam no Centro de controle. Se a requisição falhar, o painel avisa em vez de mostrar zeros, que pareceriam «não falta nada».',
            tipTag: 'Custa {p} ARP e você tem {b}.',
            tipTagDisc: 'Com o desconto do seu artefato custa {p} ARP em vez de {l}, e você tem {b}.',
            infoTitle: 'Informações do script', infoName: 'Nome:', infoVersion: 'Versão:',
            infoAuthor: 'Autor:', infoGitHub: 'GitHub:', infoDescription: 'Descrição:',
            infoPrivacy: 'Privacidade:', accept: 'Aceitar', info: 'Informações',
            infoDescriptionText: 'Mostra o que expira e quando: o tempo no site e a Twitch resetam às 00:00 UTC, as missões diárias são de uso único e não voltam, as da Steam vão de segunda a segunda, e o calendário de campanha pode ter um dia esperando. Quando há duas missões da Steam e o jogo da fixa aparece no seletor da que deixa você escolher, escolher ele faz a mesma hora contar para as duas. E se for um jogo gratuito que você não tem, adicionar ele à sua biblioteca da Steam pode bastar para que apareça nesse seletor. O Discord só paga de segunda a sexta, então no fim de semana essa linha se cala em vez de pedir, e ao clicar nela abre o canal «Arena Connect», onde se vota nas enquetes. A linha do passe de batalha diz quanto você já tem do marco atual, e um relógio conta quanto falta para o passe acabar; as fichas dele são apagadas quando a loja de batalha fecha, alguns dias depois, então o painel diz quanto ARP as suas valem e avisa seis horas antes de fechar se ainda sobrarem. Os pacotes mudam de uma temporada para a outra, então ele lê da própria loja toda vez que você passa por lá; e assim que o passe acaba ele para de dizer quantas fichas faltam, porque não dá mais para ganhar nenhuma. Na página da loja, enquanto ela não abre, um sino como o do Cofre pode te avisar quando abrir: os jogos de lá esgotam em minutos. Cada linha diz na dica a qual relógio responde, e duas contagens —o dia e a semana da Steam— se atualizam sozinhas. As linhas que se cumprem no Centro de controle levam você direto à seção delas e a destacam, mesmo que você já esteja lá. Na página de um sorteio ele lê o estoque por país e por nível do próprio sorteio e diz se tem chaves para você antes de clicar em nada. No Marketplace e no Cofre marca cada card: dá para você, exige nível maior ou está esgotado. Se você tiver um artefato de desconto do Marketplace equipado, ele conta o preço com desconto, que é o que você paga. Também pode te avisar três vezes —antes de acabar o dia, seis horas antes de acabar a semana da Steam, e quando o dia novo começa— com uma caixa de diálogo que você precisa fechar. E mais duas com boas notícias: quando você chega ao limite de hoje do tempo no site e ao da Twitch —o que você tiver hoje, também se um artefato aumentar—, para saber que já pode parar. Não tem som: foi tentado de três formas neste site e o navegador bloqueia sempre, enquanto o mesmo código toca em outros sites; de dentro da página não sobra nada para consertar. Uma caixa de diálogo, a marca 👽 na aba e uma faixa no painel chegam até você, e nenhuma depende de uma permissão que não temos. Ele se relê sozinho a cada 15 minutos, e o botão ⟳ lê tudo de novo na hora. Só lê: não resgata, não dá lances e não participa de nada, porque isso tudo passa por captcha.',
            infoPrivacyText: 'Suas configurações —idioma, canto do painel, o aviso— ficam só no seu navegador. O script lê a página em que você está e pede ao site, com sua sessão, apenas páginas suas: o Centro de controle, seu registro de ARP, o passe de batalha e a loja dele, a página inicial e os eventos da Steam; o simulador do passe lê também os últimos 28 dias do seu registro, só quando você o abre, e guarda apenas o total de cada fonte. Sem terceiros, e nada é enviado ao autor do script.',
        },
        zh: {
            goCC: '点击本行前往控制中心里对应的部分。', goHere: '点击本行即可滚动到对应的部分并将其高亮。', goPass: '点击本行前往战斗通行证。', goStore: '点击本行前往战斗商店。', goVault: '点击本行前往宝库出价。同时会把该提醒标记为已看。',
            goDiscord: '点击本行在新标签页中打开 Alienware Discord 的「Arena Connect」频道——就是投票领取这份 ARP 的那个频道。它直接进入，所以你需要已经是该服务器的成员。',
            aviMudo: '你可以用面板底部的复选框关闭这些提醒，或者点击面板上这条提醒的横幅把它标记为已看。', aviday: '这一天要结束了', aviweek: 'Steam 周期要结束了', avidawn: '新的一天开始了', aviSeen: '标记为已看',
            avitosfull: '在站时间：今天的上限已拿满', avitwitchfull: 'Twitch：今天的上限已拿满，可以不用再看了',
            title: '今日 ARP', balance: '{v} ARP', tier: '等级 {n}', streak: '连续第 {n} 天', streakOf: '连续 {v}/{c}', monthOf: '天数 {v}/{c}',
            tos: '在站时间', twitch: 'Twitch', qDaily: '每日任务', qSteam: 'Steam 任务',
            calendar: '活动日历', done: '已完成',
            ofCap: '{v}/{c}', dailyReset: '本日将在 {v} 后重置', weekReset: 'Steam 周期：{v}',
            noData: '无法读取控制中心',
            langLabel: '语言', auto: '自动（跟随站点）', move: '移动面板',
            refresh: '立即刷新', tipRefresh: '忽略缓存，重新读取全部数据。它自己只在这个标签页可见时每 15 分钟刷新一次，且整个浏览器只刷新一次。开启提醒时，它在两种情况下也会在后台重新读取：当天最后半小时，以及在站时间或 Twitch 正在朝上限增长时。',
            alertOn: '重置前提醒我', tipTos: '仅停留在站点就能获得 ARP，但有每日上限，于 UTC 00:00 重置。',
            tipTwitch: '站点在常见问题里写明了这个上限：每天最多 15 ARP。每次只给 1 点：按 2026 年 9 月的实测，Hive 和 Nexus 频道每 2.5 分钟 1 点，列表里的其他频道每 5 分钟 1 点。',
            tipTwitchZero: '光看不算：必须在控制中心列出的某个频道上启用 AWA 小组件，并且已绑定 Twitch 账号。',
            tipTwitchBonus: '今天你的上限是 {c}，不是 15：你装备的某个神器提高了它。额外部分在看满 15 之后继续靠观看获得，速度不变。',
            tipTwitchPend: '你已拿到 15，但站点显示还有 Twitch ARP 可拿：你装备的某个神器提高了上限，额外部分现在继续靠观看获得，速度不变。控制中心没说具体多少（Twitch 小组件会显示），所以显示「+」。',
            tipDaily: '一次性任务：每日任务不会回来。窗口结束就消失，无论是否完成。',
            tipSteam: '这些任务按周计算，从周一到周一，而且站点最多需要一小时才能看到你的游戏时长，或你刚入库的游戏。如果固定任务的游戏出现在可自选任务的下拉列表里，就选它：同一个小时对两个任务都算数。如果那个游戏是免费的而你还没有，先把它加进 Steam 库，再看它有没有出现在下拉列表里：出现了，一小时就能覆盖两个任务。',
            tipCalendar: '这是活动日历，就是每天带一个「领取物品」按钮的那个。它要在顶部导航栏的活动图标上领取，就在通知铃铛的左边——图标的图案会随每期活动更换，所以并不总是同一个标志——点击本行就能打开它。它不是每日登录的那个：7 天连续奖励和 28 天日历都会在你进来时自动到账，两者都显示在你的等级旁边。领取要过验证码，所以脚本绝不会替你领。',
            tipReset: 'Alienware Arena 的一天从 UTC 00:00 开始，上面的内容会在那一刻清零。',
            keysFor: '你所在国家等级 {t} 有 {n} 个密钥', keysNone: '你所在国家（{c}）没有密钥',
            keysTier: '密钥仅限等级 {t} 起 — 你是等级 {u}',
            tipKeys: '直接读取该赠品按国家和等级的库存，无需点击任何按钮。',
            qtSeen: '⏱ AWA 看到 {p} / {n} 分钟 · 还差 {f}', qtZero: '⏱ AWA 还没看到这里的时长 · 本任务需要 {n} 分钟',
            qtFull: '⏱ AWA 看到 {p} 分钟，要求 {n} 分钟 · 时长已够', qtPct: '⏱ AWA 看到本任务的 {v} %',
            tipQuest: '页面只公布进度条的百分比，一个数字都没有；分钟数是用它乘以任务要求的时长算出来的，而那个时长只写在任务说明里。而且这是 AWA 最后知道的情况，不是当前这一分钟：只有关闭游戏后进度才计入，并且最多要一小时才会出现——这是实测，不是推测。所以如果你刚玩过，实际还差的比这里显示的更少。',
            mQuestTime: '在 Steam 任务页面上，进度条没有任何数字，只有一个宽度。脚本把它换算成分钟——百分比乘以任务要求的时长——并说出还差多少。百分比是按分钟计的，所以这个数字就是 AWA 记录的那一分钟，不是我们四舍五入的；但它不是当前这一分钟，因为网站最多要一小时才能看到你玩了多久，而且只统计你已经关闭的那一次游戏。',
            afford: '你买得起', short: '还差 {v} ARP', tierShort: '需要等级 {t}', soldOut: '已售完', bidFrom: '起拍 {v} ARP', bidOpen: '竞拍进行中', bidOver: '竞拍已结束', bidPending: '尚未开始', tipOpensAt: '将于 {d}（你的本地时间）开始。', vaultOpens: '🔓 {d}开放（你的本地时间）', aviauction: '宝库已开放', bidRemind: '🔔 提醒我', bidUnremind: '🔕 取消提醒', tipRemind: '宝库开放时会提醒你，在脚本运行的任何页面上都可以——你不必待在宝库里。提醒方式和其他的一样：一个必须关闭的对话框、标签页上的 👽，以及面板上的一条横幅。没有声音：浏览器在这个站点上拒绝播放，脚本信息里有说明。它不会替你出价：出价要过验证码。它在开放的那一刻提醒，因为按先到先得消耗的是普通卡片的密钥。竞拍则不必着急：站点给你 24 小时出价，赢的是最高价而不是最快的，而且你一出价它就锁住你的 ARP——所以早出价只会占用你本可以用来领取宝库游戏的余额。再点一次即可取消。', tipAuction: '盲拍不是购买：你只出一次价，只有最高的几个才中标，所以面板显示的是起拍价，而不是最终成交价。Dinoblade 那场起拍 100 ARP，十个中标价在 7,000 到 8,500 之间。即使竞拍还开着，站点也把这些卡片标成已售完，所以它们要跟其他卡片分开读。',
            mIntro: '这里的一切都从页面读取。脚本不会领取、不会出价、也不会参与任何活动：这些都要过验证码，用脚本去做正是账号被封的原因。',
            mDaily: 'UTC 00:00 重置：在站时间、Twitch、日历当天和登录连续天数。这个时间点来自站点自己的代码，不是猜测。',
            mQuests: '任务不会重置。每个任务都是一次性的，各有窗口：每日任务结束即消失，Steam 任务从周一到周一。',
            mTwitch: 'Twitch 的 ARP 需要在控制中心列出的某个频道上启用 AWA 小组件。按 2026 年 9 月的实测，Hive 和 Nexus（站点标明双倍速度）每 2.5 分钟 1 点，其他频道每 5 分钟 1 点；站点可能会调整。这里显示 0 并不证明小组件关闭 — 你还没看任何直播时也是 0。某些神器会把每日上限提高到 15 以上：额外部分在拿满 15 之后继续靠观看获得，速度不变，之后这一行按新的上限计算。',
            mTopes: '开启提醒后，面板会在在站时间和 Twitch 达到今天的上限时告诉你，让你知道可以停下了。按的是你今天的上限，神器提高了也一样：在站时间的上限站点发来时就已经提高了；Twitch 的上限要到最后才知道，所以这条提醒会等站点把 Twitch 标为完成——神器的额外部分也已到账——绝不会在 15 时就提醒。只有面板当天看到计数还没到上限时才会提醒：如果你进来时已经全部完成，这一行本来就是绿色的，不需要再提醒。标签页在后台时，只要两个计数中有一个还在增长，它就会重新读取控制中心，按预计到顶的时间来算——最快每 5 分钟、最慢每 15 分钟——一旦半小时没有变化就停止。',
            mLate: 'Steam 的延迟是设计使然：游戏时长和游戏归属最多需要一小时才登记，所以红色状态可能只是数据过期。',
            simGo: '点击这个倒计时，模拟你能否走完通行证：勾选你每天做的事，它会告诉你最后停在哪里。',
            simTitle: '你能走完通行证吗？', simLeftK: '还差：', simLeftV: '{f} ARP · 你在第 {n}/{t} 个里程碑', simBoostK: '通行证给的：', simBoostV: '+{v} ARP 加成', simBoostUnk: '{n} 个未写数额，不计入',
            simEndK: '结束：', simEndV: '{d} · 还有 {v}', simNeedK: '你需要：', simPerDay: '每天 {v} ARP', simSources: '你每天做的事', simLoading: '正在读取你的 ARP 记录…',
            simNoLog: '无法读取你的 ARP 记录：所有数字都是典型值。',
            simNoSteps: '无法读取每个里程碑还差多少。请打开通行证页面后再试。',
            simNotStarted: '你的通行证尚未开始：在它的页面上点击「开始」之前，你赚的一切都不计入。',
            simYes: '✅ 按勾选的项目，每天 {v} ARP：你会在 {d} 左右走完通行证，比结束早 {n} 天。',
            simNo: '❌ 按勾选的项目，每天 {v} ARP：你会停在第 {h} 个里程碑，{c} ARP 中已有 {p}。每天还差 {f} ARP。',
            simDone: '✅ 你已经拿到通行证的所有里程碑。',
            simNote: '每个数字都是你最近 {d} 天的日均值，取自你的 ARP 记录；Twitch 和在站时间按你最好的一天计算，每个做过的日子都算一次。带 ≈ 的数字不在你的记录里：那是做这件事的人通常能拿到的。这只是预测：真实的 ARP 每天都有起伏。',
            simOwn: '你的记录：最近 {d} 天共 {s} ARP。',
            simOwnCap: '最近 {d} 天里你做了 {n} 天，最好的一天拿到 {c}：每个做过的日子都按这个数计算，因为达到上限时就是这么多。',
            simTypical: '最近 {d} 天的记录里没有它。这是做这件事的人能拿到的数，于 2026 年 10 月和 11 月在一个活跃账号上测得。',
            simTypicalCap: '最近 {d} 天的记录里没有它。按每日上限 {c} 计算。',
            simStreak: '7 天连续', simMonth: '28 天日历', simPrize: '游戏奖励', simEvents: '社区活动', simOther: '其他',
            tipSimPrize: '你的记录里叫「Game Prize」的东西：数额不定的奖励，通常在你完成每日任务的那天掉落。它不固定，也不是每次都有。',
            tipSimOther: '你的记录里有、但不是每日来源的：{n}。默认不勾选，因为它很少重复。',
            mSim: '战斗通行证的倒计时会打开一个模拟器。勾选你每天做的事，它会告诉你能否在结束前走完通行证，或者会停在哪个里程碑、每天还差多少 ARP。每个里程碑还差多少、通行证本身还会给的 ARP 加成，都来自它的页面；你的节奏来自你 ARP 记录的最近 28 天，只在你打开它时读取，每天一次。',
            mPassPage: '在通行证页面上，脚本会把该处理的里程碑带到视野中并高亮：第一个待领取的，并打开它的窗口，让领取按钮就在手边；如果没有，就是进行中的那个。你领取一个之后，它会重新加载页面：站点会在不刷新的情况下把它标为已领取，但下一个里程碑和代币要等页面重新加载才会更新。领取仍然由你来点。',
            discord: 'Discord', tipDiscord: '站点说 Discord 有两件事给 ARP——投票和「Arena Adventures」——但两者都没公布金额。这里的 5 是目前见过的一天所得；若某天给得更多，这一行会照实显示。站点上任何地方都没有它的计数器，所以是从你自己的 ARP 记录里读的，按今天过滤。它只在周一至周五发放：周末这一行会安静下来，而不是要求你做不到的事。',
            store: '战斗商店', storePack: '{f} 换 {a} ARP', storeShort: '还差 {n} 代币', qPass: '战斗通行证', passNone: '尚未开始', passClosed: '赛季已结束', passClaim: '{n} 待领取',
            tipPassStep: '里程碑 {n}/{t}：已有 {v} ARP，需要 {c} ARP。', tipPassLeft: '要完成整个通行证还差 {f} ARP。', passEnds: '战斗通行证：{v}', storeEnds: '战斗商店：{v}', tipPassEnds: '战斗通行证结束的时间。在此之前 ARP 计入它的里程碑。代币不会在这时清空：战斗商店正是这时开放，持续几天。', tipStoreEnds: '战斗商店关闭的时间：届时未花掉的代币会被清空。', tipStoreHave: '你有 {n} 个代币。', avistore: '战斗商店即将关闭，你还有代币没花', storeAll: '全部已购买', storeSpent: '代币已用完', storeNone: '不够买任何礼包', tipStoreNoMore: '通行证已经结束，不会再获得代币：你现有的就是全部。', tipRemindStore: '战斗商店开放时会提醒你，在脚本运行的任何页面上都可以。提醒方式和其他的一样：一个必须关闭的对话框、标签页上的 👽，以及面板上的一条横幅。这是为了游戏：第 0 赛季的游戏在十六分钟内就全部售完了。ARP 礼包不会售罄，剩余代币的事面板会在商店关闭前提醒你。它不会替你购买。再点一次即可取消。', avistoreopen: '战斗商店已开放',
            evento: "社区活动", evJoin: "未参加", evOwn: "缺少游戏", evMin: "{v}/{c} 分钟", evAll: "全部里程碑", evEnds: "活动：{v}", evNamed: "活动：{n}", goEvento: "点击此行前往活动页面。", tipEv: "Steam 社区活动按游戏时长发放 ARP，分为若干里程碑，每个都需要同时满足两个条件：整个社区达到总时长，以及你自己达到个人时长。这里用分钟显示你的进度，因为站点会向下取整到小时——不足一小时它显示 0，和完全没玩无法区分。", tipEvJoin: "活动正在进行，而你并未加入。加入是活动页面上的一个按钮，在你按下之前一切都不计数：加入之前的游戏时长会被丢弃——这是实测结果，不是猜测。加入是单向的，没有退出按钮。", tipEvOwn: "活动需要该游戏，而站点认为你没有。如果是免费游戏，这是正常的：Steam 只会报告你真正玩过的免费游戏，所以打开它玩几分钟再关掉。之后站点最多需要一小时才会察觉。「同步游戏」按钮每小时只能用一次，单靠它解决不了这个问题。",
            evOn: "进行中",
            mEvento: "Steam 社区活动按游戏时长分里程碑发放奖励，每个里程碑都要求整个社区达到总时长，并且你自己也要达到个人时长。在活动页面点击「加入」之前一切都不计数，加入之前的游戏时长会被丢弃——所以当活动正在进行而你尚未加入时，面板会提醒你。如果同时有多个活动进行，每个活动各占一行，最先结束的排在最前。在你已加入的活动页面上，里程碑轮播会跳到你当前所在的那一个——如果你的都已完成，则跳到社区还差的第一个——并将其高亮，页面也会滚动到那里。在你尚未加入的活动中，它会跳到社区还差的第一个里程碑，但页面不会滚动，以免把「加入」按钮移出视线。",
            tipPass: '通行证靠任何来源的 ARP 逐个里程碑推进，赛季开始时必须手动「开始」。未领取的里程碑会在赛季结束时发放，但战斗代币会在战斗商店关闭时（通行证结束几天后）被清空——有时限的是代币。',
            tipStore: '战斗商店用代币以固定价格出售 ARP 礼包，每个赛季都可能不同（最近读到的：{p}），每个只能买一次，这一行显示把还没买的礼包组合起来，你的代币现在最多能换多少 ARP。它也卖游戏和碎片，但只有 ARP 价值固定、不会售罄：第 0 赛季那五款游戏在商店开放十六分钟后就已全部售完。它重要是因为商店只在通行证结束后才开放，而且只开几天（第 0 赛季是七天）；商店关闭时剩下的代币会被清空：这是有保质期的 ARP。这里刻意不用黄色：它永远不会触发当日提醒。商店有自己的提醒：如果你还有代币，会在关闭前六小时提醒你。',
            fold: '折叠面板', tipAcct: '你的余额、等级，以及两个登录计数。7 天连续和 28 天日历不是同一个数字，两者都不是当月的日期：漏一天连续就断，而日历统计的是你登录过的天数，无论它们落在哪一天。网站自己也这么说——奖励看的是累计登录天数，不是日期。所以你可能连续第 1 天，却已登录 8 天。两者只存在于控制中心，在别的页面上会晚一点才到。',
            tipAlert: '三种提醒：距当天结束还有三十分钟且当天还有未完成项时；距 Steam 周期结束还有六小时且还有未完成的 Steam 任务时——那些要靠玩，不是点一下就行；以及新的一天开始时，提醒你开工——这一条无论你什么时候进来都会打招呼，不只在午夜，只有当天最后半小时才不出声，因为那时它会和另一条自相矛盾。每一种都会标记标签页——标题和网站图标上各一个 👽——并在面板上留下一条横幅，这些会一直留到你标记为已看。另外还有一个必须关闭的对话框，但绝不会在后台标签页弹出：那种浏览器会直接吞掉、根本不显示，所以它会等你回来。没有声音：浏览器在这个站点上拒绝播放，脚本信息里有说明。把这个复选框关掉再打开会忘记所有已标记的内容，提醒因此会重新出现。另外还有一种，只在赛季末出现：如果你还有代币，会在战斗商店关闭前六小时提醒。另外还有两种好消息提醒，让你知道什么时候可以停下：在站时间达到今天的上限时，以及 Twitch 达到上限时。按的是你今天的上限，神器提高了也一样——Twitch 只在站点标为完成时才算，绝不是到 15 就算——而且只有面板当天看到它还没到上限时才会提醒。标签页在后台时，只有其中一个计数还在增长才会重新读取，时间按它预计到顶的时刻来算，一停下就不再读取。',
            tipLang: '自动模式会跟随你在 Alienware Arena 上选择的语言。',
            tipNoData: '当天的计数器在控制中心里。如果请求失败，面板会直接说明，而不是显示 0——那看起来像「什么都不缺」。',
            tipTag: '需要 {p} ARP，你有 {b}。',
            tipTagDisc: '算上你神器的折扣需要 {p} ARP（原价 {l}），你有 {b}。',
            infoTitle: '脚本信息', infoName: '名称：', infoVersion: '版本：',
            infoAuthor: '作者：', infoGitHub: 'GitHub：', infoDescription: '说明：',
            infoPrivacy: '隐私：', accept: '确定', info: '信息',
            infoDescriptionText: '显示什么会过期、什么时候过期：在站时间和 Twitch 于 UTC 00:00 重置，每日任务是一次性的、不会回来，Steam 任务从周一到周一，活动日历可能还有一天等你领取。当同时有两个 Steam 任务、而固定那个的游戏又出现在可自选任务的列表里时，选它就能让同一个小时对两个都算数。如果那是一款你还没有的免费游戏，把它加进 Steam 库可能就足以让它出现在那个列表里。Discord 只在周一至周五发放，周末那一行会安静下来而不是催你，点击它会打开「Arena Connect」频道，也就是投票的地方。战斗通行证那一行会显示你当前里程碑的进度，还有一个倒计时显示通行证还剩多久；它的代币会在几天后战斗商店关闭时被清空，所以面板会告诉你它们值多少 ARP，并在商店关闭前六小时提醒你还有代币没花。礼包每个赛季都可能不同，所以每次你经过商店时它都会从商店本身读取；通行证一结束，它就不再显示还差多少代币，因为已经无法再获得。在商店页面上，商店还没开放时，可以像宝库那样用铃铛在开放时提醒你：那里的游戏几分钟就会售完。每一行的提示都会说明它归哪个时钟管，另外两个倒计时——当天和 Steam 周期——会自动刷新。在控制中心完成的那几行会直接带你到对应的部分并将其高亮，即使你已经在那里。在赠品页面上，它会读取该赠品按国家和等级的库存，在你点击任何按钮之前就告诉你是否有属于你的密钥。在 Marketplace 和宝库中，它会标注每张卡片：买得起、需要更高等级，或者已售完。如果你装备了 Marketplace 折扣神器，它会按折后价计算，也就是你实际要付的价格。它还能提醒你三次——当天结束前、Steam 周期结束前六小时，以及新的一天开始时——用一个必须关闭的对话框。另外还有两次好消息提醒：在站时间和 Twitch 达到今天的上限时——按你今天的上限算，神器提高了也一样——让你知道可以停下了。没有声音：在这个站点上试了三种办法，浏览器每次都拦截，而同样的代码在别的站点却能响；从页面里已经没有可修的了。对话框、标签页上的 👽 标记和面板上的横幅都能传到你这里，而且都不需要我们拿不到的许可。它每 15 分钟会自行重新读取一次，⟳ 按钮则立刻重读全部数据。它只读取：不领取、不出价、不参与任何活动，因为这些都要过验证码。',
            infoPrivacyText: '你的设置——语言、面板位置、提醒——只保存在你的浏览器里。脚本读取你当前所在的页面，并只用你的会话向站点请求你自己的页面：控制中心、你的 ARP 记录、战斗通行证及其商店、首页和 Steam 活动；通行证模拟器还会读取你记录中最近 28 天的内容，只在你打开它时读取，并且只保留每个来源的合计。不涉及任何第三方，也不会向脚本作者发送任何内容。',
        },
        hi: {
            goCC: 'कंट्रोल सेंटर में इसके हिस्से पर जाने के लिए इस पंक्ति पर क्लिक करें।', goHere: 'इसके हिस्से तक नीचे जाने और उसे हाइलाइट करने के लिए इस पंक्ति पर क्लिक करें।', goPass: 'बैटल पास पर जाने के लिए इस पंक्ति पर क्लिक करें।', goStore: 'बैटल स्टोर पर जाने के लिए इस पंक्ति पर क्लिक करें।', goVault: 'Game Vault पर जाकर बोली लगाने के लिए इस पंक्ति पर क्लिक करें। यह चेतावनी को देखा हुआ भी चिह्नित कर देता है।',
            goDiscord: 'Alienware के Discord का «Arena Connect» चैनल नए टैब में खोलने के लिए इस पंक्ति पर क्लिक करें — वही चैनल जहाँ उन पोल में वोट किया जाता है जो यह ARP देते हैं। यह सीधे वहीं ले जाता है, इसलिए आपका पहले से सर्वर का सदस्य होना ज़रूरी है।',
            aviMudo: 'आप पैनल के नीचे वाले चेकबॉक्स से ये चेतावनियाँ बंद कर सकते हैं, या वहीं इसकी पट्टी पर क्लिक करके इसे देखा हुआ चिह्नित कर सकते हैं।', aviday: 'दिन खत्म हो रहा है', aviweek: 'Steam का हफ़्ता खत्म हो रहा है', avidawn: 'नया दिन शुरू हो गया', aviSeen: 'देखा हुआ चिह्नित करें',
            avitosfull: 'साइट पर समय: आज की सीमा पूरी हो गई', avitwitchfull: 'Twitch: आज की सीमा पूरी हो गई, अब देखना बंद कर सकते हैं',
            title: 'आज का ARP', balance: '{v} ARP', tier: 'स्तर {n}', streak: 'लगातार {n}वाँ दिन', streakOf: 'लगातार {v}/{c}', monthOf: 'दिन {v}/{c}',
            tos: 'साइट पर समय', twitch: 'Twitch', qDaily: 'दैनिक क्वेस्ट', qSteam: 'Steam क्वेस्ट',
            calendar: 'कैंपेन कैलेंडर', done: 'हो गया',
            ofCap: '{v}/{c}', dailyReset: 'दिन {v} में रीसेट होगा', weekReset: 'Steam सप्ताह: {v}',
            noData: 'कंट्रोल सेंटर पढ़ा नहीं जा सका',
            langLabel: 'भाषा', auto: 'स्वचालित (साइट के अनुसार)', move: 'पैनल हटाएँ',
            refresh: 'अभी ताज़ा करें', tipRefresh: 'कैश को छोड़कर सब कुछ दोबारा पढ़ता है। अपने आप यह हर 15 मिनट में ही ताज़ा होता है, वह भी तभी जब यह टैब सामने हो, और पूरे ब्राउज़र के लिए एक ही बार। चेतावनियाँ चालू हों तो यह दो मामलों में पृष्ठभूमि में भी दोबारा पढ़ता है: दिन का आखिरी आधा घंटा, और जब साइट पर समय या Twitch अपनी सीमा की ओर बढ़ रहे हों।',
            alertOn: 'रीसेट से पहले सूचित करें', tipTos: 'साइट पर बने रहने से ही ARP मिलता है, एक दैनिक सीमा तक। यह 00:00 UTC पर रीसेट होता है।',
            tipTwitch: 'यह सीमा साइट अपने FAQ में खुद बताती है: रोज़ अधिकतम 15 ARP। यह एक-एक करके मिलता है: सितंबर 2026 के माप के अनुसार Hive और Nexus चैनलों पर हर 2.5 मिनट में एक, और सूची के बाकी चैनलों पर हर 5 मिनट में एक।',
            tipTwitchZero: 'सिर्फ़ देखने से कुछ नहीं मिलता: कंट्रोल सेंटर की सूची के किसी चैनल पर AWA विजेट चालू होना चाहिए, और Twitch खाता जुड़ा होना चाहिए।',
            tipTwitchBonus: 'आज आपकी सीमा {c} है, 15 नहीं: आपके लगाए किसी आर्टिफ़ैक्ट ने इसे बढ़ाया है। अतिरिक्त ARP 15 पूरे होने के बाद देखते रहने से उसी रफ़्तार से मिलता है।',
            tipTwitchPend: 'आपके 15 पूरे हैं, पर साइट कहती है कि Twitch का ARP अभी बाकी है: आपके लगाए किसी आर्टिफ़ैक्ट ने सीमा बढ़ाई है, और उसका अतिरिक्त हिस्सा अब देखते रहने से उसी रफ़्तार से मिलता है। कितना, यह कंट्रोल सेंटर नहीं बताता — Twitch विजेट बताता है —, इसलिए «+»।',
            tipDaily: 'एक बार की चीज़: दैनिक क्वेस्ट वापस नहीं आती। समय-सीमा खत्म होने पर वह गायब हो जाती है, पूरी हो या न हो।',
            tipSteam: 'ये सोमवार से सोमवार चलती हैं, रोज़ाना नहीं, और साइट को आपका खेलने का समय — या अभी जोड़ा गया गेम — देखने में एक घंटा लग सकता है। अगर तय क्वेस्ट का गेम उस क्वेस्ट की सूची में दिखे जिसमें आप खुद चुन सकते हैं, तो उसे ही चुनें: वही एक घंटा दोनों में गिना जाता है। और अगर वह गेम मुफ़्त है और आपके पास नहीं है, तो उसे अपनी Steam लाइब्रेरी में जोड़ें और देखें कि वह सूची में आता है या नहीं: अगर आ गया, तो एक घंटा दोनों के लिए काफ़ी है।',
            tipCalendar: 'यह कैंपेन कैलेंडर है, वही जिसमें हर दिन «आइटम लें» बटन होता है। इसे ऊपर बार में मौजूद कैंपेन आइकॉन से लिया जाता है, सूचना घंटी के ठीक बाईं ओर — उसकी तस्वीर हर कैंपेन के साथ बदलती है, इसलिए वह हमेशा एक ही लोगो नहीं होता — और इस पंक्ति पर क्लिक करने से वह खुल जाता है। यह रोज़ लॉगिन वाला नहीं है: 7 दिन की लगातार गिनती और 28 दिन का कैलेंडर आपके आते ही अपने आप मिल जाते हैं, और दोनों आपके स्तर के बगल में दिखते हैं। लेने के लिए कैप्चा पार करना पड़ता है, इसलिए स्क्रिप्ट यह कभी आपके लिए नहीं करती।',
            tipReset: 'Alienware Arena का दिन 00:00 UTC पर शुरू होता है। ऊपर की सब चीज़ें उसी क्षण खत्म हो जाती हैं।',
            keysFor: 'आपके देश में स्तर {t} पर {n} कुंजियाँ', keysNone: 'आपके देश ({c}) के लिए कोई कुंजी नहीं',
            keysTier: 'कुंजियाँ केवल स्तर {t} से — आप स्तर {u} हैं',
            tipKeys: 'कुछ भी दबाने से पहले, गिववे के अपने देश-और-स्तर वाले स्टॉक से पढ़ा गया।',
            qtSeen: '⏱ AWA को {n} मिनट में से {p} दिख रहे हैं · {f} बाकी', qtZero: '⏱ AWA को यहाँ अभी कोई समय नहीं दिखता · यह क्वेस्ट {n} मिनट माँगती है',
            qtFull: '⏱ AWA को माँगे गए {n} मिनट में से {p} दिख रहे हैं · समय पूरा है', qtPct: '⏱ AWA को इस क्वेस्ट का {v} % दिख रहा है',
            tipQuest: 'पेज सिर्य़ बार का प्रतिशत छापता है —एक भी संख्या नहीं—; मिनट उसे क्वेस्ट के माँगे गए समय से गुणा करके निकलते हैं, और वह समय उसके विवरण के सिवा कहीं नहीं लिखा होता। और यह AWA को आखिरी बार पता चला हाल है, अभी का मिनट नहीं: प्रगति तभी गिनी जाती है जब आप खेल बंद करते हैं, और दिखने में एक घंटे तक लग सकता है —यहाँ मापा गया, माना हुआ नहीं—। तो अगर आप अभी खेलकर आए हैं, दिखाए से कम बाकी है।',
            mQuestTime: 'Steam क्वेस्ट के पेज पर बार में एक भी संख्या नहीं होती: सिर्य़ एक चौड़ाई। स्क्रिप्ट उसे मिनटों में बदलती है —प्रतिशत गुणा क्वेस्ट का माँगा गया समय— और बताती है कि कितने बाकी हैं। प्रतिशत मिनट-दर-मिनट गिना जाता है, इसलिए यह संख्या वही मिनट है जो AWA ने दर्ज किया है, हमारा कोई गोल किया हुआ अनुमान नहीं; जो यह नहीं है वह है अभी का मिनट, क्योंकि साइट को आपका खेला हुआ समय देखने में एक घंटे तक लग सकता है और वह सिर्य़ उसी सेशन को गिनती है जिसे आपने बंद कर दिया हो।',
            afford: 'आप ले सकते हैं', short: '{v} ARP कम हैं', tierShort: 'स्तर {t} चाहिए', soldOut: 'खत्म', bidFrom: 'बोली {v} ARP से', bidOpen: 'नीलामी चालू', bidOver: 'नीलामी समाप्त', bidPending: 'अभी शुरू नहीं हुई', tipOpensAt: 'यह {d} को खुलेगी, आपके स्थानीय समय के अनुसार। ', vaultOpens: '🔓 {d} को खुलेगा, आपके स्थानीय समय के अनुसार', aviauction: 'Game Vault खुल गया है', bidRemind: '🔔 मुझे बताएँ', bidUnremind: '🔕 याद न दिलाएँ', tipRemind: 'Game Vault खुलते ही आपको बता देगा, हर उस पेज पर जहाँ स्क्रिप्ट चलती है — वॉल्ट में होना ज़रूरी नहीं। चेतावनी बाकियों जैसी ही है: एक डायलॉग जिसे बंद करना पड़ता है, टैब पर 👽, और पैनल में एक पट्टी। आवाज़ नहीं है: ब्राउज़र इस साइट पर बजाने से मना करता है, स्क्रिप्ट की जानकारी में यह लिखा है। यह आपकी ओर से बोली नहीं लगाता: बोली कैप्चा से होकर जाती है। यह खुलते ही आता है, क्योंकि पहले-आओ-पहले-पाओ के हिसाब से ख़त्म होने वाली चीज़ सामान्य कार्डों की कुंजियाँ हैं। नीलामियों में जल्दी नहीं है: साइट बोली लगाने के लिए 24 घंटे देती है, जीतती है सबसे ऊँची बोली, सबसे तेज़ नहीं, और बोली लगाते ही आपका ARP रोक देती है — यानी जल्दी बोली लगाना सिर्फ़ वह बैलेंस छीनता है जिससे आप वॉल्ट का कोई गेम ले सकते थे। रद्द करने के लिए फिर से दबाएँ।', tipAuction: 'अंधी नीलामी ख़रीद नहीं है: आप एक ही बोली लगाते हैं और सिर्फ़ सबसे ऊँची बोलियाँ जीतती हैं, इसलिए पैनल शुरुआती रकम दिखाता है, आख़िरी क़ीमत नहीं। Dinoblade वाली में शुरुआत 100 ARP से थी और दस जीतने वाली बोलियाँ 7,000 से 8,500 के बीच रहीं। नीलामी खुली होने पर भी साइट इन कार्डों को «ख़त्म» दिखाती है, इसीलिए इन्हें बाक़ी से अलग पढ़ा जाता है।',
            mIntro: 'यहाँ सब कुछ पेज से पढ़ा जाता है। यह स्क्रिप्ट कुछ नहीं लेती, बोली नहीं लगाती और किसी चीज़ में भाग नहीं लेती: वह सब कैप्चा से होकर जाता है, और स्क्रिप्ट से करना ही खाते बैन होने की वजह है।',
            mDaily: '00:00 UTC पर रीसेट: साइट पर समय, Twitch, कैलेंडर का दिन और लॉगिन की लगातार गिनती। यह समय साइट के ही कोड से आता है, अनुमान से नहीं।',
            mQuests: 'क्वेस्ट रीसेट नहीं होतीं। हर एक अपनी समय-सीमा वाली, एक बार की चीज़ है: दैनिक वाली खत्म होते ही गायब, Steam वाली सोमवार से सोमवार।',
            mTwitch: 'Twitch का ARP पाने के लिए कंट्रोल सेंटर की सूची के किसी चैनल पर AWA विजेट चालू चाहिए। सितंबर 2026 के माप के अनुसार Hive और Nexus पर, जिन्हें साइट दोगुनी रफ़्तार वाला बताती है, हर 2.5 मिनट में एक ARP मिलता है, और बाकी पर हर 5 मिनट में एक; साइट इसे बदल सकती है। यहाँ शून्य होने से यह साबित नहीं होता कि विजेट बंद है — कुछ देखने से पहले भी शून्य ही रहता है। कुछ आर्टिफ़ैक्ट रोज़ की सीमा 15 से ऊपर कर देते हैं: अतिरिक्त ARP 15 पूरे होने के बाद देखते रहने से उसी रफ़्तार से मिलता है, और फिर यह पंक्ति नई सीमा के हिसाब से गिनती है।',
            mTopes: 'चेतावनियाँ चालू हों तो पैनल बताता है कि कब आपने साइट पर समय और Twitch की आज की सीमा पूरी कर ली, ताकि आपको पता रहे कि अब रुक सकते हैं। यह वही सीमा गिनता है जो आज आपकी है, किसी आर्टिफ़ैक्ट से बढ़ी हो तब भी: साइट पर समय की सीमा साइट खुद बढ़ाकर भेजती है, और Twitch की सीमा आख़िर तक नहीं बताती, इसलिए वह चेतावनी तब तक रुकती है जब तक साइट Twitch को पूरा न बताए — आर्टिफ़ैक्ट का अतिरिक्त ARP मिल जाने के बाद — और 15 पर कभी नहीं आती। यह सिर्फ़ तब चेतावनी देता है जब उसने उसी दिन काउंटर को सीमा से नीचे देखा हो: अगर आप सब पूरा होने के बाद आते हैं, तो पंक्ति पहले से हरी होती है और कुछ और नहीं चाहिए। पृष्ठभूमि वाले टैब में, जब तक दोनों में से कोई काउंटर बढ़ रहा हो, यह कंट्रोल सेंटर दोबारा पढ़ता है, हिसाब लगाकर कि उसे कब सीमा तक पहुँचना चाहिए — हर 5 से हर 15 मिनट के बीच — और आधे घंटे तक कोई बदलाव न हो तो रुक जाता है।',
            mLate: 'Steam जान-बूझकर धीमा है: खेलने का समय और गेम का मालिक होना दर्ज होने में एक घंटा लग सकता है, इसलिए लाल स्थिति सिर्फ़ पुराना डेटा हो सकती है।',
            simGo: 'यह घड़ी दबाकर देखें कि आप पास के आख़िर तक पहुँचते हैं या नहीं: आप जो रोज़ करते हैं उस पर टिक करें, और यह बताएगी कि आप कहाँ तक पहुँचेंगे।',
            simTitle: 'क्या आप पूरा पास कर पाएँगे?', simLeftK: 'बाक़ी:', simLeftV: '{f} ARP · आप {t} में से पड़ाव {n} पर हैं', simBoostK: 'पास से मिलेगा:', simBoostV: '+{v} ARP बूस्ट में', simBoostUnk: '{n} बिना रकम के, गिने नहीं गए',
            simEndK: 'ख़त्म:', simEndV: '{d} · {v} में', simNeedK: 'आपको चाहिए:', simPerDay: '{v} ARP/दिन', simSources: 'आप रोज़ क्या करते हैं', simLoading: 'आपका ARP रजिस्टर पढ़ा जा रहा है…',
            simNoLog: 'आपका ARP रजिस्टर पढ़ा नहीं जा सका: सारे आंकड़े सामान्य वाले हैं।',
            simNoSteps: 'हर पड़ाव में कितना बाक़ी है, यह पढ़ा नहीं जा सका। पास का पेज खोलें और फिर से कोशिश करें।',
            simNotStarted: 'आपका पास शुरू नहीं हुआ है: जब तक आप उसके पेज पर «शुरू करें» नहीं दबाते, आपकी कोई कमाई नहीं गिनी जाती।',
            simYes: '✅ टिक किए गए कामों से, {v} ARP/दिन: आप लगभग {d} तक पास पूरा कर लेंगे, बंद होने से {n} दिन पहले।',
            simNo: '❌ टिक किए गए कामों से, {v} ARP/दिन: आप पड़ाव {h} पर रुकेंगे, {c} में से {p} ARP के साथ। आपको {f} ARP/दिन और चाहिए।',
            simDone: '✅ आपके पास पास के सारे पड़ाव पहले से हैं।',
            simNote: 'हर आंकड़ा पिछले {d} दिनों का आपका रोज़ का औसत है, आपके ARP रजिस्टर से; Twitch और साइट पर समय में, जिस भी दिन आपने इन्हें किया, उसके लिए आपका सबसे अच्छा दिन गिना जाता है। ≈ वाले आंकड़े आपके रजिस्टर में नहीं हैं: ये वे हैं जो इसे करने वाले को आम तौर पर मिलते हैं। यह एक अनुमान है: असली ARP दिन-ब-दिन ऊपर-नीचे होता है।',
            simOwn: 'आपका रजिस्टर: पिछले {d} दिनों में {s} ARP।',
            simOwnCap: 'आपने इसे पिछले {d} दिनों में से {n} दिन किया, और आपके सबसे अच्छे दिन {c} मिले: जिस भी दिन आपने इसे किया, वही गिना जाता है, क्योंकि सीमा तक पहुँचने पर यही मिलता है।',
            simTypical: 'पिछले {d} दिनों के आपके रजिस्टर में यह नहीं है। यह वह है जो इसे करने वाले को मिलता है, अक्टूबर और नवंबर 2026 में एक सक्रिय खाते पर मापा गया।',
            simTypicalCap: 'पिछले {d} दिनों के आपके रजिस्टर में यह नहीं है। रोज़ की सीमा, {c}, गिनी जाती है।',
            simStreak: '7 दिन की लगातार गिनती', simMonth: '28 दिन का कैलेंडर', simPrize: 'गेम इनाम', simEvents: 'कम्युनिटी इवेंट', simOther: 'अन्य',
            tipSimPrize: 'जिसे आपका रजिस्टर «Game Prize» कहता है: अलग-अलग रकम का इनाम, जो आम तौर पर उस दिन मिलता है जिस दिन आप दैनिक क्वेस्ट पूरी करते हैं। यह तय नहीं है और हमेशा नहीं मिलता।',
            tipSimOther: 'आपके रजिस्टर में जो है पर रोज़ का स्रोत नहीं है: {n}। यह बिना टिक के है क्योंकि यह कम ही दोहराया जाता है।',
            mSim: 'बैटल पास की घड़ी एक सिम्युलेटर खोलती है। आप जो रोज़ करते हैं उस पर टिक करें, और यह बताता है कि आप बंद होने से पहले पास पूरा करते हैं या नहीं, या आप किस पड़ाव पर रुकेंगे और रोज़ कितना ARP कम है। हर पड़ाव में कितना बाक़ी है और पास ख़ुद जो ARP बूस्ट अभी देगा, वह उसके पेज से आता है; आपकी रफ़्तार आपके ARP रजिस्टर के पिछले 28 दिनों से, जो सिर्फ़ इसे खोलने पर मांगा जाता है, और दिन में एक बार।',
            mPassPage: 'पास के पेज पर, स्क्रिप्ट उस पड़ाव को नज़र के सामने लाकर हाइलाइट करती है जो अभी मायने रखता है: पहला जिसे लिया जा सकता है, उसकी विंडो खोलकर ताकि बटन हाथ में रहे, या अगर ऐसा कोई नहीं है, तो जो चल रहा है। और जब आप कोई पड़ाव लेते हैं, तो वह पेज फिर से लोड करती है: साइट उसे बिना रीलोड किए लिया हुआ दिखा देती है, लेकिन अगला पड़ाव और टोकन तब तक अपडेट नहीं होते जब तक पेज फिर से लोड न हो। लेना अब भी आपके हाथ में है।',
            discord: 'Discord', tipDiscord: 'साइट कहती है कि Discord दो चीज़ों के लिए ARP देता है — पोल और «Arena Adventures» — और दोनों की रकम नहीं बताती। यहाँ का 5 वह है जो एक दिन में मिलते देखा गया है; किसी दिन ज़्यादा मिले तो यह पंक्ति वही दिखाएगी। साइट पर इसका काउंटर कहीं नहीं है, इसलिए यह आपके ही ARP रजिस्टर से पढ़ी जाती है, आज पर फ़िल्टर करके। यह सिर्फ़ सोमवार से शुक्रवार तक देता है: सप्ताहांत में यह पंक्ति चुप रहती है, बजाय ऐसा कुछ माँगने के जो किया ही नहीं जा सकता।',
            store: 'बैटल स्टोर', storePack: '{f} में {a} ARP', storeShort: '{n} टोकन कम हैं', qPass: 'बैटल पास', passNone: 'शुरू नहीं किया', passClosed: 'सीज़न खत्म', passClaim: '{n} लेना बाकी',
            tipPassStep: 'पड़ाव {n} / {t}: इसके लिए चाहिए {c} ARP में से आपके पास {v} हैं।', tipPassLeft: 'पूरा पास पूरा करने के लिए {f} ARP और चाहिए।', passEnds: 'बैटल पास: {v}', storeEnds: 'बैटल स्टोर: {v}', tipPassEnds: 'बैटल पास कब खत्म होता है। तब तक ARP उसके पड़ावों में गिना जाता है। टोकन उस समय नहीं मिटते: तभी बैटल स्टोर कुछ दिनों के लिए खुलता है।', tipStoreEnds: 'बैटल स्टोर कब बंद होता है: जो टोकन खर्च नहीं हुए, वे तब मिटा दिए जाते हैं।', tipStoreHave: 'आपके पास {n} टोकन हैं।', avistore: 'बैटल स्टोर बंद हो रहा है और आपके टोकन बचे हैं', storeAll: 'सभी खरीदे', storeSpent: 'टोकन खर्च हो गए', storeNone: 'किसी पैक के लिए काफ़ी नहीं', tipStoreNoMore: 'पास खत्म हो चुका है, इसलिए अब और टोकन नहीं मिलेंगे: जो आपके पास हैं, बस वही हैं।', tipRemindStore: 'बैटल स्टोर खुलते ही आपको बता देगा, हर उस पेज पर जहाँ स्क्रिप्ट चलती है। चेतावनी बाकियों जैसी ही है: एक डायलॉग जिसे बंद करना पड़ता है, टैब पर 👽, और पैनल में एक पट्टी। यह गेम के लिए है: सीज़न 0 में सारे गेम सोलह मिनट से कम में खत्म हो गए थे। ARP पैक खत्म नहीं होते, और बचे टोकन के बारे में पैनल स्टोर बंद होने से पहले ही बता देता है। यह आपकी ओर से कुछ नहीं खरीदता। रद्द करने के लिए फिर से दबाएँ।', avistoreopen: 'बैटल स्टोर खुल गया है',
            evento: "कम्युनिटी इवेंट", evJoin: "शामिल नहीं हुए", evOwn: "गेम नहीं है", evMin: "{v}/{c} मिनट", evAll: "सभी माइलस्टोन", evEnds: "इवेंट: {v}", evNamed: "इवेंट: {n}", goEvento: "इवेंट पेज पर जाने के लिए इस पंक्ति पर क्लिक करें।", tipEv: "Steam के कम्युनिटी इवेंट खेले गए समय के बदले ARP देते हैं, माइलस्टोन के रूप में, जिनमें एक साथ दो शर्तें पूरी करनी होती हैं: पूरी कम्युनिटी का कुल घंटों तक पहुँचना, और आपका अपने घंटों तक पहुँचना। आपकी प्रगति मिनटों में दिखती है क्योंकि साइट घंटों में पूर्णांकित करती है — एक घंटे से कम पर वह 0 दिखाती है, जो बिलकुल न खेलने से अलग नहीं लगता।", tipEvJoin: "इवेंट चल रहा है और आप उसमें शामिल नहीं हैं। शामिल होना इवेंट पेज का एक बटन है, और जब तक आप उसे नहीं दबाते कुछ नहीं गिना जाता: शामिल होने से पहले खेला गया समय बेकार चला जाता है — यह मापा गया है, अनुमान नहीं। शामिल होना एकतरफ़ा है: बाहर निकलने का कोई बटन नहीं है।", tipEvOwn: "इवेंट को गेम चाहिए और साइट को नहीं लगता कि वह आपके पास है। अगर गेम Free to Play है तो यही अपेक्षित है: Steam केवल वही मुफ़्त गेम बताता है जिन्हें आपने सचमुच खेला हो, इसलिए उसे कुछ मिनट खोलें और बंद करें। इसके बाद साइट को समझने में एक घंटे तक लग सकता है। «गेम सिंक करें» बटन घंटे में एक बार तक सीमित है और अकेले यह इसे ठीक नहीं करता।",
            evOn: "चल रहा है",
            mEvento: "Steam के कम्युनिटी इवेंट खेले गए समय के बदले माइलस्टोन में भुगतान करते हैं, और हर माइलस्टोन के लिए पूरी कम्युनिटी को कुल घंटों तक पहुँचना होता है और आपको अपने घंटों तक। इवेंट पेज पर «शामिल हों» दबाने तक कुछ नहीं गिना जाता, और उससे पहले खेला गया समय बेकार चला जाता है — इसीलिए जब कोई इवेंट चल रहा हो और आप उसमें न हों तो पैनल चेतावनी देता है। अगर एक साथ कई इवेंट चल रहे हों, तो हर एक की अपनी लाइन होती है, सबसे पहले ख़त्म होने वाला सबसे ऊपर। जिस इवेंट में आप शामिल हैं उसके पेज पर, माइलस्टोन का कैरोसेल उस पर पहुँच जाता है जिस पर आप हैं —या, अगर आपके सारे पूरे हो चुके हैं, तो उस पहले पर जो कम्युनिटी के लिए अभी बाकी है—, उसे हाइलाइट करता है, और पेज नीचे उस तक स्क्रॉल होता है। जिस इवेंट में आप शामिल नहीं हैं, उसमें यह उस पहले माइलस्टोन पर जाता है जो कम्युनिटी के लिए अभी बाकी है, पर पेज नीचे नहीं जाता ताकि «शामिल हों» बटन सामने से न हटे।",
            tipPass: 'पास किसी भी स्रोत के ARP से, एक-एक पड़ाव करके आगे बढ़ता है, और सीज़न खुलने पर उसे हाथ से शुरू करना पड़ता है। बिना लिए पड़ाव सीज़न के अंत में मिल जाते हैं, पर बैटल टोकन बैटल स्टोर बंद होने पर — पास खत्म होने के कुछ दिन बाद — मिट जाते हैं: जल्दी उन्हीं की है।',
            tipStore: 'बैटल स्टोर टोकन के बदले तय दाम पर ARP पैक बेचता है, जो हर सीज़न में बदल सकते हैं (आख़िरी बार पढ़े गए: {p}), हर एक सिर्फ़ एक बार, और यह पंक्ति बताती है कि जो पैक आपने अभी नहीं खरीदे उन्हें मिलाकर आपके टोकन से अभी अधिकतम कितना ARP मिल सकता है। यह गेम और फ़्रैगमेंट भी बेचता है, पर सिर्फ़ ARP की कीमत तय है और वह खत्म नहीं होता: सीज़न 0 में पाँचों गेम स्टोर खुलने के सोलह मिनट बाद ही खत्म हो चुके थे। यह मायने रखता है क्योंकि स्टोर पास खत्म होने के बाद ही खुलता है, और कुछ ही दिनों के लिए — सीज़न 0 में सात —; उसके बंद होते ही बचे टोकन मिटा दिए जाते हैं: ये समय-सीमा वाले ARP हैं। इसे जानबूझकर पीला नहीं रखा गया: यह दिन-के-अंत की चेतावनी में कभी नहीं जुड़ता। स्टोर की अपनी चेतावनी है, बंद होने से छह घंटे पहले, अगर आपके टोकन बचे हों।',
            fold: 'पैनल समेटें', tipAcct: 'आपका बैलेंस, स्तर और लॉगिन की दो गिनतियाँ। 7 दिन की लगातार गिनती और 28 दिन का कैलेंडर एक ही संख्या नहीं हैं, और इनमें से कोई भी महीने की तारीख़ नहीं है: एक दिन चूकने पर लगातार गिनती टूट जाती है, जबकि कैलेंडर उन दिनों को गिनता है जिनमें आपने लॉगिन किया, चाहे वे कभी भी पड़ें। साइट ख़ुद यही कहती है — उसके इनाम कुल लॉगिन दिनों से चलते हैं, तारीख़ से नहीं। इसलिए आप लगातार दिन 1 पर हो सकते हैं और 8 दिन लॉगिन कर चुके हों। ये दोनों सिर्फ़ कंट्रोल सेंटर में हैं, बाकी पेजों पर थोड़ी देर बाद आते हैं।',
            tipAlert: 'तीन चेतावनियाँ: दिन खत्म होने से आधा घंटा पहले, अगर दिन का कुछ बाकी हो; Steam का हफ़्ता खत्म होने से छह घंटे पहले, अगर उनमें से कोई बाकी हो — वे खेलकर पूरी होती हैं, दबाकर नहीं; और नया दिन शुरू होने पर, शुरुआत के लिए — वह आपको जब भी आएँ तब स्वागत करती है, सिर्फ़ आधी रात को नहीं, और सिर्फ़ दिन के आखिरी आधे घंटे चुप रहती है, जब वह दूसरी के उलट बात कहती। हर एक टैब पर निशान लगाती है — शीर्षक पर और फ़ेविकॉन पर एक 👽 — और पैनल में एक पट्टी छोड़ जाती है; ये तब तक रहते हैं जब तक आप उन्हें देखा हुआ चिह्नित न करें। एक डायलॉग भी आता है जिसे बंद करना पड़ता है, पर पृष्ठभूमि वाले टैब में कभी नहीं: उन्हें ब्राउज़र बिना दिखाए निगल जाता है, इसलिए वह आपके लौटने का इंतज़ार करता है। आवाज़ नहीं है: ब्राउज़र इस साइट पर बजाने से मना करता है, स्क्रिप्ट की जानकारी में यह लिखा है। इस बॉक्स को बंद करके फिर चालू करने पर पहले से चिह्नित सब कुछ भूल जाता है, तो चेतावनियाँ लौट आती हैं। और एक और, सिर्फ़ सीज़न के अंत में: बैटल स्टोर बंद होने से छह घंटे पहले, अगर आपके टोकन बचे हों। और दो अच्छी ख़बर वाली, ताकि आपको पता रहे कि कब रुक सकते हैं: जब साइट पर समय की आज की सीमा पूरी हो, और Twitch की। यह वही सीमा है जो आज आपकी है, किसी आर्टिफ़ैक्ट से बढ़ी हो तब भी — Twitch की सिर्फ़ तब, जब साइट उसे पूरा बताए, 15 पर कभी नहीं — और सिर्फ़ तब, जब पैनल ने उसी दिन उसे सीमा से नीचे देखा हो। पृष्ठभूमि वाले टैब में यह सिर्फ़ तब दोबारा पढ़ता है जब इनमें से कोई काउंटर बढ़ रहा हो, उस समय पर जब उसे सीमा तक पहुँचना चाहिए, और जैसे ही वह रुकता है, पढ़ना बंद कर देता है।',
            tipLang: 'स्वचालित वही भाषा लेता है जो आपने Alienware Arena पर चुनी है।',
            tipNoData: 'दिन के काउंटर कंट्रोल सेंटर में रहते हैं। अनुरोध विफल हो तो पैनल यही कहता है, शून्य दिखाने के बजाय — वह «कुछ बाकी नहीं» जैसा पढ़ा जाता।',
            tipTag: 'इसकी कीमत {p} ARP है और आपके पास {b} हैं।',
            tipTagDisc: 'आपके आर्टिफ़ैक्ट की छूट के साथ इसकी कीमत {l} की जगह {p} ARP है, और आपके पास {b} हैं।',
            infoTitle: 'स्क्रिप्ट की जानकारी', infoName: 'नाम:', infoVersion: 'संस्करण:',
            infoAuthor: 'लेखक:', infoGitHub: 'GitHub:', infoDescription: 'विवरण:',
            infoPrivacy: 'निजता:', accept: 'ठीक है', info: 'जानकारी',
            infoDescriptionText: 'यह दिखाता है कि क्या खत्म हो रहा है और कब: साइट पर समय और Twitch 00:00 UTC पर रीसेट होते हैं, दैनिक क्वेस्ट एक बार की होती हैं और वापस नहीं आतीं, Steam वाली सोमवार से सोमवार चलती हैं, और कैंपेन कैलेंडर में कोई दिन बाकी हो सकता है। जब दो Steam क्वेस्ट हों और तय वाली का गेम चुनने वाली की सूची में दिखे, तो उसे चुनने से वही एक घंटा दोनों में गिना जाता है। और अगर वह कोई मुफ़्त गेम है जो आपके पास नहीं है, तो उसे Steam लाइब्रेरी में जोड़ना ही उसे उस सूची में लाने के लिए काफ़ी हो सकता है। Discord सिर्फ़ सोमवार से शुक्रवार तक देता है, इसलिए सप्ताहांत में वह पंक्ति माँगने के बजाय चुप रहती है, और उस पर क्लिक करने से «Arena Connect» चैनल खुलता है, जहाँ पोल में वोट किया जाता है। बैटल पास की पंक्ति बताती है कि मौजूदा पड़ाव में आप कितना आगे हैं, और एक घड़ी पास खत्म होने तक का समय गिनती है; इसके टोकन कुछ दिन बाद बैटल स्टोर बंद होने पर मिटते हैं, इसलिए पैनल बताता है कि आपके टोकन कितने ARP के हैं और टोकन बचे हों तो स्टोर बंद होने से छह घंटे पहले चेतावनी देता है। पैक हर सीज़न में बदल सकते हैं, इसलिए जब भी आप स्टोर पर जाते हैं, यह उन्हें स्टोर से ही पढ़ता है; और पास खत्म होते ही यह बताना बंद कर देता है कि कितने टोकन कम हैं, क्योंकि तब और टोकन नहीं मिलते। स्टोर के पेज पर, जब तक वह बंद है, वॉल्ट जैसी एक घंटी उसके खुलते ही आपको बता सकती है: वहाँ के गेम मिनटों में खत्म हो जाते हैं। हर पंक्ति अपनी टूलटिप में बताती है कि वह किस घड़ी से चलती है, और दो उलटी गिनती —दिन और Steam सप्ताह— अपने आप ताज़ा होती हैं। जो पंक्तियाँ कंट्रोल सेंटर में पूरी होती हैं, वे आपको सीधे उनके हिस्से पर ले जाती हैं और उसे हाइलाइट करती हैं, भले ही आप पहले से वहीं हों। किसी गिववे के पेज पर यह उसी गिववे के देश-और-स्तर वाले स्टॉक को पढ़ता है और कुछ दबाने से पहले बता देता है कि आपके लिए कुंजियाँ हैं या नहीं। Marketplace और वॉल्ट में यह हर कार्ड पर निशान लगाता है: आप ले सकते हैं, ऊँचा स्तर चाहिए, या खत्म। अगर आपने Marketplace की छूट वाला आर्टिफ़ैक्ट लगाया है, तो यह छूट वाली कीमत गिनता है, जो आप असल में चुकाते हैं। यह तीन बार सूचित भी कर सकता है — दिन खत्म होने से पहले, Steam का हफ़्ता खत्म होने से छह घंटे पहले, और नया दिन शुरू होने पर — एक डायलॉग से, जिसे बंद करना पड़ता है। और दो बार अच्छी ख़बर के साथ: जब साइट पर समय और Twitch की आज की सीमा पूरी हो — वही सीमा जो आज आपकी है, किसी आर्टिफ़ैक्ट से बढ़ी हो तब भी — ताकि आपको पता रहे कि अब रुक सकते हैं। आवाज़ नहीं है: इस साइट पर तीन तरीके आज़माए गए और ब्राउज़र हर बार रोक देता है, जबकि वही कोड दूसरी साइटों पर बजता है; पेज के भीतर से अब कुछ ठीक करने को नहीं बचा। डायलॉग, टैब पर 👽 का निशान और पैनल की पट्टी आप तक पहुँचते हैं, और इनमें से किसी को भी ऐसी अनुमति नहीं चाहिए जो हमारे पास नहीं है। यह हर 15 मिनट में खुद दोबारा पढ़ता है, और ⟳ बटन तुरंत सब कुछ फिर से पढ़ लेता है। यह सिर्फ़ पढ़ता है: कुछ नहीं लेता, बोली नहीं लगाता, किसी चीज़ में भाग नहीं लेता — क्योंकि वह सब कैप्चा से होकर जाता है।',
            infoPrivacyText: 'आपकी सेटिंग्स —भाषा, पैनल का कोना, चेतावनी— सिर्फ़ आपके ब्राउज़र में रहती हैं। स्क्रिप्ट उस पेज को पढ़ती है जिस पर आप हैं, और आपके ही सत्र से साइट से सिर्फ़ आपके अपने पेज मांगती है: कंट्रोल सेंटर, आपका ARP रजिस्टर, बैटल पास और उसका स्टोर, होम पेज और Steam इवेंट; पास सिम्युलेटर इसके अलावा आपके रजिस्टर के पिछले 28 दिन पढ़ता है, सिर्फ़ जब आप उसे खोलते हैं, और हर स्रोत का सिर्फ़ जोड़ रखता है। कोई तीसरा पक्ष नहीं, और स्क्रिप्ट के लेखक को कुछ नहीं भेजा जाता।',
        },
    };

    function t(key, vars) {
        let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
        if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
        return s;
    }

    // ------------------------------------------------------------------
    // Selectores
    // ------------------------------------------------------------------
    // Todo sale de atributos, ids o estructura. Nada se compara con el texto que
    // pinta el sitio: Weglot lo traduce a ocho idiomas y de forma inconsistente
    // —en la misma tabla conviven «Complete» sin traducir e «Incompleto»
    // traducido—, así que casar por texto es apostar a su humor.
    const SEL = {
        tosArp: '#control-center__tos-arp',
        tosMax: '#control-center__tos-max-arp',
        totalArp: '#control-center__total-arp',
        twitchArp: '#control-center__twitch-arp',
        twitchStatus: '#control-center__twitch-arp-status',
        questRow: '.card-table-row',
        questLink: 'a.quest-title[data-quest-id]',
        steamStatus: '[id^="control-center__steam-quest-status-"]',
        steamReward: '#control-center__steam-quest-reward-',
        calClaim: 'button.promotional-calendar__day-claim[data-id]',
        calDay: '.promotional-calendar__day',
        calDone: '.promotional-calendar__day-claimed',
        // El icono de la barra que ABRE el calendario. Está en todas las páginas
        // y su `aria-label` no cambia; lo que cambia con cada campaña es su
        // DIBUJO —hoy el de Intel, en otro volcado otro—, así que el panel no
        // puede llamarlo «el de Intel»: lo sitúa por dónde está.
        calTrigger: '.nav-item-promo',
        // La capa del sitio donde se abre el calendario, y su ✕ (ver overlayAbierto).
        overlay: '.overlay',
        overlayX: '#dismiss-overlay',
        // Las DOS rejillas de recompensa por inicio de sesión, que no son el
        // calendario de arriba y tampoco son la misma cosa entre sí (ver readRejilla).
        rachaDias: '#streak-days [data-day]',
        mesDias: '[id^="monthly-days-"] [data-day]',
        // Las fichas, en dos formas. La Temporada 0 las pintaba en UN `<strong>` con «0/135»
        // dentro; el Pase de aniversario (2026-09-30) en DOS —`token-count` con las tuyas y
        // `token-total` con el tope—, y con la forma vieja el script leía solo el «150», no
        // encontraba la barra y se quedaba sin fichas (ver readPass).
        passTokens: '.bp-header__token-total',
        passTokenCount: '.bp-header__token-count',
        // El enlace al pase EN CURSO: el botón «Ver todas las recompensas» del banner de la
        // portada, y solo ese. El menú lateral (`a.um-nav-link`), que sale en todo el Centro de
        // control, se queda atrás: el 2026-10-31, con la tercera temporada abierta en `/3`, seguía
        // apuntando al `/2`, incluso dentro de la propia página del `/3`. Y un selector por `href`
        // a secas (1.3.12) recogía también los enlaces que cualquiera pone en un post o un
        // comentario. `*=` y no `^=`: la portada de agosto lo traía con el dominio delante.
        passLink: 'a.bp-widget__rewards-btn[href*="/control-center/battle-pass/"]',
        passStarted: '.bp-header__started',
        // Con el pase COMPLETO el aviso de empezado desaparece y en su sitio sale este, con
        // «PASE DE BATALLA COMPLETADO»; sin contarlo, 1.3.10 decía «sin empezar» de un pase
        // terminado (dom-battle-pass-anniversary-completed-2026-10-16.html).
        passCompleted: '.bp-header__completed',
        passStart: '.bp-header__start-btn, .bp-widget__start-form, .bp-widget__recap--start',
        // La cabecera de acción de la página del pase. Empezado, trae `.bp-header__started` y
        // NINGÚN control —comprobado en los tres volcados que hay, de las dos temporadas—; sin
        // empezar, el botón «Iniciar» va ahí. Ver readPass.
        passAction: '.bp-header__action',
        passActionCtl: 'a, button, form',
        // Los hitos. Cada uno es un `.bp-marker` con su estado en `data-state` —`locked`,
        // `in_progress`, `unlockable`, `claimed`— y una ventana que trae el avance como «1/40» en
        // `.bp-popup__progress-text`. Lo pinta el servidor, así que llega igual con fetch. Solo
        // vale el del hito EN CURSO: en el Pase de aniversario los bloqueados también traen el
        // suyo («0/40»), y en la Temporada 0 no lo traían.
        passMarker: '.bp-marker[data-milestone-id]',
        passCurrent: '.bp-marker[data-state="in_progress"]',
        passStepText: '.bp-popup__progress-text',
        // El nombre del hito, que es lo ÚNICO que dice cuánto da un aumento de ARP: la Temporada de
        // la Paz los titula «25 ARP», «50 ARP Mega Boost», «15 ARP» (servidor, 2026-11-10). El de
        // aniversario los llamaba «ARP Boost» a secas y la cifra solo iba en la imagen. Ver arpDeHito.
        passStepTitle: '.bp-popup__title',
        // La cuenta atrás de la Tienda de Batalla. Es UNA y cambia de sentido: con el pase en
        // curso dice cuándo ABRE la tienda (a la misma hora que cierra el pase), y con el pase
        // cerrado, cuándo CIERRA, que es cuando se borran las fichas. Comprobado con los dos
        // volcados de agosto: 2026-08-25 01:00 antes y 2026-09-01 01:00 después.
        storeTimer: '#bp-store-timer[data-countdown]',
        // Un paquete de ARP ya comprado. Se compran UNA vez cada uno: tras comprar el de 200 en
        // agosto su tarjeta pasó a `--purchased`, con la insignia `--owned`, «COMPRADO» y el botón
        // de comprar cambiado por «Más información» (dom-battle-store-purchased-2026-08.html).
        storeBought: '.bp-store__card--purchased',
        storeArp: '.bp-store__default-arp-amount',
        // Cada tarjeta, y el formulario que lleva su nombre y su precio en atributos SIN traducir
        // («15 ARP Bundle», `data-product-cost="5"`). Es lo único común a los paquetes de las dos
        // formas: los tres de siempre pintan su ARP en `storeArp`, pero los de la Temporada de la
        // Paz (50, 25 y 15 ARP, visto el 2026-11-01) son una imagen y no lo traen. Comprado, el
        // formulario lleva `data-purchased="1"` (vacío si no) además de la clase de `storeBought`.
        storeCard: '.bp-store__card',
        storeCardForm: 'form[data-product-title]',
        storeBalance: '.bp-store__balance strong',
        // Lo que distingue la tienda ABIERTA de la cerrada sin leer un texto: abierta, cada artículo
        // que se puede comprar va dentro de su `<form action="/battle-store/purchase/N">`; cerrada no
        // hay ninguno (los cuatro volcados de la tienda, de las dos temporadas). El banner es donde se
        // cuelga la campana, como el de la Bóveda.
        storeBuyForm: 'form[action^="/battle-store/purchase/"]',
        storeBanner: '.token-store-banner',
        passClaimable: '[data-state="unlockable"]',
        passCountdown: '.bp-header__countdown[data-countdown], .bp-widget__countdown[data-countdown]',
        logRow: '.card-table-row',
        logDiscord: '.card-table-row i.fa-discord',
        logArp: '.col-lg-3',
        logDate: '.col-lg-2',
        // El nombre de la fuente en una fila resumen. Por `fetch` llega en inglés («Twitch Passive»,
        // «Game Prize»): Weglot traduce en el navegador, no en el servidor —comprobado el 2026-11-10
        // desde una sesión con el sitio en español—. Las filas de detalle cuelgan de `logDetails`.
        logName: '.col-lg-5',
        logDetails: '.card-table-row-details',
        giveawayActions: '#giveaway-actions',
        // --- Pagina de una quest de Steam ----------------------------------
        // El progreso vive SOLO en el `aria-valuenow` de esta barra: no hay un
        // `data-*` con los minutos ni una global que los traiga, al contrario que
        // en los eventos comunitarios (`data-playtime`). Y la barra es el gancho
        // de los DOS tipos de quest —«elige tu propio juego» y juego fijo—, que
        // convergen en el mismo marcado en cuanto arrancan. Asi que aqui no se
        // distingue el tipo: si hay barra, hay progreso que traducir.
        //
        // `.progress-steam-quest` sale en las cinco paginas de quest de los
        // volcados y en ninguna otra, asi que no puede confundirse con otra barra
        // del sitio —el Pase y los eventos usan las suyas—.
        questBar: '.progress-steam-quest .progress-bar[aria-valuenow]',
        // El tiempo exigido, en prosa traducida. No hay otra fuente (ver QT_HORAS).
        questDesc: '.quest-desc',
        // La senal de completada es la CLASE y no el texto, que lo traduce Weglot.
        questDone: '.alert.alert-steam',
        marketCard: '.product-card',
        // La rejilla que los filtros del Marketplace rehacen por AJAX (ver vigilarMarketplace).
        marketGrid: '#product-grid-container',
        vaultCard: '.gamevault-marketplace-product',
        // El contador de apertura del Game Vault. Es UNO para toda la seccion —vive en su
        // banner, no en las tarjetas— y es el unico sitio donde el sitio publica CUANDO abre:
        // `data-unlock-date` en ISO con zona horaria. El texto que pinta al lado («16 days 19
        // hours») no se lee: lo traduce Weglot y ademas viene redondeado.
        vaultTimer: '#game-vault-timer[data-unlock-date]',
        vaultBanner: '.gv-section-banner',
        // --- Eventos comunitarios de Steam ---------------------------------
        // El estado del usuario en un evento NO esta en ningun dato: se deduce de
        // QUE boton pinta el servidor, y son tres excluyentes. Verificado con los
        // cuatro volcados de la serie `dom-steam-community-event-live-*`.
        //
        //   #sync-button              -> el sitio no cree que tengas el juego
        //   .enter-event-btn          -> lo tienes y NO te has unido
        //   a[href^="steam://run/"]   -> ya estas dentro
        //
        // Ojo al medirlo: `.enter-event-btn` tambien aparece dentro del <script>
        // que le cuelga el manejador en LOS TRES estados, asi que solo vale
        // buscarlo con querySelector (que ve elementos) y nunca sobre el HTML en
        // crudo, que daria positivo siempre.
        evSync: '#sync-button',
        // Los DOS botones de entrar: el normal y el de acceso anticipado. El segundo existe en el
        // JS del sitio —tiene su propio manejador, que llama a `/start-early/`— pero no se ha
        // visto renderizado en ningun volcado, asi que va aqui como red y no como algo observado.
        // Sin el, un evento que solo ofreciera acceso anticipado no se rompia (cae a «en marcha»,
        // comprobado) pero tampoco decia que hubiera un boton que pulsar.
        evJoinBtn: '.enter-event-btn, .enter-event-early-btn',
        evRun: 'a[href^="steam://run/"]',
        // Cada hito lleva su umbral personal en MINUTOS (`data-playtime`) aunque
        // la interfaz hable de horas.
        evMilestone: '.milestone-progress[data-milestone][data-playtime]',
        // El banner del evento en el Centro de control. No es una fila de la tabla
        // de misiones: es un <a> hermano de la tarjeta, y su unica marca estable es
        // la clase —el estado («EN VIVO») lo traduce Weglot y el color va en un
        // style inline—.
        evBanner: 'a[href^="/steam/community-event/"] .community-event-banner',
    };

    const WIDGET_ID = 'awa-arp-widget';
    const CACHE_KEY = 'awa-arp-daily';
    const PASS_KEY = 'awa-arp-pass';
    // El de la Temporada 0, y solo como último recurso: cada temporada tiene su número
    // —`/1` fue la Beta, `/2` el Pase de aniversario— y hasta 1.3.8 iba fijo aquí, así que con
    // la temporada nueva el panel seguía leyendo la cerrada. La URL buena se aprende del sitio
    // (ver urlPase) y se guarda en PASS_URL_KEY.
    const PASS_URL = '/control-center/battle-pass/1';
    const PASS_URL_KEY = 'awa-arp-pase-url';
    const HOME_URL = '/';
    // El indice de eventos comunitarios. Se lee UNA VEZ AL DIA, como el pase, y por
    // la misma razon: su dato cambia despacio (un evento dura una o dos semanas) y
    // cada peticion de mas es una peticion de mas en todas las paginas del sitio.
    const EVENTS_URL = '/steam/events';
    const EVENT_KEY = 'awa-arp-evento';
    // El evento guarda DOS cosas con relojes distintos, y meterlas en el mismo fue un error de
    // la 1.3.0: se calco la cache del pase, que cambia una vez al dia, pero los MINUTOS del
    // evento cambian mientras juegas. Resultado: en la pagina del evento el dato salia del
    // documento y era fresco, y en CUALQUIER OTRA la fila se quedaba congelada hasta el ⟳ o
    // hasta las 00:00 UTC.
    //
    //   - QUE evento esta vivo y entre que fechas -> sigue siendo diario, eso si cambia despacio.
    //   - TU estado dentro de el -> este TTL, acorde a que AWA acredita «dentro de la hora».
    //
    // Y ademas sale mas barato: cuando solo caduca el estado se pide UNA pagina, no dos.
    const EVENT_TTL_MS = 20 * 60 * 1000;
    const STORE_URL = '/battle-store';
    // El destino del aviso de la boveda. Mismo trato que el pase o la tienda: el
    // panel dice QUE pasa y ademas te deja a un clic de DONDE se hace.
    const VAULT_URL = '/marketplace/game-vault';
    // La Tienda de Batalla cambia fichas por ARP a precio fijo, y las fichas se
    // BORRAN al cerrar la temporada: es la única fuente con fecha límite que el
    // panel no decía, y la mayor del historial (200 ARP, §14.5).
    //
    // Los paquetes CAMBIAN de una temporada a otra: la Temporada 0 y la de aniversario vendían
    // tres (100, 200 y 500 ARP) y la de la Paz añade tres pequeños —50 ARP por 15 fichas, 25 por
    // 10 y 15 por 5—. Así que se leen de la tienda cada vez que se pasa por ella (ver leerTienda)
    // y se guardan en STORE_PACKS_KEY; esta lista es solo el respaldo para quien aún no la ha
    // visitado, y es la de la última temporada vista. No se pide la tienda para leerlos porque la
    // línea tiene que funcionar en CUALQUIER página y abrirla sería una petición más (regla de
    // §14.7); con el pase cerrado sí se pide, y entonces se refrescan solos.
    //
    // Ojo con el paquete de 15: su descripción dice «Get 10 ARP instantly» mientras el nombre y la
    // imagen dicen 15. Se cuenta por el nombre, que es lo que se ve en la tarjeta.
    //
    // Y NO es lo único que vende: también juegos, fragmentos y artefactos (en la Temporada 0, dos
    // artefactos a 100 fichas y cinco juegos a 45; en la de aniversario, 10 fragmentos por 20 y
    // veintidós juegos a 100). Solo se cuentan los paquetes de ARP porque son lo único con valor
    // fijo y que no se agota: los cinco juegos de la Temporada 0 ya estaban agotados a los dieciséis
    // minutos de abrir la tienda (dom-battle-store-open-2026-08.html, 01:16 UTC).
    //
    // Cada paquete se compra una sola vez (ver SEL.storeBought), así que lo que valen las fichas es
    // la mejor COMBINACIÓN de los que queden, no el mejor paquete suelto: con 135 fichas son 700 ARP
    // (90 + 45), no 500. Ver mejorCompra.
    const STORE_PACKS = [{ fichas: 90, arp: 500 }, { fichas: 45, arp: 200 }, { fichas: 25, arp: 100 },
        { fichas: 15, arp: 50 }, { fichas: 10, arp: 25 }, { fichas: 5, arp: 15 }];
    const STORE_PACKS_KEY = 'awa-arp-tienda-paquetes';
    const CC_URL = '/control-center';
    // El servidor de Discord de Alienware, DIRECTO y no por su invitación.
    //
    // Los 47 enlaces de Discord que hay en los volcados son todos la invitación
    // (`discord.gg/Alienware`), y esa tiene la ventaja de servir para las dos
    // cosas —pantalla de invitación a quien no es miembro, servidor a quien sí—.
    // Se descartó igualmente: al servidor de Alienware se llega hasta buscándolo,
    // así que la invitación no aporta nada a quien ya usa este panel, y el
    // enlace directo abre la app de Discord en el servidor en vez de pasar por
    // una página intermedia.
    //
    // El id del gremio NO está en ninguna página de AWA. Se resolvió el
    // 2026-08-28 contra la propia API de Discord —`/api/v10/invites/Alienware`,
    // que devuelve `guild.id`, `guild.name: "Alienware"` y `vanity_url_code:
    // "alienware"`— y se deja escrito aquí para no volver a preguntarlo: es una
    // constante del servidor, no cambia.
    //
    // La contrapartida, y por eso el tooltip lo dice: un enlace directo NO deja
    // entrar a quien no sea miembro todavía.
    //
    // Y no va al servidor a secas, va al CANAL «Arena Connect» —el segundo id—,
    // que es donde se vota en las encuestas que pagan el ARP de esta línea
    // (usuario, 2026-08-30). Llevar al servidor dejaba al usuario en el canal
    // que Discord decidiera, normalmente el último que hubiera mirado, y desde
    // ahí todavía había que encontrar el sitio. Una línea que dice DÓNDE se
    // cumple y te deja a un canal de distancia hace la mitad del trabajo.
    //
    // El id del canal no está en ninguna página de AWA, igual que el del gremio:
    // lo aportó el usuario y se deja escrito aquí para no volver a preguntarlo.
    const DISCORD_URL = 'https://discord.com/channels/97149047281827840/1069815226045833296';
    const POS_KEY = 'awa-arp-pos';
    const FOLD_KEY = 'awa-arp-folded';
    const ALERT_KEY = 'awa-arp-alert';
    // Las tres marcas de «ya lo viste» llevan nombres NUEVOS a propósito. Antes
    // se llamaban `awa-arp-alert-done` / `-dawn` / `-week` y significaban «ya
    // sonó»: se escribían al sonar. Ahora significan lo contrario —solo las pone
    // marcar la banda— y tienen exactamente la misma forma, así que una marca
    // vieja del mismo día se leería como «ya la viste» y el aviso se quedaría
    // callado el resto de la jornada. No hay forma de distinguirlas por dentro;
    // sí de no usar el mismo cajón. Las viejas se borran al arrancar.
    const VISTO_DIA_KEY = 'awa-arp-visto-dia';
    const VISTO_DAWN_KEY = 'awa-arp-visto-amanecer';
    const VISTO_SEMANA_KEY = 'awa-arp-visto-semana';
    // El aviso de la tienda guarda la fecha de cierre que ya viste, no un día: es un aviso por
    // temporada, y la siguiente traerá otra fecha.
    const VISTO_TIENDA_KEY = 'awa-arp-visto-tienda';
    // Los dos avisos de tope —tiempo en el sitio y Twitch— guardan el día del sitio, como el
    // de fin de día: son uno por contador y por jornada.
    const VISTO_TOPE_TOS_KEY = 'awa-arp-visto-tope-sitio';
    const VISTO_TOPE_TWITCH_KEY = 'awa-arp-visto-tope-twitch';
    // Cómo van hoy esos dos contadores, lectura a lectura: si se vieron por debajo del tope,
    // el último valor, cuándo subieron por última vez y a qué ritmo (ver anotarCarrera).
    const CARRERA_KEY = 'awa-arp-carrera';
    const CLAVES_VIEJAS = ['awa-arp-alert-done', 'awa-arp-alert-dawn', 'awa-arp-alert-week'];
    // La campana del Game Vault. Guarda el INSTANTE de apertura, no un booleano: asi
    // el aviso lo decide el reloj y no hace falta recordar aparte cuando tocaba. Un
    // solo valor y no una lista por subasta, porque `data-unlock-date` es UNO para
    // toda la seccion — cuando abre, abren todas. No es una marca de «visto» como las
    // tres de arriba: esas las pone el usuario al marcar, y esta se BORRA al marcar.
    const VAULT_ALERT_KEY = 'awa-arp-vault-aviso';
    // La campana de la Tienda de Batalla, calcada de la del Game Vault y por lo mismo: lo que se
    // agota por orden de llegada son los juegos, que en la Temporada 0 ya no quedaban a los
    // dieciséis minutos de abrir. Guarda el instante de apertura.
    const STORE_ALERT_KEY = 'awa-arp-tienda-aviso';
    // Publicado por el propio sitio en `/faq-contact` («You can earn a total of 15
    // ARP a day») y en `/whatisarena` («up to 15 ARPs… every day»). Hasta el
    // 2026-08-25 esto iba comentado —y dicho en el tooltip— como «observado, no
    // publicado», que era falso: nadie había leído la FAQ.
    //
    // El RITMO no lo publica, y por eso los tooltips lo dan como «lo medido en
    // septiembre de 2026». Sale de `/twitch/extensions/track`, que la extensión de
    // Twitch llama cada minuto: `extraInfo.points` es 0.4 por minuto en Colmena y Nexus
    // —los que el Centro de control rotula «al doble de la velocidad normal»— y 0.2 en
    // Socios (`kalamazi_247`, 2026-09-30). Cuadra con los volcados: 15 a los 38 min y
    // 15+1 a los 40. Y no hace falta Hive ni Nexus: Socios también paga, y la FAQ habla
    // de «los canales de Twitch participantes». El extra de un artefacto sale del mismo
    // contador y al mismo ritmo, después de los 15.
    // `track` trae además el tope real (`userMaxArp`), pero el script NO lo llama: es el
    // latido que acredita los minutos, y llamarlo sería ganar ARP sin ver el directo.
    const TWITCH_CAP = 15;
    // Discord es la ÚNICA fuente cuyo importe el sitio no publica: la FAQ dice
    // «earn daily ARP from Discord Adventures» y `/whatisarena` habla de votar en
    // encuestas Y de las Adventures, o sea DOS actividades, sin cifra para
    // ninguna. Así que 5 no es un techo demostrado, es lo más que se ha visto
    // pagar en un día. Por eso la línea usa `Math.max` con lo cobrado: si algún
    // día pasa de 5, el panel enseña la cifra real en vez de fingir un tope.
    const DISCORD_CAP = 5;
    const LOG_KEY = 'awa-arp-log';
    // Tres avisos, y cada uno con su reloj. Los dos primeros son «date prisa» y el
    // tercero es «empieza de cero»:
    //
    //   1. Media hora antes de que acabe el DÍA, si queda algo del día por hacer.
    //   2. SEIS horas antes de que acabe la semana de Steam, si queda alguna sin
    //      hacer. Seis y no treinta minutos porque esas no se despachan pulsando:
    //      hay que jugar, y el sitio además tarda hasta una hora en enterarse.
    //   3. Al empezar el día nuevo, para arrancar con las tareas nuevas.
    //
    // Cada uno lleva su propia marca de «ya sonó», y las tres viven en
    // localStorage para que con tres pestañas abiertas suene una vez, no tres.
    // Y cada uno INSISTE mientras su ventana esté abierta y no lo hayas marcado
    // como visto. Un aviso que suena una vez y se calla es un aviso que te
    // pierdes si estabas en otra cosa; y el sitio no perdona: lo que caduca,
    // caduca. Las marcas de abajo NO significan «ya sonó», significan «ya lo
    // viste»: se escriben cuando pulsas la banda, no cuando suena.
    //
    // Los intervalos van por el tamaño de su ventana: media hora admite recordar
    // cada cinco minutos —seis veces como mucho—, pero seis horas a ese ritmo
    // serían setenta y dos, que es acoso. La de Steam recuerda cada media hora.
    const ALERT_MINUTES = 30;
    const ALERT_WEEK_HOURS = 6;
    const ALERT_REPEAT_MS = 5 * 60 * 1000;
    const ALERT_REPEAT_WEEK_MS = 30 * 60 * 1000;
    // Un contador que lleva media hora sin subir se da por parado, y con él se acaban las
    // lecturas con la pestaña de fondo (ver cadenciaCarrera). Twitch paga un punto cada 2,5 o
    // 5 minutos mientras se ve, así que media hora quieto es que se dejó de ver. Del tiempo
    // en el sitio no se sabe el ritmo: si paga más despacio, el aviso no se pierde, llega al
    // volver a la pestaña.
    const CARRERA_PARADA_MS = 30 * 60 * 1000;
    CLAVES_VIEJAS.forEach((k) => { if (recall(k) !== null) store(k, null); });
    // El aviso que ya sonó y AÚN NO SE HA VISTO. Sobrevive a cambiar de página,
    // porque un aviso que se borra solo al volver a la pestaña no es un aviso: es
    // un sonido que te perdiste. Se va cuando lo marcas como visto, o cuando pasa
    // su propia hora —si el día ya acabó, avisar de él no tiene sentido—.
    const AVISO_KEY = 'awa-arp-aviso';
    // El panel se relee solo. Los datos que enseña cambian mientras navegas —una
    // quest cobrada, ARP de Twitch, la encuesta de Discord— y una pestaña abierta
    // toda la tarde enseñaría el estado de cuando cargó.
    const REFRESH_MS = 15 * 60 * 1000;
    const ALERT_REFRESH_MS = 5 * 60 * 1000;
    // Marca compartida por TODAS las pestañas del navegador: la hora del último
    // refresco lo haya hecho quien lo haya hecho. Sin ella, tres pestañas
    // abiertas piden tres veces lo mismo.
    const REFRESH_KEY = 'awa-arp-refresh';
    const POSITIONS = ['tr', 'br', 'bl', 'tl'];

    // ------------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------------
    // Ni «es» ni «br» son etiquetas BCP47 servibles tal cual: la primera deja el
    // formato a merced del navegador y la segunda no existe. Se traducen una vez
    // aquí y valen para los números y para la edad del dato.
    let LOCALE = LANG === 'es' ? 'es-ES' : LANG === 'br' ? 'pt-BR' : LANG;
    let nf = new Intl.NumberFormat(LOCALE);

    function aplicarIdioma(codigo) {
        LANG = codigo;
        LOCALE = LANG === 'es' ? 'es-ES' : LANG === 'br' ? 'pt-BR' : LANG;
        nf = new Intl.NumberFormat(LOCALE);
    }

    // Cuándo se leyeron los datos que hay pintados. Vive fuera del panel porque
    // lo escribe quien lee y lo pinta quien dibuja.
    let _leidoEn = 0;
    // Y cuándo se INTENTÓ por última vez, que no es lo mismo: sin esta segunda
    // marca, una racha sin red dejaría el reloj reintentando cada 30 segundos.
    let _intentoEn = 0;

    // Una relectura solo puede AÑADIR. Un campo en `null` no significa «no hay»,
    // significa «no lo pude leer», y copiarlo tal cual hace que ACTUALIZAR BORRE
    // líneas del panel: pulsar ⟳ dejaba fuera «Tiempo en el sitio» y «Twitch»
    // porque la respuesta del servidor traía esos contadores vacíos, y el panel
    // pasaba a saber MENOS que antes de pulsar. Así que cada campo que llegue
    // vacío conserva el valor anterior.
    function fusionar(viejo, nuevo) {
        if (!nuevo) return viejo;
        if (!viejo) return nuevo;
        const out = {};
        Object.keys(viejo).forEach((k) => { out[k] = viejo[k]; });
        Object.keys(nuevo).forEach((k) => {
            if (nuevo[k] !== null && nuevo[k] !== undefined) out[k] = nuevo[k];
        });
        return out;
    }

    // El botón de actualizar, que además ES el reloj del dato. Vive aquí porque
    // lo crea el panel y lo repintan tanto el render como el tic.
    let _txtEdad = null;
    // La sub-línea de la cuenta —nivel, racha, mes—. Se repinta con cada dato que
    // llega, y no se pinta una sola vez al construir el panel: la racha y el mes
    // solo están en el Centro de control, así que en cualquier otra página llegan
    // DESPUÉS, con el fetch. Pintarla una vez la dejaba sin ellos para siempre.
    let _txtSub = null;
    // El saldo, por lo mismo: se pintaba una sola vez con la global de la página, y en una
    // pestaña abierta toda la tarde el panel decía «hace 1 minuto» con el saldo de cuando cargó.
    let _txtArp = null;

    // Nivel · Racha 1/7 · Mes 8/28. Las dos cuentas van juntas porque juntas
    // dicen algo que por separado no: que la racha se rompe y el mes no.
    function pintarSub(acc, daily) {
        // El saldo de la lectura del Centro de control SOLO si no es anterior a la carga de esta
        // página: uno de la caché puede ser de hace cinco minutos, y la global de la página que
        // acabas de abrir ya trae el que dejó una compra hecha entre medias. El empate es la
        // misma página leída dos veces —o un fetch que vuelve en el mismo milisegundo—, y ahí
        // da igual cuál gane.
        if (_txtArp) {
            const saldo = daily && typeof daily.balance === 'number' && daily.at >= acc.at
                ? daily.balance : acc.balance;
            _txtArp.textContent = saldo === null ? '' : t('balance', { v: nf.format(saldo) });
        }
        if (!_txtSub) return;
        const bits = [];
        if (acc.tier !== null) bits.push(t('tier', { n: acc.tier }));
        const r = daily && daily.racha;
        if (r && r.dia !== null) bits.push(t('streakOf', { v: nf.format(r.dia), c: nf.format(r.total) }));
        else if (acc.streak !== null) bits.push(t('streak', { n: acc.streak }));
        const m = daily && daily.mes;
        if (m && m.dia !== null) bits.push(t('monthOf', { v: nf.format(m.dia), c: nf.format(m.total) }));
        _txtSub.textContent = bits.join(' · ');
    }

    function pintarEdad() {
        if (_txtEdad) _txtEdad.textContent = edadTexto();
    }

    // «hace 3 minutos», en el idioma del panel y sin una sola cadena nueva.
    function edadTexto() {
        if (!_leidoEn) return '';
        const s2 = Math.max(0, Math.round((Date.now() - _leidoEn) / 1000));
        try {
            const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' });
            return s2 < 60 ? rtf.format(-s2, 'second') : rtf.format(-Math.round(s2 / 60), 'minute');
        } catch (e) {
            return s2 < 60 ? '-' + s2 + 's' : '-' + Math.round(s2 / 60) + 'm';
        }
    }

    // Todo lo que inyectamos se marca como NO traducible. Sin esto, Weglot
    // retraduce el panel: con el sitio en español, «Tiempo en el sitio» salía como
    // «Tiempo de permanencia en el sitio» y «faltan 1» como «Queda 1». O sea que
    // el texto que se ve no es el que escribe el script —y con él se van las
    // cifras de las cadenas con {v}—. Las dos marcas son las que el propio AWA usa
    // en su switcher: `translate="no"` y `data-wg-notranslate`.
    function noTraducir(node) {
        node.setAttribute('translate', 'no');
        node.setAttribute('data-wg-notranslate', 'true');
        node.classList.add('notranslate');
        return node;
    }

    function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function store(key, value) {
        try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); }
        catch (e) { /* almacenamiento no disponible */ }
    }

    function recall(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function num(text) {
        if (text === null || text === undefined) return null;
        const m = String(text).replace(/[^\d.-]/g, '');
        if (m === '' || m === '-') return null;
        const v = Number(m);
        return Number.isFinite(v) ? v : null;
    }

    // El sitio empieza su día a las 00:00 UTC: lo dice su propio código, que
    // calcula la cookie del calendario con setUTCHours(0,0,0,0). Así que las dos
    // cuentas atrás se hacen en UTC, no con la hora local del navegador.
    function msToDailyReset(now) {
        const d = new Date(now.getTime());
        d.setUTCHours(24, 0, 0, 0);
        return d.getTime() - now.getTime();
    }

    // Las quests de Steam van de lunes a lunes: las dos tandas observadas
    // cubrían 17-24 y 24-31 de agosto, y la ficha de cada quest trae ese rango.
    function msToWeekReset(now) {
        const d = new Date(now.getTime());
        d.setUTCHours(0, 0, 0, 0);
        const dow = d.getUTCDay();                    // 0 domingo … 1 lunes
        const faltan = dow === 1 ? 7 : (8 - dow) % 7 || 7;
        d.setUTCDate(d.getUTCDate() + faltan);
        return d.getTime() - now.getTime();
    }

    function fmtCountdown(ms) {
        const s = Math.max(0, Math.floor(ms / 1000));
        const d = Math.floor(s / 86400);
        const h = Math.floor((s % 86400) / 3600);
        const m = Math.floor((s % 3600) / 60);
        if (d > 0) return d + 'd ' + h + 'h';
        return h > 0 ? h + 'h ' + String(m).padStart(2, '0') + 'm' : m + 'm';
    }

    // El instante exacto, escrito en el reloj DEL USUARIO. La cuenta atras dice
    // cuanto falta, que sirve para hacerse una idea; esto dice a que hora hay que
    // estar delante, que es otra cosa. El sitio solo publica la fecha en UTC
    // (`data-unlock-date`), y 18:00 UTC no son las 18:00 de nadie en particular.
    function fechaLocal(ms) {
        try {
            return new Intl.DateTimeFormat(LOCALE, { dateStyle: 'full', timeStyle: 'short' }).format(new Date(ms));
        } catch (e) {
            return new Date(ms).toLocaleString();
        }
    }

    // Cuando abre el Game Vault, en ms, o null si esta pagina no lo dice. Se lee
    // del banner de la seccion y no de la tarjeta: el dato es uno para todas.
    function vaultUnlockMs() {
        const nodo = document.querySelector(SEL.vaultTimer);
        const crudo = nodo && nodo.getAttribute('data-unlock-date');
        const ms = crudo ? Date.parse(crudo) : NaN;
        return Number.isFinite(ms) ? ms : null;
    }

    // -------- La campana del Game Vault --------
    // Armarla guarda el instante de apertura. A partir de ahi el aviso lo decide el
    // reloj del panel, que corre en TODAS las paginas del sitio: por eso avisa
    // estes donde estes y no hace falta volver a la Boveda a mirar.
    function vaultArmado() {
        const v = Number(recall(VAULT_ALERT_KEY));
        if (!Number.isFinite(v) || !v) return null;
        // Una semana despues de abrir ya no hay nada que recordar: se limpia sola en
        // vez de quedarse en el almacen para siempre.
        if (Date.now() - v > 7 * 24 * 60 * 60 * 1000) { store(VAULT_ALERT_KEY, null); return null; }
        return v;
    }

    function armarVault(ms) { store(VAULT_ALERT_KEY, String(ms)); }
    function desarmarVault() { store(VAULT_ALERT_KEY, null); }

    // El aviso de la boveda, si esta armada y la hora ya paso. Va aparte de
    // `avisosVivos` porque no depende de la casilla general: lo armo el usuario
    // pulsando ESTA campana, que es un permiso mas explicito que una casilla
    // marcada hace semanas. Y porque no necesita ningun dato leido: solo el reloj.
    function avisoVault(now) {
        const abre = vaultArmado();
        if (abre === null || now.getTime() < abre) return [];
        // La ventana es un dia desde que abre: pasado eso, recordarlo ya no ayuda.
        // Insiste cada media hora, como el de la semana de Steam.
        return [{ tipo: 'auction', etiquetas: [], hasta: abre + 24 * 60 * 60 * 1000,
            cada: ALERT_REPEAT_WEEK_MS }];
    }

    // -------- La campana de la Tienda de Batalla --------
    // La misma mecánica que la de la Bóveda (ver arriba), con su propia clave: son dos
    // recordatorios distintos y uno no puede desarmar el otro.
    function tiendaArmada() {
        const v = Number(recall(STORE_ALERT_KEY));
        if (!Number.isFinite(v) || !v) return null;
        if (Date.now() - v > 7 * 24 * 60 * 60 * 1000) { store(STORE_ALERT_KEY, null); return null; }
        return v;
    }

    function armarTienda(ms) { store(STORE_ALERT_KEY, String(ms)); }
    function desarmarTienda() { store(STORE_ALERT_KEY, null); }

    function avisoTienda(now) {
        const abre = tiendaArmada();
        if (abre === null || now.getTime() < abre) return [];
        return [{ tipo: 'storeopen', etiquetas: [], hasta: abre + 24 * 60 * 60 * 1000,
            cada: ALERT_REPEAT_WEEK_MS }];
    }

    // Cuándo abre la tienda, en ms, o null si esta página no lo dice o la tienda ya está abierta.
    // La cuenta atrás es una sola y cambia de sentido (ver SEL.storeTimer), así que solo vale como
    // apertura si NO hay formularios de compra; y por si un día la tienda abierta no ofreciera
    // nada que comprar, también se descarta si el pase guardado ya cerró.
    function tiendaAbreMs() {
        if (!yaEstoyEn(STORE_URL) || document.querySelector(SEL.storeBuyForm)) return null;
        const n = document.querySelector(SEL.storeTimer);
        const ms = n ? Date.parse(n.getAttribute('data-countdown')) : NaN;
        if (!Number.isFinite(ms) || ms <= Date.now()) return null;
        try {
            const p = JSON.parse(recall(PASS_KEY) || 'null');
            if (p && p.endsAt && p.endsAt <= Date.now()) return null;
        } catch (e) { /* caché ilegible: decide el formulario */ }
        return ms;
    }

    // El filtro del registro va en YYYY-MM-DD y por el día del SITIO, que es UTC.
    function utcDate(ms) {
        const d = new Date(ms);
        const dd = (n) => String(n).padStart(2, '0');
        return d.getUTCFullYear() + '-' + dd(d.getUTCMonth() + 1) + '-' + dd(d.getUTCDate());
    }

    function utcStamp(ms) {
        const d = new Date(ms);
        return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
    }

    // La encuesta de Discord solo se cobra de LUNES A VIERNES. Lo dijo el usuario
    // y lo confirman los registros que ya teníamos, contando por día del sitio:
    // vie 21, lun 24, mar 25 y jue 27 pagaron 5; sáb 22 y dom 23, nada.
    //
    // Va en UTC porque el día del sitio empieza a las 00:00 UTC y las fechas del
    // registro son ésas: preguntar por el día LOCAL adelantaría o atrasaría el
    // fin de semana hasta seis horas, justo en el borde donde importa.
    function finDeSemana(ms) {
        const d = new Date(ms).getUTCDay();
        return d === 0 || d === 6;
    }

    // ------------------------------------------------------------------
    // Estado del usuario
    // ------------------------------------------------------------------
    // Alienware Arena publica el estado como variables globales en un <script>
    // inline de todas las páginas. Con @grant none el script corre en el
    // contexto de la página y las ve directas; unsafeWindow queda de reserva.
    function pageWindow() {
        try { return (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window; }
        catch (e) { return window; }
    }

    function readAccount() {
        const w = pageWindow();
        const g = (k) => (k in w ? w[k] : undefined);
        const logins = g('consecutive_logins');
        return {
            logged: g('user_is_logged_in') === true,
            balance: typeof g('arp_balance') === 'number' ? g('arp_balance') : null,
            tier: typeof g('arp_tier') === 'number' ? g('arp_tier') : null,
            country: typeof g('user_country') === 'string' ? g('user_country') : null,
            streak: logins && typeof logins.count === 'number' ? logins.count : null,
            steamId: typeof g('steamId') === 'number' ? g('steamId') : null,
            // El descuento de un artefacto de Idioma (Mysterious Text: −1 %), como factor:
            // 0.99 con la carta equipada, 1 sin ella. Visto el 2026-09-25
            // (dom-marketplace-artifact-discount-2026-09-25.html).
            langDiscount: typeof g('artifactLangDiscount') === 'number' ? g('artifactLangDiscount') : 1,
            // Cuándo se leyeron estas globales, para saber si un saldo leído después las supera
            // (ver pintarSub).
            at: Date.now(),
        };
    }

    // ------------------------------------------------------------------
    // Lo que caduca, separado por reloj
    // ------------------------------------------------------------------
    // Las quests diarias y las de Steam se cuentan aparte a propósito: no
    // caducan igual. Juntarlas en un solo «faltan N» esconde justo lo que hay
    // que saber, que es cuándo se pierde cada cosa.
    // Los contadores del día NO están en el HTML del servidor: llegan VACÍOS y los
    // rellena un `<script>` inline al cargar la página. Comprobado el 2026-08-26
    // pidiendo `/control-center` desde la consola del navegador:
    //
    //     tos-arp=""   tos-max-arp="5"   twitch-arp=""   total-arp=""
    //
    // —solo el TOPE viene servido, porque es fijo—. Por eso desaparecían «Tiempo
    // en el sitio» y «Twitch» en cuanto el dato venía de un `fetch` en vez de la
    // página ya pintada, y por eso no se pudo reproducir con los volcados: los del
    // Centro de control se guardaron del DOM ya renderizado, con los huecos llenos.
    //
    // La fuente buena es el objeto que usa ese mismo script:
    //
    //     let dailyArpData = { timeOnSiteArp, timeOnSiteCap, dailyArp,
    //                          twitchData: { totalPoints, bonusPoints, underCap, … } };
    //
    // No es una global —vive dentro de un `$(function(){…})`—, así que se saca del
    // TEXTO del script; y así el mismo camino sirve para la página actual y para
    // una respuesta parseada. De paso, `underCap` sustituye a leer «Complete» del
    // estado de Twitch, que era texto traducido por Weglot: un booleano no tiene
    // idioma.
    function readDailyArp(doc) {
        const scripts = doc.querySelectorAll('script');
        for (let i = 0; i < scripts.length; i++) {
            const txt = scripts[i].textContent;
            if (!txt || txt.indexOf('dailyArpData') < 0) continue;
            // Perezoso hasta la primera llave de cierre seguida de `;`, que es el
            // final del objeto: dentro solo hay `} }` con un espacio en medio.
            const m = txt.match(/dailyArpData\s*=\s*(\{[\s\S]*?\})\s*;/);
            if (!m) continue;
            try { return JSON.parse(m[1]); } catch (e) { /* no era JSON válido */ }
        }
        return null;
    }

    function readDaily(doc) {
        const arp = readDailyArp(doc);
        const tos = doc.querySelector(SEL.tosArp);
        const twitch = doc.querySelector(SEL.twitchArp);
        const total = doc.querySelector(SEL.totalArp);
        if (!arp && !tos && !twitch && !total) return null;
        const tosMax = doc.querySelector(SEL.tosMax);
        const twitchSt = doc.querySelector(SEL.twitchStatus);

        // Diarias: una quest está sin hacer cuando su celda de recompensa llega
        // VACÍA. El texto del estado no vale ni para esto.
        let dPend = 0, dTot = 0;
        doc.querySelectorAll(SEL.questRow).forEach((row) => {
            if (!row.querySelector(SEL.questLink)) return;
            const cells = row.querySelectorAll('td');
            if (cells.length < 3) return;      // el listado de /quests no trae estado
            dTot++;
            if (cells[2].textContent.trim() === '') dPend++;
        });

        // Steam: la tabla usa otro mecanismo —la recompensa está en el DOM pero
        // oculta con visibility:hidden mientras no se gane—, así que se mira el
        // estilo de la celda y no su texto.
        let sPend = 0, sTot = 0;
        doc.querySelectorAll(SEL.steamStatus).forEach((cell) => {
            const id = cell.id.replace('control-center__steam-quest-status-', '');
            const reward = doc.querySelector(SEL.steamReward + id);
            sTot++;
            const oculta = reward && /visibility:\s*hidden/i.test(reward.getAttribute('style') || '');
            if (oculta) sPend++;
        });

        const tw = arp && arp.twitchData ? arp.twitchData : null;
        const numOr = (v, node) => (typeof v === 'number' ? v : num(node && node.textContent));
        const salida = {
            // El objeto manda; los spans quedan de respaldo por si algún día el
            // sitio vuelve a servirlos llenos y deja de traer el script.
            tos: numOr(arp && arp.timeOnSiteArp, tos),
            tosMax: numOr(arp && arp.timeOnSiteCap, tosMax),
            twitch: tw ? (tw.totalPoints || 0) + (tw.bonusPoints || 0) : num(twitch && twitch.textContent),
            // Lo que un artefacto Tech suma al tope (Scion of the Light: +1). Llega
            // APARTE de `totalPoints`, que sigue topado en 15, y solo cuando esos 15
            // ya están: con 15 cobrados y el bonus pendiente el sitio dice
            // `underCap: true` y `bonusPoints: 0`. Visto el 2026-09-25
            // (dom-control-center-twitch-scion-bonus-2026-09-25.html).
            twitchBonus: tw ? (tw.bonusPoints || 0) : 0,
            twitchDone: tw ? tw.underCap === false
                : !!(twitchSt && /complete/i.test(twitchSt.textContent) && !/incomplet/i.test(twitchSt.textContent)),
            // Si el sitio dijo algo FIABLE sobre el estado. Sin esto, «no terminado»
            // y «no lo sé» se leen igual, y solo en el segundo caso vale comparar con
            // 15. Solo cuenta el booleano: el texto del estado lo traduce Weglot
            // («Completo» no casa con /complete/), y darlo por dicho pintaba
            // «15/15+» con el día hecho en cuanto faltara `dailyArpData`.
            twitchKnown: !!tw,
            total: numOr(arp && arp.dailyArp, total),
            dailyPending: dTot ? dPend : null,
            dailyTotal: dTot || null,
            steamPending: sTot ? sPend : null,
            steamTotal: sTot || null,
            // Solo están en el Centro de control, y por eso viajan con el resto de
            // lo diario: `fetchDaily` ya pide esa página, así que salen gratis.
            racha: readRejilla(doc, SEL.rachaDias, 'consecutive_logins'),
            mes: readRejilla(doc, SEL.mesDias, 'monthly_logins'),
            // El saldo viaja con lo diario por lo mismo: es la global `var arp_balance = N;` del
            // bloque que el servidor pone en TODAS las páginas —está en el view-source de la
            // portada (dom-homepage-src-2026-08.html), no lo escribe el JS—, así que llega en la
            // respuesta del Centro de control que ya se pide.
            balance: leerGlobalNum(doc, 'arp_balance'),
            at: Date.now(),
        };

        // Diagnóstico. Nació sin saber por qué el panel se quedaba a veces sin
        // «Tiempo en el sitio» ni «Twitch» con las quests bien contadas, y la causa
        // ya se encontró: esos dos contadores los escribe el JS del sitio a partir
        // de `dailyArpData`, así que en una respuesta de `/control-center` leída con
        // DOMParser —que no ejecuta scripts— los elementos están y llegan VACÍOS.
        //
        // El aviso se queda igualmente, y no por inercia: separa «el elemento NO
        // ESTÁ» de «está y viene vacío», que son un cambio de maquetación y un
        // cambio de origen del dato, dos averías distintas con dos arreglos
        // distintos. Es la red por si el sitio deja de traer `dailyArpData`.
        // No cambia nada de lo que hace el script; solo deja el rastro en consola.
        if (salida.tos === null && salida.twitch === null) {
            const estado = (n) => (n ? JSON.stringify(String(n.textContent).slice(0, 20)) : 'AUSENTE');
            try {
                console.warn('[AWA-ARP] leído sin los contadores del día:', {
                    doc: doc === document ? 'la página actual' : 'respuesta de /control-center',
                    titulo: doc.title,
                    tos: estado(tos), tosMax: estado(tosMax),
                    twitch: estado(twitch), total: estado(total),
                    quests: dTot, steam: sTot,
                });
            } catch (e) { /* sin consola */ }
        }
        return salida;
    }

    function cacheOk(data, now) {
        if (!data || typeof data.at !== 'number') return false;
        // Cinco minutos, y en cualquier caso muere al cambiar el día del sitio:
        // un dato de ayer no vale ni aunque sea reciente.
        if (now.getTime() - data.at > 5 * 60 * 1000) return false;
        return utcStamp(data.at) === utcStamp(now.getTime());
    }

    function readCache(now) {
        try {
            const raw = recall(CACHE_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            return cacheOk(data, now) ? data : null;
        } catch (e) { return null; }
    }

    // Una respuesta que no es NUESTRA no se parsea.
    //
    // Si la sesión caduca a mitad de navegación, el sitio contesta al fetch con
    // una página de invitado; y un redirect que cruce de origen viaja SIN la
    // cookie, porque `credentials: 'same-origin'` no la manda fuera del origen
    // —aunque el sitio la comparta entre sus subdominios—. Lo que vuelve entonces
    // no es un error: es la página de un desconocido, con los contadores
    // personales vacíos y las quests en su estado genérico. Parsearla no rompe
    // nada, y eso es lo malo: rellena el panel con datos de nadie.
    //
    // Se comprueban las dos cosas por separado porque fallan por separado: el
    // ORIGEN final de la respuesta (`res.url`, que ya trae el redirect resuelto) y
    // el marcador de sesión que el propio sitio escribe en todas sus páginas.
    function nuestra(res, html) {
        try {
            if (new URL(res.url, location.href).origin !== location.origin) return false;
        } catch (e) { /* sin URL fiable, decide el marcador */ }
        return /user_is_logged_in\s*=\s*true/.test(html);
    }

    function pedir(url) {
        return fetch(url, { credentials: 'same-origin' }).then((r) => {
            if (!r.ok) return Promise.reject(new Error('HTTP ' + r.status));
            return r.text().then((html) => (nuestra(r, html)
                ? html
                : Promise.reject(new Error('respuesta sin nuestra sesión'))));
        });
    }

    function fetchDaily() {
        return pedir(CC_URL)
            .then((html) => {
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const data = readDaily(doc);
                if (data) store(CACHE_KEY, JSON.stringify(data));
                return data;
            });
    }

    // `forzar` salta el documento Y la caché. Es lo que hace que el botón de
    // actualizar sirva de algo: leer el DOM de la página en la que estás devuelve
    // el dato de cuando cargó, que es justo el que el usuario quiere renovar.
    function getDaily(forzar) {
        if (!forzar) {
            const now = new Date();
            const here = readDaily(document);
            if (here) { store(CACHE_KEY, JSON.stringify(here)); return Promise.resolve(here); }
            const cached = readCache(now);
            if (cached) return Promise.resolve(cached);
        }
        return fetchDaily().catch(() => null);
    }

    // ------------------------------------------------------------------
    // Discord: la encuesta, leída del registro de ARP
    // ------------------------------------------------------------------
    // Es la única fuente diaria SIN contador en el Centro de control, así que su
    // estado sale del registro (`/account/arp-log`). Se identifica por el ICONO
    // —`fab fa-discord`— y no por el nombre: Weglot lo traduce como «Encuesta en
    // Discordia».
    //
    // La fecha de cada fila se comprueba AQUÍ, y no se delega en el filtro del
    // servidor. El primer intento pedía `from=HOY&to=HOY` y el panel se quedaba
    // clavado en 0 de 5 con la encuesta ya contestada: el propio sitio, cuando
    // rellena su formulario, pone `to` en MAÑANA y no en hoy, así que un `to`
    // igual a hoy deja fuera justo el día que se quiere leer. Se pide el mismo
    // rango que usa él —hoy a mañana— y se descarta fila a fila lo que no sea de
    // hoy, de modo que el resultado es correcto aunque el servidor devuelva un
    // rango más ancho o cambie de criterio.
    //
    // El `max` sí importa: las filas del registro son CRÉDITOS, no días, y solo
    // Twitch pone quince en una jornada, así que con el tope de 20 del sitio el
    // día de hoy se podría cortar por la mitad.
    //
    // Las filas de detalle repiten el icono, pero cuelgan de `.card-table-row-details`
    // —otra clase—, así que `closest()` no las toma por filas y no se cuentan dos veces.
    function readLog(doc, hoy) {
        let discord = 0;
        let iconos = 0;
        const fechas = [];
        doc.querySelectorAll(SEL.logDiscord).forEach((icono) => {
            iconos++;
            const fila = icono.closest(SEL.logRow);
            if (!fila) return;
            const fecha = fila.querySelector(SEL.logDate);
            const f = fecha ? fecha.textContent.trim() : '';
            fechas.push(f || '(sin fecha)');
            if (f !== hoy) return;
            const celdas = fila.querySelectorAll(SEL.logArp);
            const v = celdas.length ? num(celdas[0].textContent) : null;
            if (v !== null) discord += v;
        });
        // Un cero aquí tiene TRES causas distintas y desde fuera se ven iguales:
        // que la respuesta no sea el registro, que no haya filas de Discord, o que
        // las haya con otra fecha. Sin separarlas no se puede arreglar nada —fue
        // exactamente lo que pasó con los contadores del día (§14.8)—.
        if (!discord) {
            try {
                console.warn('[AWA-ARP] registro leído sin ARP de Discord para hoy:', {
                    hoy: hoy,
                    titulo: doc.title,
                    filas: doc.querySelectorAll(SEL.logRow).length,
                    iconosDiscord: iconos,
                    fechasDeEsosIconos: fechas.slice(0, 8),
                });
            } catch (e) { /* sin consola */ }
        }
        return { discord: discord, at: Date.now() };
    }

    // `forzar` lo piden el reloj y el ⟳; `aMano`, solo el ⟳ (ver pintar).
    function getDiscord(forzar, aMano) {
        const now = new Date();
        try {
            const guardado = JSON.parse(recall(LOG_KEY) || 'null');
            const deHoy = !!guardado && utcStamp(guardado.at) === utcStamp(now.getTime());
            // Una vez cobrada, la cifra ya no cambia hoy: se guarda para el resto
            // del día. Y el fin de semana, sin nada cobrado, tampoco: no hay
            // encuesta (ver finDeSemana). Eso vale también para el reloj, que hasta
            // ahora la forzaba cada cuarto de hora igual; solo el ⟳ vuelve a mirar,
            // por si algún sábado pagara.
            if (!aMano && deHoy && (guardado.discord >= DISCORD_CAP
                || (finDeSemana(now.getTime()) && !guardado.discord))) {
                return Promise.resolve(guardado);
            }
            // Mientras esté a cero se recomprueba cada cinco minutos.
            if (!forzar && deHoy && now.getTime() - guardado.at < 5 * 60 * 1000) {
                return Promise.resolve(guardado);
            }
        } catch (e) { /* caché ilegible */ }
        const hoy = utcDate(now.getTime());
        const manana = utcDate(now.getTime() + 24 * 60 * 60 * 1000);
        return pedir('/account/arp-log?from=' + hoy + '&to=' + manana + '&max=100')
            .then((html) => {
                const data = readLog(new DOMParser().parseFromString(html, 'text/html'), hoy);
                store(LOG_KEY, JSON.stringify(data));
                return data;
            })
            // Una petición caída aquí es INVISIBLE: `fusionar` conserva el 0 de
            // antes y la línea sigue diciendo «0/5» sin que nada delate que ni
            // siquiera se pudo preguntar.
            .catch((e) => {
                try { console.warn('[AWA-ARP] no se pudo leer el registro de ARP:', e && e.message); }
                catch (e2) { /* sin consola */ }
                return null;
            });
    }

    // Lo que otra pestaña dejó en las cachés. A diferencia de `readCache`, aquí NO
    // se aplica el TTL de cinco minutos: el dato es el que acaba de traer otra
    // pestaña, y el único requisito es que sea del día del sitio. Es lo que
    // permite que solo una pestaña pida y las demás se enteren igual.
    function leerAlmacen(clave) {
        try {
            const d = JSON.parse(recall(clave) || 'null');
            if (!d || typeof d.at !== 'number') return null;
            return utcStamp(d.at) === utcStamp(Date.now()) ? d : null;
        } catch (e) { return null; }
    }

    // ------------------------------------------------------------------
    // Pase de batalla
    // ------------------------------------------------------------------
    // Va aparte de lo diario porque su reloj es la TEMPORADA, no el día, y
    // porque el dato cambia despacio: se pide una vez al día como mucho. Los
    // hitos sin reclamar no urgen —el sitio los entrega al cerrar la temporada—,
    // pero las fichas sí se borran, y para empezar el pase hay que pulsar a mano.
    // Cuánto ARP da un hito: 0 si no es un aumento, y null si lo es pero no dice cuánto. Solo el
    // nombre lo dice («25 ARP», «50 ARP Mega Boost»); el «20 Battle Tokens» o el «Fragments x5» no
    // nombran el ARP y valen 0. El del aniversario se titulaba «ARP Boost» —con Weglot, «Aumento de
    // ARP»— y su cifra solo estaba en la imagen: ese es el null, que el simulador NO suma y declara.
    // La cifra va delante, como la escribe el sitio; un número suelto en otro sitio del nombre no
    // es ARP. Ojo: el hito 4 de la Paz pagó 30 en el registro (2026-11-03) y su nombre dice 25; el
    // 10, 25. Se cuenta lo que dice el nombre, que es lo que se puede leer antes de cobrarlo.
    function arpDeHito(m) {
        const tit = m.querySelector(SEL.passStepTitle);
        const texto = String(m.getAttribute('title') || (tit && tit.textContent) || '');
        const c = texto.match(/^\s*(\d+)\s*ARP\b/i);
        if (c) return Number(c[1]);
        return /\bARP\b/i.test(texto) ? null : 0;
    }

    function readPass(doc) {
        const tok = doc.querySelector(SEL.passTokens);
        const cnt = doc.querySelector(SEL.passTokenCount);
        const started = doc.querySelector(SEL.passStarted) || doc.querySelector(SEL.passCompleted);
        const startBtn = doc.querySelector(SEL.passStart);
        const cd = doc.querySelector(SEL.passCountdown);
        const accion = doc.querySelector(SEL.passAction);
        if (!tok && !started && !startBtn && !accion) return null;
        // La forma nueva primero, y la vieja de respaldo (ver SEL.passTokens). Con dos
        // `<strong>` el total va solo en el suyo; con uno, «hechas/total» en el mismo.
        let tokens = null, tokensMax = null;
        if (cnt && tok) {
            tokens = num(cnt.textContent);
            tokensMax = num(tok.textContent);
        } else if (tok) {
            const partes = String(tok.textContent).split('/');
            if (partes.length === 2) { tokens = num(partes[0]); tokensMax = num(partes[1]); }
        }
        // El hito en curso y cuánto ARP le falta al pase entero. Lo que queda se suma de las
        // ventanas de los hitos que faltan, así que solo se da si TODAS traen su «x/y»: con una
        // sin leer, la suma diría menos de lo que es.
        const marcas = doc.querySelectorAll(SEL.passMarker);
        const enCurso = doc.querySelector(SEL.passCurrent);
        const partesDe = (m) => {
            const n = m && m.querySelector(SEL.passStepText);
            const p = n ? String(n.textContent).split('/') : [];
            return p.length === 2 && num(p[0]) !== null && num(p[1]) !== null ? [num(p[0]), num(p[1])] : null;
        };
        const paso = partesDe(enCurso);
        let falta = paso ? 0 : null;
        marcas.forEach((m) => {
            if (falta === null) return;
            const estado = m.getAttribute('data-state');
            if (estado !== 'locked' && estado !== 'in_progress') return;
            const p = partesDe(m);
            falta = p ? falta + Math.max(0, p[1] - p[0]) : null;
        });
        const indice = enCurso ? num(enCurso.getAttribute('data-index')) : null;
        // Los hitos que faltan, UNO A UNO y en orden, para el simulador (ver openSim): cuánto ARP le
        // queda a cada uno y cuánto ARP DA si es un aumento, que también hace avanzar —probado con la
        // Beta, ver la nota de `tipPass`—. Van por `data-index` y no por el orden del id: en la Paz el
        // hito 15 es el id 87 y el 16 el 86. Uno cobrable (`unlockable`) ya está hecho: no pide nada
        // y su aumento se suma en cuanto lo cobres. Con un solo hito pendiente sin su «x/y» la lista
        // entera vale null, por lo mismo que `hitoFalta`: una suma a medias diría menos de lo que es.
        let pasos = marcas.length ? [] : null;
        Array.prototype.slice.call(marcas)
            .sort((a, b) => (num(a.getAttribute('data-index')) || 0) - (num(b.getAttribute('data-index')) || 0))
            .forEach((m) => {
                if (!pasos) return;
                const estado = m.getAttribute('data-state');
                if (estado === 'claimed') return;
                const n = num(m.getAttribute('data-index'));
                if (estado === 'unlockable') { pasos.push({ n: n + 1, falta: 0, meta: null, arp: arpDeHito(m) }); return; }
                const p = partesDe(m);
                if (!p || n === null) { pasos = null; return; }
                pasos.push({ n: n + 1, falta: Math.max(0, p[1] - p[0]), meta: p[1], arp: arpDeHito(m) });
            });
        return {
            tokens: tokens,
            tokensMax: tokensMax,
            hito: paso && indice !== null ? indice + 1 : null,
            hitos: marcas.length || null,
            hitoArp: paso ? paso[0] : null,
            hitoMeta: paso ? paso[1] : null,
            hitoFalta: falta,
            pasos: pasos,
            // Todos cobrados: no queda nada en curso ni por reclamar.
            hitosTodos: marcas.length > 0
                && Array.prototype.every.call(marcas, (m) => m.getAttribute('data-state') === 'claimed'),
            claimable: doc.querySelectorAll(SEL.passClaimable).length,
            // En la página del pase, lo que dice su propia regla: «si no ves el botón
            // Iniciar, tu pase ya ha comenzado». Empezado es que esté el aviso de que ha
            // comenzado —o el de completado, que lo sustituye— y que en la cabecera de acción no haya NADA que pulsar; un botón o un
            // enlace ahí es el de empezar, se llame su clase como se llame. Ningún volcado
            // trae ese botón —el usuario lo pulsó antes de guardar el del Pase de aniversario,
            // 2026-09-30—, y por eso no se depende de su clase ni de su texto, que además
            // traduce Weglot (la regla con «Iniciar» sale igual con el pase empezado).
            // Fuera de esa página —el widget de la portada— queda la clase de siempre.
            started: accion
                ? !!started && !startBtn && !accion.querySelector(SEL.passActionCtl)
                : !startBtn,
            endsAt: cd ? Date.parse(cd.getAttribute('data-countdown')) : null,
            at: Date.now(),
        };
    }

    // La ruta de un pase, `/control-center/battle-pass/N`, o null. Se valida la forma: el mismo
    // prefijo lo llevaría un enlace a una subpágina del pase, y esa no es la página que se lee.
    // Con dominio delante, solo si es el del sitio: quitárselo sin mirarlo convertía en ruta
    // propia un enlace a cualquier otra web.
    function rutaPase(href) {
        const ruta = String(href || '').replace(/^https?:\/\/(www\.)?alienwarearena\.com(?=\/)/, '').replace(/\/+$/, '');
        return /^\/control-center\/battle-pass\/\d+$/.test(ruta) ? ruta : null;
    }

    // De dos rutas de pase, la de la temporada más nueva. Los números solo suben (`/1` la Beta,
    // `/2` el aniversario, `/3` la tercera), así que el más alto nunca es uno viejo.
    function masNuevo(a, b) {
        const n = (r) => (r ? +r.slice(r.lastIndexOf('/') + 1) : -1);
        return n(b) > n(a) ? b : a;
    }

    // El pase que enlaza el banner de este documento, o null si no lo trae (ver SEL.passLink).
    function enlacePase(doc) {
        const a = doc.querySelector(SEL.passLink);
        return a ? rutaPase(a.getAttribute('href')) : null;
    }

    // `v` es el esquema. Las guardadas por 1.3.10 y 1.3.11 no lo llevan, y su `at` no vale:
    // podían haber apuntado como mirado hoy el `/2` del menú sin pedir la portada, y entonces
    // el `/3` no se descubría hasta las 00:00 UTC (ver «una caché con TTL congela el bug»). Las
    // de 1.3.12 (`v: 2`) tampoco: tomaba el número más alto de CUALQUIER enlace de la página, y
    // uno puesto en un post (`/battle-pass/999`) se quedaba como pase hasta el día siguiente.
    const PASS_URL_V = 3;

    function urlGuardada() {
        try {
            const d = JSON.parse(recall(PASS_URL_KEY) || 'null');
            return d && typeof d.url === 'string' && typeof d.at === 'number' ? d : null;
        } catch (e) { return null; }
    }

    function guardarUrl(ruta, at) { store(PASS_URL_KEY, JSON.stringify({ url: ruta, at: at, v: PASS_URL_V })); }

    // Qué pase leer. Solo la portada sabe cuál está en curso (ver SEL.passLink), así que se le
    // pregunta UNA VEZ AL DÍA, que es el ritmo del pase: una petición más en el día y no una por
    // carga; y lo que conteste MANDA, aunque sea un número más bajo que el guardado. Entre una
    // pregunta y otra, la URL solo la adelanta la página en la que estés si es de verdad un pase
    // (su propia ruta, y que se lea como tal): un enlace no basta, que hasta 1.3.11 el `/2` del
    // menú lateral contaba como respuesta y la portada no se pedía nunca. `at` es cuándo se miró
    // la portada, no cuándo cambió la URL. Si la portada no enlaza ninguno —entre temporadas no
    // hay banner— se queda el último que se supo: una temporada cerrada se sigue leyendo como
    // cerrada.
    function urlPase(forzar) {
        const g = urlGuardada();
        const vigente = g && g.v === PASS_URL_V ? g.at : 0;
        const aqui = readPass(document) ? rutaPase(location.pathname) : null;
        const sabida = masNuevo(g ? g.url : null, aqui);
        // En la propia portada la pregunta ya está contestada, y pedirla otra vez sería pedir la
        // página en la que estás.
        if (yaEstoyEn(HOME_URL)) {
            const ruta = enlacePase(document) || sabida || PASS_URL;
            guardarUrl(ruta, Date.now());
            return Promise.resolve(ruta);
        }
        if (sabida && (!g || sabida !== g.url)) guardarUrl(sabida, vigente);
        if (!forzar && vigente && utcStamp(vigente) === utcStamp(Date.now())) return Promise.resolve(sabida);
        return pedir(HOME_URL)
            .then((html) => {
                // La página del pase en la que estás sí puede ir por delante del banner: es la
                // temporada que el sitio te está sirviendo.
                const ruta = masNuevo(enlacePase(new DOMParser().parseFromString(html, 'text/html')), aqui) || sabida || PASS_URL;
                // Con o sin enlace se apunta que hoy ya se miró, para no volver a pedir la
                // portada en cada carga.
                guardarUrl(ruta, Date.now());
                return ruta;
            })
            .catch(() => sabida || PASS_URL);
    }

    // Cuándo se borran las fichas, que NO es cuando cierra el pase: la tienda abre en ese momento
    // y dura unos días más —siete en la Temporada 0— (ver SEL.storeTimer). Solo se pregunta
    // cuando el pase ya cerró y quedan fichas, porque antes la cuenta atrás de la tienda es la de
    // abrir; y una vez al día como mucho, aunque no se pueda leer. La fecha tiene que ser
    // POSTERIOR al cierre del pase: si no lo es, lo leído es la apertura y no vale.
    //
    // De paso se leen los paquetes de ARP que vende (ver STORE_PACKS) y el saldo de fichas. El
    // saldo es el de verdad para gastar: el pase cuenta las que GANASTE, y no está comprobado que
    // las baje al comprar.
    function leerTienda(doc) {
        const n = doc.querySelector(SEL.storeTimer);
        const ms = n ? Date.parse(n.getAttribute('data-countdown')) : NaN;
        const comprados = [], paquetes = [];
        doc.querySelectorAll(SEL.storeCard).forEach((c) => {
            const f = c.querySelector(SEL.storeCardForm);
            const m = f && /^\s*([\d.,]+)\s*ARP\b/i.exec(f.getAttribute('data-product-title') || '');
            const arp = m ? num(m[1]) : num((c.querySelector(SEL.storeArp) || {}).textContent);
            if (arp === null) return;
            const coste = f ? num(f.getAttribute('data-product-cost')) : null;
            if (m && coste) paquetes.push({ fichas: coste, arp: arp });
            if (c.matches(SEL.storeBought) || (f && f.getAttribute('data-purchased'))) comprados.push(arp);
        });
        const saldo = doc.querySelector(SEL.storeBalance);
        return {
            cierre: Number.isFinite(ms) ? ms : null, comprados: comprados, paquetes: paquetes,
            saldo: saldo ? num(saldo.textContent) : null,
        };
    }

    function anotarTienda(data, leido, ahora) {
        data.storeAt = ahora;
        if (leido.cierre !== null && data.endsAt && leido.cierre > data.endsAt) data.storeClosesAt = leido.cierre;
        data.storeBought = leido.comprados;
        if (leido.saldo !== null) data.storeTokens = leido.saldo;
        store(PASS_KEY, JSON.stringify(data));
        // Aparte del pase, que se vuelve a leer cada día y los perdería.
        if (leido.paquetes.length) store(STORE_PACKS_KEY, JSON.stringify({ packs: leido.paquetes, at: ahora }));
        return data;
    }

    // Los paquetes de la última tienda leída, o los de STORE_PACKS si no hay ninguna.
    function paquetesTienda() {
        try {
            const d = JSON.parse(recall(STORE_PACKS_KEY) || 'null');
            const ok = d && Array.isArray(d.packs) && d.packs.length
                && d.packs.every((q) => q && q.fichas > 0 && q.arp > 0);
            return ok ? d.packs : STORE_PACKS;
        } catch (e) { return STORE_PACKS; }
    }

    // Las fichas que te quedan: el saldo de la tienda si se leyó, y si no las del pase.
    function fichasDe(pass) {
        return pass && typeof pass.storeTokens === 'number' ? pass.storeTokens : pass && pass.tokens;
    }

    // En la propia tienda se lee siempre, que es gratis y es donde se compra: así el panel deja
    // de ofrecer un paquete en cuanto lo compras. Fuera de ella, solo con el pase cerrado.
    function conTienda(data) {
        const ahora = Date.now();
        if (!data) return Promise.resolve(data);
        if (yaEstoyEn(STORE_URL)) return Promise.resolve(anotarTienda(data, leerTienda(document), ahora));
        if (!data.endsAt || data.endsAt > ahora || data.tokens === 0) return Promise.resolve(data);
        if (data.storeAt && utcStamp(data.storeAt) === utcStamp(ahora)) return Promise.resolve(data);
        return pedir(STORE_URL)
            .then((h) => anotarTienda(data, leerTienda(new DOMParser().parseFromString(h, 'text/html')), ahora))
            .catch(() => data);
    }

    // Lo más que dan las fichas juntando los paquetes que aún no has comprado. Se prueban todas
    // las combinaciones: con los seis de la Temporada de la Paz son 63, nada. `libres` vacío es
    // que ya los tienes todos.
    function mejorCompra(fichas, comprados) {
        const libres = paquetesTienda().filter((q) => (comprados || []).indexOf(q.arp) < 0);
        let mejor = null;
        for (let m = 1; m < (1 << libres.length); m++) {
            let f = 0, a = 0;
            libres.forEach((q, i) => { if (m & (1 << i)) { f += q.fichas; a += q.arp; } });
            if (f <= fichas && (!mejor || a > mejor.arp)) mejor = { fichas: f, arp: a };
        }
        return { mejor: mejor, libres: libres };
    }

    // La caché del pase lleva su `url`, y solo vale para ESA. Una guardada por 1.3.8 no la
    // lleva —y era de la Temporada 0—, así que no vale: sin esto, el día de actualizar el
    // panel seguía enseñando la temporada cerrada hasta las 00:00 UTC (ver «una caché con TTL
    // congela el bug»).
    function getPass(forzar) {
        return urlPase(forzar).then((url) => {
            let viejo = null;
            if (!forzar) {
                const aqui = readPass(document);
                if (aqui && yaEstoyEn(url)) {
                    aqui.url = url;
                    store(PASS_KEY, JSON.stringify(aqui));
                    return aqui;
                }
                // Sin `pasos` es de antes del simulador (1.3.15 o anterior) y se relee, o el reloj del
                // pase abriría un simulador sin hitos hasta las 00:00 UTC. Si esa relectura falla, se
                // queda la vieja, que para todo lo demás sigue valiendo. Un `pasos: null` no se relee:
                // es que no se pudieron leer, y el simulador ya lo intenta él solo (ver openSim).
                try {
                    const guardado = JSON.parse(recall(PASS_KEY) || 'null');
                    if (guardado && guardado.url === url && utcStamp(guardado.at) === utcStamp(Date.now())) {
                        if ('pasos' in guardado) return guardado;
                        viejo = guardado;
                    }
                } catch (e) { /* caché ilegible */ }
            }
            return pedir(url)
                .then((html) => {
                    const data = readPass(new DOMParser().parseFromString(html, 'text/html'));
                    if (data) { data.url = url; store(PASS_KEY, JSON.stringify(data)); }
                    return data || viejo;
                })
                .catch(() => viejo);
        }).then(conTienda);
    }

    // ------------------------------------------------------------------
    // Simulador del pase
    // ------------------------------------------------------------------
    // ¿Llegas al final del pase? Se abre pulsando el reloj del pase (ver renderDaily) y junta tres
    // cosas: lo que le falta a cada hito y lo que dan los aumentos, de la página del pase (`pasos`,
    // ver readPass); el tiempo, de su cuenta atrás; y tu ritmo, de TU registro de ARP, fuente a
    // fuente. Cada fuente es una casilla, y la pregunta es «¿y si hago esto y dejo aquello?», como en
    // la calculadora de misiones de fortnite.gg. Solo lee: no cobra ni toca nada.
    //
    // 28 días y no 7 ni 30: cuatro semanas justas, así que la encuesta de Discord (de lunes a viernes),
    // las quests de Steam (de lunes a lunes) y el calendario de campaña (semanal) caen las mismas veces
    // que en cualquier otro tramo de cuatro semanas. Y sin el día de hoy, que va a medias.
    //
    // El registro se pide UNA vez al día y solo al abrir el simulador: son 1,1 MB (medido el
    // 2026-11-10: 181 filas resumen y 641 créditos en 28 días, casi todo filas de detalle que aquí no
    // se usan), y lo que se guarda son solo las sumas por fuente.
    const SIM_ID = 'awa-arp-sim';
    const SIM_KEY = 'awa-arp-sim-registro';
    const SIM_DIAS = 28;
    // Las fuentes, por el nombre que les da el registro en el servidor (en inglés, ver SEL.logName), y
    // de respaldo por su icono, que es lo único que no traduce nadie. `etiqueta` es la clave i18n: las
    // que ya tiene el panel se reutilizan, para que la misma cosa se llame igual en los dos sitios.
    //
    // `tipico` es lo que da al día a quien la hace, medido en una cuenta activa del 1 de octubre al 9
    // de noviembre de 2026, y SOLO se usa cuando la fuente no sale en tu registro: es la cifra del «¿y
    // si empezara?». Twitch y el tiempo en el sitio no lo llevan: lo suyo es un tope (ver filasSim).
    const SIM_FUENTES = [
        { k: 'twitch', etiqueta: 'twitch', log: ['Twitch Passive'], icono: 'fa-twitch', tope: true },
        { k: 'tos', etiqueta: 'tos', log: ['Time On Site'], icono: 'fa-clock', tope: true },
        { k: 'discord', etiqueta: 'discord', log: ['Discord Poll'], icono: 'fa-discord', tipico: 3.6 },
        { k: 'quest', etiqueta: 'qDaily', log: ['Complete Quest'], tipico: 4 },
        { k: 'premio', etiqueta: 'simPrize', log: ['Game Prize'], tipico: 7, tip: 'tipSimPrize' },
        { k: 'steam', etiqueta: 'qSteam', log: ['Steam Quest'], tipico: 6 },
        { k: 'racha', etiqueta: 'simStreak', log: ['Daily Login Streak'], tipico: 2.4 },
        { k: 'mes', etiqueta: 'simMonth', log: ['Daily Login Calendar'], tipico: 2.8 },
        { k: 'promo', etiqueta: 'calendar', log: ['Promotional Calendar'], tipico: 1.4 },
        { k: 'eventos', etiqueta: 'simEvents', log: ['Steam Community Event Reward', 'Community Event Review'], tipico: 2 },
    ];
    // Lo que el registro trae y NO es ritmo: los aumentos del pase ya los cuenta el pase (aquí se
    // sumarían dos veces) y los paquetes de la tienda se pagan con fichas, no se ganan. Lo negativo
    // —compras en el Marketplace— se descarta aparte: gastar no hace retroceder el pase (−1.000 ARP el
    // 2026-11-02 y el pase siguió en su sitio).
    const SIM_FUERA = ['Battle Pass Reward', 'Battle Store Bundle'];

    // Las filas resumen del registro entre `desde` (incluido) y `hasta` (excluido), sumadas por fuente.
    // Por cada fuente: lo sumado, en cuántos días salió y lo más que dio en uno. Lo que no es de
    // ninguna va a `otros` por nombre —el «Artifact Salvage» de un día, un premio suelto—, y el
    // simulador lo enseña sin marcar. `dias` es el tramo que cubre la respuesta: 28, o menos si tu
    // primer ARP es más reciente, que en una cuenta nueva no es lo mismo que no haber hecho nada.
    function readFuentes(doc, desde, hasta) {
        const suma = {}, con = {}, mejor = {}, otros = {};
        const porDia = {};
        let primero = null;
        const texto = (fila, sel) => { const n = fila.querySelector(sel); return n ? String(n.textContent).trim() : ''; };
        doc.querySelectorAll(SEL.logRow).forEach((fila) => {
            if (fila.closest(SEL.logDetails)) return;
            const f = texto(fila, SEL.logDate);
            if (!/^\d{4}-\d{2}-\d{2}$/.test(f) || f < desde || f >= hasta) return;
            if (!primero || f < primero) primero = f;
            const v = num(texto(fila, SEL.logArp));
            const nombre = texto(fila, SEL.logName);
            if (v === null || v <= 0 || SIM_FUERA.indexOf(nombre) >= 0) return;
            const icono = fila.querySelector('i');
            const fu = SIM_FUENTES.find((x) => x.log.indexOf(nombre) >= 0)
                || SIM_FUENTES.find((x) => x.icono && icono && icono.classList.contains(x.icono));
            if (!fu) { otros[nombre || '?'] = (otros[nombre || '?'] || 0) + v; return; }
            suma[fu.k] = (suma[fu.k] || 0) + v;
            const dia = (porDia[fu.k] = porDia[fu.k] || {});
            dia[f] = (dia[f] || 0) + v;
        });
        Object.keys(porDia).forEach((k) => {
            const vals = Object.keys(porDia[k]).map((f) => porDia[k][f]);
            con[k] = vals.length;
            mejor[k] = Math.max.apply(null, vals);
        });
        const dias = primero ? Math.min(SIM_DIAS, Math.round((Date.parse(hasta) - Date.parse(primero)) / 864e5)) : 0;
        return { dias: dias, suma: suma, con: con, mejor: mejor, otros: otros, desde: desde, hasta: hasta, at: Date.now() };
    }

    // El registro, por fuentes, de los últimos 28 días. Se guarda para el resto del día: lo de hoy no
    // entra, así que hasta las 00:00 UTC la respuesta sería la misma. `to` es EXCLUSIVO en el sitio
    // (con `to` = hoy devuelve hasta ayer, comprobado el 2026-11-10), y el `max` va alto porque cuenta
    // créditos, no días: solo Twitch pone quince o más en una jornada.
    function getFuentes() {
        const ahora = Date.now();
        const hasta = utcDate(ahora);
        const desde = utcDate(ahora - SIM_DIAS * 864e5);
        try {
            const g = JSON.parse(recall(SIM_KEY) || 'null');
            if (g && g.hasta === hasta && g.desde === desde && g.dias > 0) return Promise.resolve(g);
        } catch (e) { /* caché ilegible */ }
        return pedir('/account/arp-log?from=' + desde + '&to=' + hasta + '&max=2000')
            .then((html) => {
                const data = readFuentes(new DOMParser().parseFromString(html, 'text/html'), desde, hasta);
                if (data.dias > 0) store(SIM_KEY, JSON.stringify(data));
                return data.dias > 0 ? data : null;
            })
            .catch(() => null);
    }

    // Una casilla por fuente, con su ARP al día y de dónde sale la cifra. Va marcada si sale en tu
    // registro: el simulador arranca en «así como vas», y desmarcar o marcar es la pregunta.
    //
    // Twitch y el tiempo en el sitio no van por la media, sino por tu MEJOR día del tramo por cada día
    // que los hiciste: los dos tienen tope, y un artefacto lo sube a mitad de tramo (Scion de 15 a 17,
    // Ba`li Arches de 5 a 8 en noviembre de 2026). La media mezcla el tope viejo con el nuevo y se
    // queda corta para lo que viene: con el tiempo en el sitio salía 5,9 cuando ya daba 8 cada día.
    function filasSim(fu, daily) {
        const d = fu && fu.dias > 0 ? fu.dias : 0;
        const filas = SIM_FUENTES.map((x) => {
            const suma = d ? fu.suma[x.k] || 0 : 0;
            const con = d ? fu.con[x.k] || 0 : 0;
            const fila = { k: x.k, etiqueta: t(x.etiqueta), propio: suma > 0, marcado: suma > 0, extra: x.tip ? t(x.tip) : '' };
            if (suma > 0 && x.tope) {
                fila.valor = (con / d) * fu.mejor[x.k];
                fila.tip = t('simOwnCap', { n: nf.format(con), d: nf.format(d), c: nf.format(fu.mejor[x.k]) });
            } else if (suma > 0) {
                fila.valor = suma / d;
                fila.tip = t('simOwn', { s: nf.format(suma), d: nf.format(d) });
            } else if (x.tope) {
                const tope = x.k === 'twitch' ? TWITCH_CAP : (daily && daily.tosMax) || 5;
                fila.valor = tope;
                fila.tip = t('simTypicalCap', { d: nf.format(d || SIM_DIAS), c: nf.format(tope) });
            } else {
                fila.valor = x.tipico;
                fila.tip = t('simTypical', { d: nf.format(d || SIM_DIAS) });
            }
            return fila;
        });
        // Sin registro legible, todo es típico; se marca entero para que el resultado diga algo.
        if (!d) filas.forEach((f) => { f.marcado = true; });
        const nombres = d ? Object.keys(fu.otros) : [];
        if (nombres.length) {
            const suma = nombres.reduce((a, n) => a + fu.otros[n], 0);
            filas.push({ k: 'otros', etiqueta: t('simOther'), propio: true, marcado: false, valor: suma / d,
                tip: t('simOwn', { s: nf.format(suma), d: nf.format(d) }), extra: t('tipSimOther', { n: nombres.join(', ') }) });
        }
        return filas;
    }

    // Hasta dónde llegas con `ritmo` ARP al día en `ms`. Los aumentos se cobran al cerrar su hito y
    // empujan los siguientes, así que lo que hace falta de FUERA para cerrar el hito i es lo que
    // piden los hitos hasta él menos los aumentos de los anteriores —el mayor de esos prefijos, por si
    // un aumento grande deja atrás uno caro—. El ritmo es continuo: el ARP real llega a saltos, por
    // días UTC, y por eso el resultado es una fecha aproximada.
    function proyectarPase(pasos, ritmo, ms) {
        const dias = Math.max(0, ms) / 864e5;
        let acum = 0, bonos = 0, total = 0;
        const umbral = pasos.map((p) => {
            acum += p.falta;
            total = Math.max(total, acum - bonos);
            bonos += p.arp || 0;
            return total;
        });
        const res = { total: total, necesario: dias > 0 ? total / dias : null, ritmo: ritmo };
        if (!pasos.length || total <= 0) return Object.assign(res, { completo: true, enDias: 0 });
        const ganado = ritmo * dias;
        if (ganado >= total) return Object.assign(res, { completo: true, enDias: ritmo > 0 ? total / ritmo : 0 });
        const i = umbral.findIndex((u) => u > ganado);
        let antes = 0, bonAntes = 0;
        for (let j = 0; j < i; j++) { antes += pasos[j].falta; bonAntes += pasos[j].arp || 0; }
        const p = pasos[i];
        const meta = p.meta || p.falta;
        const dentro = Math.max(0, Math.min(p.falta - 1, Math.floor(ganado + bonAntes - antes)));
        return Object.assign(res, { completo: false, hito: p.n, lleva: meta - p.falta + dentro, meta: meta,
            faltaDia: dias > 0 ? (total - ganado) / dias : null });
    }

    // ------------------------------------------------------------------
    // Eventos comunitarios de Steam
    // ------------------------------------------------------------------
    // Pagan ARP por tiempo jugado en hitos, y cada hito exige DOS cosas a la vez:
    // que la comunidad entera llegue a un total de horas y que llegues tu a las
    // tuyas. Es la unica fuente del panel donde se puede perder ARP sin hacer nada
    // mal: si no pulsas «unirse», el tiempo que juegues NO cuenta —medido el
    // 2026-09-10, no supuesto— y unirse es de ida, no hay boton para salirse.
    //
    // Se lee en dos saltos y UNA VEZ AL DIA, como el pase:
    //   1. /steam/events dice QUE evento esta vivo y entre que fechas.
    //   2. la pagina de ese evento dice en que estado estas tu.
    //
    // El indice se lee del <noscript>, y eso necesita explicacion porque parece al
    // reves. Su DOM renderizado es sopa de estilos en linea de un maquetador: ni
    // una clase, ni un id, ni un encabezado de seccion, y los eventos actuales y
    // los pasados salen del mismo molde. El <noscript>, en cambio, trae un bloque
    // limpio por evento y SIN traducir por Weglot. Con JS activo su contenido no se
    // renderiza pero SI esta en el DOM como texto, asi que se lee con textContent y
    // se vuelve a parsear.
    //
    // Aun asi, cual esta vivo NO se decide por el encabezado «Current Events» que
    // el <noscript> trae, sino por las FECHAS: asi no depende de que ese texto siga
    // en ingles ni de que la seccion exista cuando no hay ninguno.
    const EV_MESES = ['january', 'february', 'march', 'april', 'may', 'june',
        'july', 'august', 'september', 'october', 'november', 'december'];

    // «September 18th, 2026» -> ms del comienzo de ese dia en UTC. El dia de AWA
    // empieza a las 00:00 UTC, como todo lo demas en este script.
    function evFecha(texto) {
        const m = /([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,\s*(\d{4})/.exec(String(texto || ''));
        if (!m) return null;
        const mes = EV_MESES.indexOf(m[1].toLowerCase());
        if (mes < 0) return null;
        return Date.UTC(Number(m[3]), mes, Number(m[2]));
    }

    // Un <noscript> NO se parsea igual en todas partes, y esto costo una prueba en
    // rojo: depende de si el documento tiene scripting habilitado.
    //   - En el `document` de la pagina (scripting ON) su contenido es TEXTO en
    //     crudo, asi que hay que volver a parsearlo para poder consultarlo.
    //   - En un documento de `DOMParser` (scripting OFF por definicion, y ese es
    //     justo el camino por el que llega el indice cuando se pide con fetch) su
    //     contenido son ELEMENTOS de verdad, y entonces `textContent` devuelve solo
    //     el texto —sin marcado— y volver a parsearlo no encuentra ningun enlace.
    // Se aceptan las dos formas porque las dos ocurren de verdad, cada una por su
    // camino.
    function readEventosIndice(doc) {
        let dentro = null;
        const cajas = doc.querySelectorAll('noscript');
        for (let i = 0; i < cajas.length; i++) {
            const caja = cajas[i];
            if (caja.querySelector && caja.querySelector('a[href^="/steam/community-event/"]')) {
                dentro = caja;
                break;
            }
            const txt = caja.textContent || '';
            if (txt.indexOf('/steam/community-event/') < 0) continue;
            dentro = new DOMParser().parseFromString(txt, 'text/html');
            break;
        }
        if (!dentro) return [];
        const ahora = Date.now();
        const vivos = [];
        const enlaces = dentro.querySelectorAll('a[href^="/steam/community-event/"]');
        for (let i = 0; i < enlaces.length; i++) {
            const a = enlaces[i];
            const caja = a.parentElement;
            if (!caja) continue;
            const fechas = caja.querySelector('p');
            const nombre = caja.querySelector('h4');
            const partes = String(fechas ? fechas.textContent : '').split('-');
            if (partes.length < 2) continue;
            const desde = evFecha(partes[0]);
            // El ultimo dia va INCLUIDO: se suma un dia al que nombra el rango. El
            // sitio no publica la hora de cierre en ninguna parte —solo la de
            // apertura, y en un contador que ni siquiera pinta cuando el evento ya
            // arranco—, asi que esto es la lectura generosa y no un dato leido.
            const hasta = evFecha(partes[1]);
            if (desde === null || hasta === null) continue;
            const fin = hasta + 24 * 60 * 60 * 1000;
            if (ahora < desde || ahora >= fin) continue;
            vivos.push({
                url: a.getAttribute('href'),
                nombre: nombre ? String(nombre.textContent).replace(/\s+/g, ' ').trim() : null,
                desde: desde,
                hasta: fin,
            });
        }
        // TODOS los vivos, no el primero. Hasta 1.3.4 aqui habia un `return` dentro del bucle, y el
        // 2026-09-23 se vieron dos a la vez (Warframe del 23-sep al 10-oct y Aniimo del 21 al
        // 30-sep, volcado dom-steam-events-index-two-live-2026-09-23.html): el panel enseño solo
        // Warframe, que es el que el indice pone primero, y Aniimo —el que acababa antes— no salia
        // en ningun sitio. Se ordenan por el que TERMINA antes, que es el que corre prisa; el orden
        // del indice (el que abrio mas tarde, primero) no dice nada de eso. `sort` es estable, asi
        // que dos con el mismo fin se quedan como los trae el indice.
        return vivos.sort((x, y) => x.hasta - y.hasta);
    }

    // Los minutos jugados que el evento te cuenta. Sale del literal que el servidor
    // incrusta en el <script> de la pagina, que es de donde el propio sitio saca
    // TODO lo que pinta: el contador de horas y el ancho de cada barra.
    //
    // NO hay reserva, y es a proposito. Aqui hubo una que leia el `aria-valuenow`
    // de la barra, con la nota de que «seguir al tiempo real es lo esperable, no
    // algo comprobado». Comprobado el 2026-09-11: **`aria-valuenow` vale 0
    // SIEMPRE**, incluso con `personalPlaytime = 60` y el hito ya concedido. O sea
    // que esa reserva no devolvia «no se», devolvia CERO, que es una cifra falsa y
    // ademas indistinguible de la verdad cuando de verdad llevas 0 minutos. Un
    // null se ve y se maneja; un 0 inventado se cuela hasta el panel.
    function evMinutos(doc) {
        const scripts = doc.querySelectorAll('script');
        for (let i = 0; i < scripts.length; i++) {
            const m = /personalPlaytime\s*=\s*(\d+)/.exec(scripts[i].textContent || '');
            if (m) return Number(m[1]);
        }
        return null;
    }

    function readEventoPagina(doc) {
        const sync = doc.querySelector(SEL.evSync);
        const unirse = doc.querySelector(SEL.evJoinBtn);
        const jugar = doc.querySelector(SEL.evRun);
        if (!sync && !unirse && !jugar) return null;   // no es la pagina de un evento
        // El orden importa y es el del servidor: si pinta el sincronizador es que
        // no te ve el juego, y entonces el resto no aplica. Los tres son
        // excluyentes en los cuatro volcados; el orden solo decide un caso que no
        // se ha visto nunca.
        const estado = sync ? 'unowned' : (unirse ? 'unjoined' : 'joined');
        const minutos = evMinutos(doc);
        const hitos = [];
        const barras = doc.querySelectorAll(SEL.evMilestone);
        for (let i = 0; i < barras.length; i++) {
            const b = barras[i];
            const id = b.getAttribute('data-milestone');
            const com = doc.getElementById('milestone-' + id + '-community-status');
            const meta = num(b.getAttribute('data-playtime'));
            hitos.push({
                meta: meta,
                // EL ICONO PERSONAL NO SE LEE, y esto costo un bug visible: el
                // servidor manda los cinco con `fa-lock` SIEMPRE, y es el JS de la
                // propia pagina el que los pone en verde
                // (`removeClass('fa-lock').addClass('fa-square-check text-success')`
                // cuando `personalPlaytime >= milestonePlaytime`). Asi que el icono
                // dice la verdad en la pagina que estas mirando —donde ese JS ya
                // corrio— y MIENTE en una copia traida con fetch y DOMParser, donde
                // no corre nada. Sintoma del 2026-09-11: con una hora jugada, el
                // panel decia «60/120 min» en la pagina del evento y «60/60 min» en
                // el Centro de control, o sea el mismo dato leido de dos sitios y
                // contradiciendose.
                // Se calcula igual que lo calcula el sitio, que para eso publica el
                // umbral y los minutos.
                personal: minutos === null ? null : minutos >= meta,
                // El de COMUNIDAD si se lee: ese lo pinta el servidor y el JS de la
                // pagina no lo toca nunca.
                comunidad: com ? !com.classList.contains('fa-lock') : null,
                // El id, para volver a su tarjeta del carrusel (ver enfocarHito).
                id: id,
            });
        }
        return { hay: true, estado: estado, minutos: minutos, hitos: hitos, at: Date.now() };
    }

    // La cache pasa a llevar una LISTA de eventos desde que se vieron dos vivos a la vez (ver
    // readEventosIndice). Una escrita por 1.3.x lleva el unico evento en la raiz, y se lee como
    // una lista de uno CON EL INDICE CADUCADO, para que la primera carga lo vuelva a pedir.
    //
    // Lo de caducarlo no es prudencia, es el fallo que se vio al estrenarlo el 2026-09-23: la
    // primera version conservaba su `idxAt` —«que el dia del cambio no cueste una peticion de
    // mas»— y el panel siguio enseñando solo Warframe hasta pulsar ⟳. Una cache de 1.3.x NO PUEDE
    // saber si habia mas eventos, porque quien la escribio dejaba de mirar en el primero; darla
    // por buena era congelar el bug que se acababa de arreglar hasta las 00:00 UTC. Cuesta UNA
    // peticion al indice, una vez por navegador.
    //
    // La de «no hay ninguno» si se conserva: ahi 1.3.x miraba el indice entero, asi que decia la
    // verdad. Su `idxAt` puede faltar (1.3.0 solo guardaba `at`), y entonces vale `at`, como antes.
    function eventosDe(g) {
        if (!g) return null;
        const idxAt = g.idxAt || g.at;
        if (Array.isArray(g.eventos)) return Object.assign({}, g, { idxAt: idxAt });
        if (!g.hay || !g.url) return { hay: false, at: g.at, idxAt: idxAt, eventos: [] };
        const uno = Object.assign({}, g);
        delete uno.hay; delete uno.idxAt;
        return { hay: true, idxAt: 0, eventos: [uno] };
    }

    // «Warframe Community Event» -> «Warframe», para distinguir las lineas cuando hay mas de un
    // evento vivo. El nombre sale del <noscript> del indice, que va SIEMPRE en ingles —Weglot no
    // lo traduce—, asi que el sufijo es fijo. Si no queda nada, null, y la linea lleva la etiqueta
    // de siempre.
    function evCorto(ev) {
        const n = ev && ev.nombre ? String(ev.nombre).replace(/\s*Community\s+Event\b.*$/i, '').trim() : '';
        return n || null;
    }

    function getEvento(forzar) {
        let guardado = null;
        try { guardado = eventosDe(JSON.parse(recall(EVENT_KEY) || 'null')); } catch (e) { /* cache ilegible */ }
        // El estado que cuenta la pagina en la que estas, SI es una pagina de
        // evento. Puede ser null.
        const aqui = readEventoPagina(document);
        // ...pero estar en la pagina de un evento no significa que ese evento este
        // vivo: las de los pasados siguen ahi y se ven igual. El sitio lo dice en
        // texto («¡Este evento esta EN VIVO!»), que Weglot traduce, y no hay ningun
        // volcado de uno terminado con el que saber que cambia en la estructura.
        // Asi que quien decide si hay evento vivo es SIEMPRE el indice, por fechas,
        // y el documento solo aporta TU estado dentro de uno que el indice ya dio por
        // vivo. Sin esta comprobacion, abrir el evento del mes pasado pintaba la
        // fila en ambar diciendo que no te has unido a algo que ya termino.
        const esEste = (ev) => !!(aqui && ev && ev.url && yaEstoyEn(ev.url));

        const ahora = Date.now();
        // `idxAt` es de cuando se leyo el INDICE, y cada evento lleva su propio `at`, de cuando se
        // leyo TU ESTADO en el. Van por separado porque caducan por separado: estando en la pagina
        // de uno, ese se renueva gratis y el otro sigue con la edad que tenga.
        const indiceVale = !!(guardado && utcStamp(guardado.idxAt) === utcStamp(ahora));
        const caducado = (ev) => !(ev.at && (ahora - ev.at) < EVENT_TTL_MS);

        const guardar = (eventos, idxAt) => {
            const dato = { hay: eventos.length > 0, at: ahora, idxAt: idxAt, eventos: eventos };
            store(EVENT_KEY, JSON.stringify(dato));
            return dato;
        };
        // Pone al dia cada evento de la lista. El de la pagina en la que estas sale del documento,
        // que es gratis y siempre fresco; los demas se piden, todos o solo los caducados. Si una
        // peticion falla, ese evento se queda con lo que ya tenia —su estado viejo y su `at` viejo,
        // asi que se reintenta en la siguiente carga— en vez de tirar la lista entera, que es lo
        // que pasaba con un solo evento y un solo `.catch`.
        const ponerAlDia = (lista, soloCaducados, idxAt) => Promise.all(lista.map((ev) => {
            if (esEste(ev)) return Object.assign({}, ev, aqui);
            if (soloCaducados && !caducado(ev)) return ev;
            return pedir(ev.url)
                .then((h) => {
                    const est = readEventoPagina(new DOMParser().parseFromString(h, 'text/html'));
                    return Object.assign({}, ev, { at: ahora }, est || {});
                })
                .catch(() => ev);
        })).then((eventos) => guardar(eventos, idxAt));

        if (!forzar && indiceVale) {
            // Sin evento vivo hoy no hay nada que refrescar hasta mañana: es el caso normal la
            // mayor parte del mes y no debe costar ni una peticion.
            if (!guardado.eventos.length) return Promise.resolve(guardado);
            // Con el indice todavia bueno se piden SOLO las paginas de evento caducadas. Es el
            // caso que mas se repite mientras hay alguno vivo.
            if (!guardado.eventos.some(esEste) && !guardado.eventos.some(caducado)) return Promise.resolve(guardado);
            return ponerAlDia(guardado.eventos, true, guardado.idxAt);
        }
        return pedir(EVENTS_URL)
            .then((html) => {
                const vivos = readEventosIndice(new DOMParser().parseFromString(html, 'text/html'));
                // Que no haya evento es un dato, y se guarda: si no, cada carga de cada pagina
                // volveria a pedir el indice para no encontrar nada.
                if (!vivos.length) return guardar([], ahora);
                // Cada vivo arranca con lo que ya se sabia de el, para que un fallo de red al
                // pedir su pagina no lo deje sin estado. Las fechas y el nombre, del indice.
                const previos = (guardado && guardado.eventos) || [];
                const lista = vivos.map((v) =>
                    Object.assign({}, previos.find((p) => p.url === v.url) || {}, v));
                return ponerAlDia(lista, false, ahora);
            })
            .catch(() => null);
    }

    // ------------------------------------------------------------------
    // Los TRES calendarios de Alienware Arena
    // ------------------------------------------------------------------
    // Descubierto el 2026-08-28 al mirar dos volcados nuevos, y hasta entonces el
    // panel solo leía uno de los tres y lo llamaba «Calendario» a secas:
    //
    //   1. **El promocional** (`.promotional-calendar__day`). Una campaña, con su
    //      botón «OBTENER ARTÍCULO» por día y 10 ARP cada uno. Sale en TODAS las
    //      páginas. Es el que el panel ya leía.
    //   2. **La racha de 7 días** (`#streak-days`, «Premios a la racha de 7 días»),
    //      de 1 a 5 ARP según el día. Se cobra sola al entrar.
    //   3. **El calendario de 28 días** (`#monthly-days-1..4`, «Recompensas de 28
    //      días de inicio de sesión diario»), de 1 a 6 ARP. También se cobra sola.
    //
    // Los dos últimos SOLO están en el Centro de control; el promocional, en todas
    // partes. Y no son redundantes entre sí: en el volcado del 2026-08-28 la racha
    // iba por el día 1 —recién rota— y el mes por el DÍA 8. O sea que «Racha día 1»
    // a secas hacía parecer que no llevabas nada cuando llevabas ocho.
    //
    // El día en curso NO se lee de la clase `current`, y ahí estuvo el fallo que
    // se veía al pulsar ⟳: esa clase la pone el JS del sitio al cargar
    //
    //     $('#streak-days .calendar-rewards__day[data-day=' + consecutive_logins['count'] + ']')
    //         .addClass('current');
    //
    // y `DOMParser` NO ejecuta scripts, así que la respuesta de `/control-center`
    // llega SIN ella. Leyendo la clase, el ⟳ devolvía `{dia: null, total: 7}` —un
    // objeto, o sea que `fusionar` lo daba por bueno y pisaba el dato correcto— y
    // la sub-línea caía a «Racha día 1», perdiendo el /7 y el mes entero.
    //
    // Es exactamente el mismo caso que los contadores del día (ver `readDailyArp`):
    // lo que el servidor sirve y lo que se ve en pantalla no son lo mismo, y un
    // volcado del DOM ya renderizado no distingue las dos cosas.
    //
    // La fuente buena son los globales que usa ese mismo JS, y esos SÍ viajan en
    // el HTML: `consecutive_logins = { "count": 1 }` y
    // `monthly_logins = { "count": 8, "extra_arp": 10 }`. Se sacan del TEXTO del
    // script, así que el mismo camino sirve para la página actual y para una
    // respuesta parseada. La clase queda de respaldo por si algún día el sitio
    // deja de emitir el global.
    //
    // El total sí se cuenta de las casillas: 7 y 28 son lo que hay hoy, no una
    // promesa del sitio.
    function leerGlobalObj(doc, nombre) {
        const re = new RegExp(nombre + '\\s*=\\s*(\\{[\\s\\S]*?\\})\\s*;');
        const scripts = doc.querySelectorAll('script');
        for (let i = 0; i < scripts.length; i++) {
            const txt = scripts[i].textContent;
            if (!txt || txt.indexOf(nombre) < 0) continue;
            const m = txt.match(re);
            if (!m) continue;
            try { return JSON.parse(m[1]); } catch (e) { /* no era JSON válido */ }
        }
        return null;
    }

    // Lo mismo para un global que es un número suelto (`var arp_balance = 217;`). Solo un literal:
    // una asignación de otra cosa (`arp_balance = data.x`) no es el dato que mandó el servidor.
    function leerGlobalNum(doc, nombre) {
        const re = new RegExp('\\b' + nombre + '\\s*=\\s*(-?\\d+(?:\\.\\d+)?)\\s*;');
        const scripts = doc.querySelectorAll('script');
        for (let i = 0; i < scripts.length; i++) {
            const txt = scripts[i].textContent;
            if (!txt || txt.indexOf(nombre) < 0) continue;
            const m = txt.match(re);
            if (m) return Number(m[1]);
        }
        return null;
    }

    function readRejilla(doc, sel, global) {
        const dias = doc.querySelectorAll(sel);
        if (!dias.length) return null;
        const g = leerGlobalObj(doc, global);
        let actual = g && typeof g.count === 'number' ? g.count : null;
        if (actual === null) {
            dias.forEach((d) => {
                if (d.classList && d.classList.contains('current')) actual = num(d.getAttribute('data-day'));
            });
        }
        // Sin día no se devuelve media rejilla: `fusionar` solo mira si el campo
        // es null, y un `{dia: null, total: 7}` le parece un dato bueno y pisa el
        // que ya había. Un null entero conserva la última lectura buena, que es
        // el contrato del resto del panel.
        return actual === null ? null : { dia: actual, total: dias.length };
    }

    // ------------------------------------------------------------------
    // El calendario promocional, que la página tiene DOS VECES
    // ------------------------------------------------------------------
    // Hasta el 2026-08-28 esto era `claimable: !!doc.querySelector(SEL.calClaim)`
    // —«si hay botón, está por cobrar»— y decía «por reclamar» con el día ya
    // cobrado. El motivo está en el código del propio sitio:
    //
    //     $btn.remove();
    //     $('#claimed-' + day).show();
    //
    // El calendario vive en `#promotional-calendar-container`, OCULTO, y lo que
    // ves al pulsar el icono es una COPIA que `togglePromotionalCalendar()` clona
    // dentro de `.overlay-content`:
    //
    //     $('.overlay-content').html($('#promotional-calendar-container').html());
    //
    // Así que al cobrar hay dos ejemplares de cada día en el documento, y las dos
    // líneas de arriba tocan solo uno: `$btn` es el botón que pulsaste —el de la
    // copia—, y `$('#claimed-N')` resuelve por `getElementById`, o sea el PRIMERO
    // del documento, que también es el de la copia porque `.overlay-content` va
    // antes. **El original no se entera nunca.** Y al cerrar el overlay,
    // `$('.overlay-content').empty()` borra la única prueba de que cobraste.
    //
    // De ahí las tres cosas que hace esto:
    //
    //   1. Mira TODOS los ejemplares y los cruza por `data-day`. Si alguno dice
    //      que está cobrado, está cobrado: cobrar no se deshace.
    //   2. Se apunta el día cobrado, para que cerrar el overlay no lo borre.
    //   3. Decide por lo que se VE, no por lo que existe. El sitio esconde con
    //      `display:none` en línea —es lo que hacen `.show()` y `.hide()` de
    //      jQuery—, así que basta con mirar el atributo `style` propio y el de
    //      sus padres; lo que oculte una hoja de estilo no cuenta, porque el
    //      contenedor original está oculto así y de él SÍ queremos leer.
    const CAL_KEY = 'awa-arp-cal-cobrado';

    function visibleEnLinea(node) {
        if (!node) return false;
        for (let n = node; n && n.nodeType === 1; n = n.parentElement) {
            if (/display:\s*none/i.test(n.getAttribute('style') || '')) return false;
        }
        return true;
    }

    function calCobrados() {
        try {
            const d = JSON.parse(recall(CAL_KEY) || 'null');
            if (!d || d.dia !== utcStamp(Date.now()) || !Array.isArray(d.ids)) return [];
            return d.ids;
        } catch (e) { return []; }
    }

    function apuntarCobrados(ids) {
        const ya = calCobrados();
        const todos = ya.slice();
        ids.forEach((id) => { if (id && todos.indexOf(id) < 0) todos.push(id); });
        if (todos.length !== ya.length) {
            store(CAL_KEY, JSON.stringify({ dia: utcStamp(Date.now()), ids: todos }));
        }
    }

    function readCalendar(doc) {
        const days = doc.querySelectorAll(SEL.calDay);
        if (!days.length) return null;
        const cobrados = calCobrados();
        const porDia = {};
        const vistos = [];
        days.forEach((d, i) => {
            // `data-day` es lo único estable entre los dos ejemplares: el id del
            // botón desaparece con él en cuanto se cobra.
            const clave = d.getAttribute('data-day') || ('n' + i);
            const btn = d.querySelector(SEL.calClaim);
            const marca = d.querySelector(SEL.calDone);
            const id = (btn && btn.getAttribute('data-id'))
                || (marca ? String(marca.id || '').replace(/^claimed-/, '') : '');
            const hecho = visibleEnLinea(marca);
            if (hecho && id) vistos.push(id);
            const previo = porDia[clave] || { hecho: false, boton: false, id: '' };
            porDia[clave] = {
                hecho: previo.hecho || hecho || (!!id && cobrados.indexOf(id) >= 0),
                boton: previo.boton || visibleEnLinea(btn),
                id: previo.id || id,
            };
        });
        apuntarCobrados(vistos);
        const claves = Object.keys(porDia);
        let hechos = 0, porCobrar = 0;
        claves.forEach((k) => {
            if (porDia[k].hecho) hechos++;
            else if (porDia[k].boton) porCobrar++;
        });
        return { total: claves.length, hechos: hechos, claimable: porCobrar > 0 };
    }

    // ------------------------------------------------------------------
    // Tooltips propios
    // ------------------------------------------------------------------
    // Mismo motor que kick-drops-highlighter e indiegala-bulk-join, y por los
    // mismos motivos: caja colgada del <body>, delegación en `document` leyendo
    // el `title` YA PUESTO, y el `title` guardado en un atributo mientras la caja
    // está arriba y devuelto al cerrarla —sigue siendo el respaldo y el nombre
    // accesible—. Así un control se documenta poniéndole su `title` y nada más.
    //
    // Aquí hace más falta que en otros sitios: Alienware Arena usa Bootstrap y
    // pinta sus propios tooltips, que salían por encima de los del navegador.
    const TIP_ID = 'awa-arp-tip';
    const TIP_STASH = 'data-awa-tip';
    // Al ratón se le da un cuarto de segundo: sin retardo, cruzar el panel
    // enciende y apaga seis cajas seguidas. Por teclado sale al instante, porque
    // llegar tabulando ya es intención.
    const TIP_DELAY_MS = 250;
    const TIP_GAP = 10;
    const TIP_MARGIN = 8;
    // Solo lo nuestro. Un `title` de AWA sigue saliendo con la caja del
    // navegador, como hasta ahora.
    const TIP_SCOPE = '#' + WIDGET_ID + ', .awa-keys, .awa-tag, .awa-quest, .awa-vault, .awa-modal';
    const TIP_SELECTOR = '[title], [' + TIP_STASH + ']';

    let _tipEl = null;
    let _tipAnchor = null;
    let _tipTimer = null;

    function _tipNode() {
        if (_tipEl && document.body.contains(_tipEl)) return _tipEl;
        _tipEl = noTraducir(el('div'));
        _tipEl.id = TIP_ID;
        // Es un aviso, y decirlo cuesta un atributo: así un lector de pantalla no
        // lo lee como un párrafo suelto aparecido de la nada.
        _tipEl.setAttribute('role', 'tooltip');
        document.body.appendChild(_tipEl);
        return _tipEl;
    }

    // El peso 600 se reserva para los avisos que son UN VALOR —«15 ARP», «6d 5h»—,
    // no para la prosa. Es la única diferencia entre los dos tipos de aviso, y
    // vive en el texto y no en la caja: dos cajas distintas en el mismo panel se
    // leerían como dos cosas distintas.
    function _tipIsValue(text) {
        return /\d/.test(text) && text.length <= 40;
    }

    // Dos reglas según dónde viva el control, porque el sitio libre no está en el
    // mismo lado:
    //   - En el PANEL, al lado del panel entero y centrada en el control. El panel
    //     es estrecho y sus filas van apiladas, así que una caja encima del control
    //     taparía al de arriba; anclando al panel todos los avisos salen alineados
    //     en la misma columna en vez de bailar. Si a ese lado no cabe, al otro.
    //   - En la página, encima del control y centrada en él. Si arriba no cabe,
    //     debajo.
    function _positionTip(anchor) {
        const box = _tipNode().getBoundingClientRect();
        const a = anchor.getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        const vh = document.documentElement.clientHeight;
        const panel = anchor.closest('#' + WIDGET_ID);
        let left, top;
        if (panel) {
            const p = panel.getBoundingClientRect();
            left = p.left - box.width - TIP_GAP;
            if (left < TIP_MARGIN) left = p.right + TIP_GAP;
            top = a.top + a.height / 2 - box.height / 2;
        } else {
            left = a.left + a.width / 2 - box.width / 2;
            top = a.top - box.height - TIP_GAP;
            if (top < TIP_MARGIN) top = Math.min(a.bottom + TIP_GAP, vh - box.height - TIP_MARGIN);
        }
        left = Math.max(TIP_MARGIN, Math.min(left, vw - box.width - TIP_MARGIN));
        top = Math.max(TIP_MARGIN, Math.min(top, vh - box.height - TIP_MARGIN));
        _tipEl.style.left = Math.round(left) + 'px';
        _tipEl.style.top = Math.round(top) + 'px';
    }

    function showTip(anchor) {
        const text = anchor.getAttribute('title') || anchor.getAttribute(TIP_STASH);
        if (!text) return;
        // Se guarda y se quita el title mientras la caja está arriba, para que el
        // navegador no pinte la suya encima de la nuestra.
        if (anchor.hasAttribute('title')) {
            anchor.setAttribute(TIP_STASH, text);
            anchor.removeAttribute('title');
        }
        const node = _tipNode();
        node.textContent = text;
        node.style.fontWeight = _tipIsValue(text) ? '600' : '400';
        node.classList.add('awa-tip--on');
        _tipAnchor = anchor;
        _positionTip(anchor);
    }

    function hideTip() {
        clearTimeout(_tipTimer);
        if (_tipAnchor && _tipAnchor.hasAttribute(TIP_STASH)) {
            _tipAnchor.setAttribute('title', _tipAnchor.getAttribute(TIP_STASH));
            _tipAnchor.removeAttribute(TIP_STASH);
        }
        _tipAnchor = null;
        if (_tipEl) _tipEl.classList.remove('awa-tip--on');
    }

    function _tipTargetFrom(node) {
        if (!node || !node.closest) return null;
        const scope = node.closest(TIP_SCOPE);
        if (!scope) return null;
        const target = node.closest(TIP_SELECTOR);
        return target && scope.contains(target) ? target : null;
    }

    function bindTips() {
        // La caja se crea ya, y no en el primer hover: así queda marcada como no
        // traducible desde el principio y no hay un salto de medida la primera vez
        // que se coloca.
        _tipNode();
        document.addEventListener('mouseover', (e) => {
            const target = _tipTargetFrom(e.target);
            if (!target || target === _tipAnchor) return;
            hideTip();
            _tipTimer = setTimeout(() => showTip(target), TIP_DELAY_MS);
        });
        document.addEventListener('mouseout', (e) => {
            if (_tipTargetFrom(e.target)) hideTip();
        });
        document.addEventListener('focusin', (e) => {
            const target = _tipTargetFrom(e.target);
            if (target) { hideTip(); showTip(target); }   // por teclado, sin retardo
        });
        document.addEventListener('focusout', hideTip);
        window.addEventListener('scroll', hideTip, { passive: true });
    }

    // Poner el aviso es poner el title, y el motor hace el resto. Se mantiene el
    // nombre corto porque se usa en cada fila.
    function tip(node, text) {
        if (text) {
            node.setAttribute('title', text);
            // Sin esto no hay tooltip por teclado en un div, que es lo que son las
            // filas del panel.
            if (!node.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(node.tagName)) {
                node.setAttribute('tabindex', '0');
            }
        }
        return node;
    }

    // ------------------------------------------------------------------
    // El aviso: un diálogo
    // ------------------------------------------------------------------
    // Aquí hubo un sonido, y se quitó el 2026-08-27 después de tres intentos de
    // hacerlo sonar en Alienware Arena. Lo que se probó y por qué no bastó:
    //
    //   1. **Desbloqueo por gesto.** Al primer clic se reproducía el fichero en
    //      silencio para que el navegador diera por consentido el resto de la
    //      carga. No fue suficiente.
    //   2. **Beep sintetizado de respaldo.** Cae por LO MISMO —la política de
    //      autoplay— así que el respaldo tenía la misma dependencia que aquello
    //      de lo que era respaldo.
    //   3. **Normalizar el fichero.** Picaba a −13 dBFS, once por debajo del que
    //      usa steamgifts-points-value; se subió a −2. Tampoco.
    //
    // Y el dato que cierra la discusión: `steamgifts-points-value` hace MENOS
    // —`new Audio(x).play().catch(()=>{})`, sin desbloqueo ni respaldo— y ahí sí
    // suena. O sea que el problema no está en el código, y desde dentro de la
    // página no hay más palancas: no se puede seguir arreglando lo que no se
    // controla.
    //
    // Es la MISMA conclusión a la que llegó indiegala-bulk-join, y por el mismo
    // camino: allí el sonido entró y salió dos veces antes de quitarse en 1.10.5.
    // Dos sitios distintos, dos veces el mismo final. Lo que alcanza a alguien
    // que no está mirando es un DIÁLOGO, que congela el hilo y hay que cerrar.
    //
    // Quedan tres canales, y ninguno depende de un permiso que no tenemos:
    //   - el diálogo, que interrumpe;
    //   - la marca 👽 en el título, que se ve desde otra pestaña;
    //   - la banda del panel, que se queda hasta que la marcas.

    // El diálogo va en un timeout de cero, y NO es cosmética: `alert()` congela el
    // hilo, así que lo que no esté pintado antes no se ve hasta que lo cierras.
    // Dejarlo para el siguiente turno da tiempo a que el panel se repinte con su
    // banda y a que la marca 👽 esté en el título, de modo que al cerrar el
    // diálogo el aviso sigue estando en algún sitio. El comentario equivalente
    // lleva años escrito en indiegala-bulk-join.
    //
    // Y NO SALE EN UNA PESTAÑA DE FONDO. El navegador se queda el `alert()` de una
    // pestaña que no estás mirando: no lo pinta, y la llamada vuelve sin haber
    // enseñado nada. O sea que el aviso se gastaba justo cuando más falta hacía
    // —el aviso existe para cuando NO estás mirando— y desde dentro no se puede
    // traer la pestaña al frente: `window.focus()` lo ignoran todos.
    //
    // Así que se espera. El texto se guarda y sale en cuanto vuelves a la pestaña,
    // que es cuando un diálogo puede hacer su trabajo. Mientras tanto llaman los
    // otros dos canales, que sí se ven desde fuera: el título y el favicon.
    let _dialogoPendiente = null;

    function dialogo(texto) {
        if (!texto) return;
        if (document.hidden) { _dialogoPendiente = texto; return; }
        setTimeout(() => {
            try { alert(texto); } catch (e) { /* sin diálogos */ }
        }, 0);
    }

    // Al volver a la pestaña. Se consume: un diálogo aplazado sale una vez.
    function soltarDialogoPendiente() {
        if (document.hidden || !_dialogoPendiente) return;
        const texto = _dialogoPendiente;
        _dialogoPendiente = null;
        dialogo(texto);
    }

    // ------------------------------------------------------------------
    // La pestaña: título y favicon
    // ------------------------------------------------------------------
    // Los dos canales que se ven SIN estar en la pestaña, que es justo donde el
    // sonido no llegaba y el diálogo se queda esperando. Es el patrón de toda la
    // vida —el de Gmail y el de Slack—: la tira de pestañas es el único sitio de
    // la pantalla que sigue ahí cuando estás en otra cosa.
    //
    // El alienígena y no un reloj: entre veinte pestañas, lo que hace que la
    // encuentres de un vistazo es que la marca sea RECONOCIBLE como este sitio,
    // no que describa el motivo. El motivo ya lo cuenta el panel al volver.
    const TITLE_MARK = '👽';
    let tituloBase = null;

    // Un SVG y no un canvas. El favicon del sitio vive en media.alienwarearena.com
    // —otro origen—, así que dibujarlo en un canvas lo mancha y `toDataURL()`
    // lanza: no se puede componer una insignia ENCIMA del suyo. Y un canvas
    // tampoco hace falta: un `data:` con SVG vale de favicon desde hace años y es
    // una cadena, o sea que se puede comprobar sin pintar nada.
    const FAVICON_ID = 'awa-arp-favicon';
    const FAVICON_SVG = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        + '<rect width="64" height="64" rx="14" fill="#11161d"/>'
        + '<circle cx="52" cy="12" r="10" fill="#ffcf66"/>'
        + '<text x="30" y="48" font-size="40" text-anchor="middle">👽</text></svg>');

    // Los iconos del sitio se DESACTIVAN quitándoles el `rel`, no se borran: así
    // el nodo sigue donde estaba —si el sitio repinta la cabecera, no le falta
    // nada— y devolverlos es exacto. AWA trae cuatro (48, 32, 16 y el .ico).
    function marcarFavicon() {
        try {
            if (document.getElementById(FAVICON_ID)) return;
            document.querySelectorAll('link[rel~="icon"]').forEach((l) => {
                l.setAttribute('data-awa-icon-rel', l.getAttribute('rel') || 'icon');
                l.removeAttribute('rel');
            });
            const link = el('link');
            link.id = FAVICON_ID;
            link.rel = 'icon';
            link.type = 'image/svg+xml';
            link.href = FAVICON_SVG;
            (document.head || document.documentElement).appendChild(link);
        } catch (e) { /* sin cabecera */ }
    }

    function limpiarFavicon() {
        try {
            const nuestro = document.getElementById(FAVICON_ID);
            if (nuestro) nuestro.remove();
            document.querySelectorAll('link[data-awa-icon-rel]').forEach((l) => {
                l.setAttribute('rel', l.getAttribute('data-awa-icon-rel'));
                l.removeAttribute('data-awa-icon-rel');
            });
        } catch (e) { /* sin cabecera */ }
    }

    function marcarTitulo() {
        marcarFavicon();
        if (tituloBase !== null) return;
        try {
            tituloBase = document.title;
            document.title = TITLE_MARK + ' ' + tituloBase;
        } catch (e) { tituloBase = null; }
    }

    function limpiarTitulo() {
        limpiarFavicon();
        // El diálogo aplazado se va con la marca: si ya lo diste por visto, no
        // tiene ningún sentido que salte al volver a la pestaña.
        _dialogoPendiente = null;
        if (tituloBase === null) return;
        try { document.title = tituloBase; } catch (e) { /* sin título */ }
        tituloBase = null;
    }

    // El título no es nuestro. Si el sitio lo reescribe, la marca se pierde en
    // silencio, así que se vuelve a poner encima de lo que haya dejado él.
    function vigilarTitulo() {
        if (tituloBase === null) return;
        if (document.title.indexOf(TITLE_MARK) === 0) return;
        tituloBase = document.title;
        try { document.title = TITLE_MARK + ' ' + tituloBase; } catch (e) { /* sin título */ }
    }

    function alertsOn() { return recall(ALERT_KEY) === '1'; }

    // -------- La carrera hacia el tope: tiempo en el sitio y Twitch --------
    // Los dos avisos de tope dicen «ya puedes parar», y para eso hacen falta dos cosas que el
    // panel no tenía: saber que el tope se ALCANZÓ —no que ya estaba alcanzado— y releer con
    // la pestaña de fondo mientras te acercas, porque Twitch se ve en otra pestaña.
    //
    // Por eso se apunta cada lectura, en localStorage y no en memoria: lee una sola pestaña
    // por navegador (ver REFRESH_KEY), y la que decida el aviso puede no ser la que leyó la
    // vez anterior. Por contador: `abajo` (se vio por debajo del tope HOY), `v` y `at` (lo
    // último leído y cuándo), `subioEn` (la última lectura que lo vio subir), `ritmo` (puntos
    // por ms entre esa lectura y la anterior), `falta` (puntos hasta el tope) y `lleno`.
    function leerCarrera(hoy) {
        try {
            const c = JSON.parse(recall(CARRERA_KEY) || 'null');
            return c && c.dia === hoy ? c : null;
        } catch (e) { return null; }
    }

    // El tope de cada uno es el de HOY, también si un artefacto lo sube:
    //
    //   - Tiempo en el sitio: `timeOnSiteCap` ya llega subido (Ba`li Arches lo puso en 6 y
    //     luego en 7 en cuanto se equipó), así que basta con comparar.
    //   - Twitch: el sitio NO da el tope. `totalPoints` se queda en 15 y el extra del
    //     artefacto llega aparte, en `bonusPoints`, al mismo ritmo. Lo único que dice «ya
    //     está» es `underCap: false`, que solo llega con el extra cobrado (ver TWITCH_CAP).
    //     Por eso aquí no se compara con 15, y sin `dailyArpData` no se apunta nada: el
    //     respaldo de texto pasa por Weglot y no vale para decidir un aviso.
    //
    // Lo que falta de Twitch solo se sabe hasta 15; pasado eso se cuenta 1, que es lo más
    // prudente —lee pronto— para un extra cuyo tamaño no se conoce.
    function anotarCarrera(d) {
        if (!d || typeof d.at !== 'number') return;
        const hoy = utcStamp(d.at);
        let c = leerCarrera(hoy);
        if (!c) c = { dia: hoy };
        const uno = (clave, v, lleno, falta) => {
            const p = c[clave] || {};
            // Una copia de la caché o de otra pestaña puede ser MÁS VIEJA que lo apuntado.
            if (p.at && d.at <= p.at) return;
            const n = { abajo: !!p.abajo || !lleno, v: v, at: d.at, lleno: lleno, falta: falta,
                subioEn: p.subioEn || 0, ritmo: p.ritmo || 0 };
            if (typeof p.v === 'number' && p.at && v > p.v) {
                n.subioEn = d.at;
                n.ritmo = (v - p.v) / (d.at - p.at);
            }
            c[clave] = n;
        };
        if (typeof d.tos === 'number' && typeof d.tosMax === 'number') {
            uno('tos', d.tos, d.tos >= d.tosMax, Math.max(0, d.tosMax - d.tos));
        }
        if (d.twitchKnown && typeof d.twitch === 'number') {
            uno('twitch', d.twitch, !!d.twitchDone, d.twitch < TWITCH_CAP ? TWITCH_CAP - d.twitch : 1);
        }
        store(CARRERA_KEY, JSON.stringify(c));
    }

    // Cada cuánto releer mientras uno de los dos contadores corre hacia su tope con su aviso
    // pendiente, o null si ninguno corre. Es la segunda excepción a «pestaña oculta, nada»
    // (ver revisarRefresco), y por eso se acota por los dos lados:
    //
    //   - Solo mientras SUBE. Un contador que no se movió en la última media hora se da por
    //     parado (CARRERA_PARADA_MS): dejaste de ver Twitch, o el sitio no cuenta el tiempo
    //     con la pestaña de fondo. Las lecturas se acaban solas en vez de durar todo el día.
    //   - Al ritmo medido. Se lee cuando debería llegar al tope, nunca antes de 5 minutos ni
    //     después de 15. Y si la última lectura no lo vio subir, al paso normal de 15: no hay
    //     prisa por confirmar que algo está quieto.
    //
    // Twitch de 0 a 15 son unos 40 minutos, o sea cuatro o cinco lecturas.
    function cadenciaCarrera(ahora) {
        if (!alertsOn()) return null;
        const hoy = utcStamp(ahora);
        const c = leerCarrera(hoy);
        if (!c) return null;
        let cada = null;
        [['tos', VISTO_TOPE_TOS_KEY], ['twitch', VISTO_TOPE_TWITCH_KEY]].forEach(([k, visto]) => {
            const p = c[k];
            if (!p || p.lleno || !p.subioEn || recall(visto) === hoy) return;
            if (ahora - p.subioEn > CARRERA_PARADA_MS) return;
            const eta = p.at > p.subioEn || !(p.ritmo > 0) ? REFRESH_MS : p.falta / p.ritmo;
            const este = Math.max(ALERT_REFRESH_MS, Math.min(REFRESH_MS, eta));
            cada = cada === null ? este : Math.min(cada, este);
        });
        return cada;
    }

    // Si queda algún tope por alcanzar con su aviso pendiente, aunque no se haya visto subir.
    // Es lo que permite que la carrera ARRANQUE con la pestaña de fondo (ver revisarRefresco):
    // abres AWA, te vas a Twitch, y la pestaña de AWA no ha visto subir nada todavía.
    function topePendiente(ahora) {
        if (!alertsOn()) return false;
        const hoy = utcStamp(ahora);
        const c = leerCarrera(hoy);
        if (!c) return false;
        return (c.tos && !c.tos.lleno && recall(VISTO_TOPE_TOS_KEY) !== hoy)
            || (c.twitch && !c.twitch.lleno && recall(VISTO_TOPE_TWITCH_KEY) !== hoy) || false;
    }

    // La constancia de lo que ha sonado y aún no se ha marcado como visto:
    // `{ avisos: [{tipo, etiquetas, hasta, cada}], sonoEn }`. Vive en
    // localStorage para sobrevivir a cambiar de página —un aviso que se pierde al
    // navegar es un sonido que te perdiste, no un aviso— y para que con tres
    // pestañas abiertas suene una vez y no tres.
    function leerAviso() {
        try {
            const a = JSON.parse(recall(AVISO_KEY) || 'null');
            // Ilegible, vacío o con la forma vieja: se borra en vez de quedarse
            // pegado. Sin esto, quien venga de una versión anterior arrastraría un
            // valor muerto que nunca se limpia.
            if (!a || !a.avisos || !a.avisos.length) {
                if (recall(AVISO_KEY)) store(AVISO_KEY, null);
                return null;
            }
            // Cada uno se retira solo al pasar SU hora: avisar de un día que ya
            // acabó no sirve de nada.
            const vivos = a.avisos.filter((x) => x && typeof x.hasta === 'number' && Date.now() <= x.hasta);
            if (!vivos.length) { store(AVISO_KEY, null); return null; }
            return { avisos: vivos, sonoEn: a.sonoEn || 0 };
        } catch (e) { return null; }
    }

    function guardarAviso(avisos, sonoEn) {
        store(AVISO_KEY, JSON.stringify({ avisos: avisos, sonoEn: sonoEn }));
    }

    // Marcar como visto es lo ÚNICO que calla un aviso antes de que caduque su
    // ventana. Por eso escribe aquí las marcas de cada tipo, y no al sonar.
    function marcarVisto() {
        const a = leerAviso();
        if (a) {
            const now = new Date();
            a.avisos.forEach((x) => {
                if (x.tipo === 'dawn') store(VISTO_DAWN_KEY, utcStamp(now.getTime()));
                else if (x.tipo === 'day') store(VISTO_DIA_KEY, utcStamp(now.getTime()));
                else if (x.tipo === 'week') store(VISTO_SEMANA_KEY, utcDate(now.getTime() + msToWeekReset(now)));
                else if (x.tipo === 'store') store(VISTO_TIENDA_KEY, String(x.hasta));
                else if (x.tipo === 'tosfull') store(VISTO_TOPE_TOS_KEY, utcStamp(now.getTime()));
                else if (x.tipo === 'twitchfull') store(VISTO_TOPE_TWITCH_KEY, utcStamp(now.getTime()));
                // La boveda no lleva marca de «visto»: se DESARMA. El recordatorio
                // era para un instante concreto y ese instante ya pasó, asi que
                // guardarlo como visto seria dejar basura que nadie vuelve a mirar.
                else if (x.tipo === 'auction') desarmarVault();
                else if (x.tipo === 'storeopen') desarmarTienda();
            });
        }
        store(AVISO_KEY, null);
        limpiarTitulo();
        // Y se suelta la memoria de qué tanda ya abrió diálogo aquí: si no, tras
        // rearmar la casilla el aviso volvería sin su diálogo.
        _dialogoEn = '';
    }

    // Lo contrario de marcarVisto: borra las marcas de «visto» y la constancia, de modo
    // que los avisos que tocarían ahora vuelven a tocar. Lo usa la casilla.
    // Ojo: esto NO toca la campana del Game Vault. La casilla del pie y la campana
    // son dos permisos separados (ver evaluarAvisos), asi que apagar y encender la
    // casilla no puede desarmar un recordatorio que el usuario puso aparte.
    function olvidarVistos() {
        store(VISTO_DAWN_KEY, null);
        store(VISTO_DIA_KEY, null);
        store(VISTO_SEMANA_KEY, null);
        store(VISTO_TIENDA_KEY, null);
        store(VISTO_TOPE_TOS_KEY, null);
        store(VISTO_TOPE_TWITCH_KEY, null);
        store(AVISO_KEY, null);
        limpiarTitulo();
        // Y se suelta la memoria de qué tanda ya abrió diálogo aquí: si no, tras
        // rearmar la casilla el aviso volvería sin su diálogo.
        _dialogoEn = '';
    }

    // El día del sitio que se estaba viendo la última vez que se miró. Sirve SOLO
    // para releer al cruzar la medianoche: el aviso de amanecer ya no depende de
    // observar el cambio, sino de estar dentro de sus primeros treinta minutos
    // —que es lo mismo pero sin perderse si abres la pestaña a las 00:10—.
    let _diaVisto = utcStamp(Date.now());

    function amaneció() {
        const hoy = utcStamp(Date.now());
        if (hoy === _diaVisto) return false;
        _diaVisto = hoy;
        return true;
    }

    // Qué avisos están VIVOS ahora mismo: su ventana abierta, su condición
    // cumplida y sin marcar como vistos. No decide si suena —eso es de más
    // abajo—, solo dice qué hay.
    function avisosVivos(daily, pass, pendientes, now) {
        const vivos = [];
        const hoy = utcStamp(now.getTime());
        const left = msToDailyReset(now);
        const ventana = ALERT_MINUTES * 60 * 1000;

        // 1. Empieza el día. Su ventana NO son los primeros treinta minutos: es
        //    TODO el día, hasta que lo marques. Un aviso que solo existe entre
        //    las 00:00 y las 00:30 UTC se lo pierde quien no tenga el sitio
        //    abierto a esa hora —o sea, casi todo el mundo casi siempre—, y el
        //    aviso está justo para eso: para que al entrar sepas que hay tareas
        //    nuevas. No pide datos: «empieza el día» es cierto se pueda leer el
        //    sitio o no, y al cruzar la medianoche la relectura puede no haber
        //    llegado.
        //
        //    La única hora en que se calla es la última media hora, que es la
        //    ventana del aviso contrario. «Empieza un día nuevo» a las 23:40 no
        //    es que llegue tarde: es que dice lo contrario de lo que pasa, y
        //    además saldría en la misma banda que «se acaba el día».
        //
        //    Insiste cada cinco minutos mientras es NOTICIA —la primera media
        //    hora— y cada media hora el resto del día. A cinco minutos durante
        //    veinticuatro horas serían casi trescientos avisos.
        const reciente = 24 * 60 * 60 * 1000 - left < ventana;
        if (left > ventana && recall(VISTO_DAWN_KEY) !== hoy) {
            vivos.push({ tipo: 'dawn', etiquetas: [], hasta: now.getTime() + left,
                cada: reciente ? ALERT_REPEAT_MS : ALERT_REPEAT_WEEK_MS });
        }

        // 1b. Las seis horas antes de que cierre la Tienda de Batalla, si quedan fichas. Es la
        //     única fecha en que se pierden (ver conTienda), y como gastarlas es un clic y no una
        //     partida, seis horas sobran. No pide datos del día: solo el pase.
        const cierraTienda = pass && pass.storeClosesAt ? pass.storeClosesAt - now.getTime() : null;
        if (cierraTienda !== null && cierraTienda > 0 && cierraTienda <= ALERT_WEEK_HOURS * 60 * 60 * 1000
            && fichasDe(pass) && recall(VISTO_TIENDA_KEY) !== String(pass.storeClosesAt)) {
            vivos.push({ tipo: 'store', etiquetas: [], hasta: pass.storeClosesAt, cada: ALERT_REPEAT_WEEK_MS });
        }

        if (!daily) return vivos;

        // 2. Las seis horas antes de que acabe la semana de Steam.
        const paraLaSemana = msToWeekReset(now);
        const semana = utcDate(now.getTime() + paraLaSemana);
        if (paraLaSemana <= ALERT_WEEK_HOURS * 60 * 60 * 1000
            && pendientes.indexOf('qSteam') >= 0
            && recall(VISTO_SEMANA_KEY) !== semana) {
            vivos.push({ tipo: 'week', etiquetas: [t('qSteam')],
                hasta: now.getTime() + paraLaSemana, cada: ALERT_REPEAT_WEEK_MS });
        }

        // 3. La media hora antes de que acabe el día. Lo de Steam NO entra: tiene
        //    su propio aviso, y meterlo aquí sonaría cada noche de la semana por
        //    algo que no vence hasta el lunes.
        if (left <= ventana && recall(VISTO_DIA_KEY) !== hoy) {
            // Ni lo de Steam ni el evento comunitario: los dos salen en amarillo
            // porque hay algo que hacer, pero ninguno de los dos vence ESTA noche.
            // El evento dura una o dos semanas, asi que meterlo aqui seria repetir
            // el mismo aviso cada noche durante ocho dias por algo que no corre
            // prisa hoy — que es exactamente lo que se evito con `qSteam`.
            const delDia = pendientes.filter((k) => k !== 'qSteam' && k !== 'evento');
            // Las fichas del pase ya NO entran aquí. Hasta 1.3.8 se avisaba de ellas la noche en
            // que cerraba el pase, que es justo cuando la tienda ABRE: avisaba de gastar algo que
            // todavía no se podía gastar, y callaba el día en que de verdad se borraban. Tienen
            // su propio aviso, arriba, con la fecha de cierre de la tienda.
            if (delDia.length) {
                vivos.push({ tipo: 'day', etiquetas: delDia.map((k) => t(k)),
                    hasta: now.getTime() + left, cada: ALERT_REPEAT_MS });
            }
        }

        // 4. Los topes del día: tiempo en el sitio y Twitch. Son los únicos avisos de buenas
        //    noticias —«ya puedes parar»—, y por eso solo saltan si el tope se ALCANZÓ con el
        //    panel mirando: tiene que haberlo visto por debajo hoy (`abajo`, ver
        //    anotarCarrera). Si entras con todo hecho, la línea ya sale en verde, y avisarte
        //    de algo de esta mañana en cada página que abras sería ruido.
        //
        //    El tope es el de hoy con los artefactos incluidos: el de tiempo en el sitio viene
        //    subido en `tosMax`, y el de Twitch solo se sabe alcanzado cuando el sitio dice
        //    `underCap: false`, con el extra ya cobrado. Nunca al llegar a 15.
        //
        //    Hasta el final del día, que es cuando el tope deja de ser noticia, e insiste al
        //    paso lento: no hay nada que se pierda si lo ves tarde.
        const carrera = utcStamp(daily.at || 0) === hoy ? leerCarrera(hoy) : null;
        if (carrera && carrera.tos && carrera.tos.abajo
            && typeof daily.tos === 'number' && typeof daily.tosMax === 'number'
            && daily.tos >= daily.tosMax && recall(VISTO_TOPE_TOS_KEY) !== hoy) {
            vivos.push({ tipo: 'tosfull', etiquetas: [t('balance', { v: nf.format(daily.tos) })],
                hasta: now.getTime() + left, cada: ALERT_REPEAT_WEEK_MS });
        }
        if (carrera && carrera.twitch && carrera.twitch.abajo
            && daily.twitchKnown && daily.twitchDone && typeof daily.twitch === 'number'
            && recall(VISTO_TOPE_TWITCH_KEY) !== hoy) {
            vivos.push({ tipo: 'twitchfull', etiquetas: [t('balance', { v: nf.format(daily.twitch) })],
                hasta: now.getTime() + left, cada: ALERT_REPEAT_WEEK_MS });
        }
        return vivos;
    }

    function tiposDe(avisos) { return avisos.map((a) => a.tipo).sort().join(','); }

    // Qué tanda de avisos ya abrió diálogo EN ESTA CARGA de la página. Vive en
    // memoria a propósito, y ahí está el fallo que arregla: la constancia vive en
    // localStorage y SOBREVIVE a cambiar de página, así que decidir el diálogo
    // con ella lo hacía salir la primerísima vez y nunca más. Si el primero te
    // pilló en otra pestaña, ya no lo veías —y tocar la casilla lo «arreglaba»
    // solo de rebote, porque borra la constancia—.
    //
    // Con esto, cada página que abras con un aviso sin marcar te lo dice una vez.
    // Es más insistente, y es lo correcto: el diálogo es el ÚNICO canal que
    // interrumpe, y lo que lo calla —marcar la banda— está a un clic.
    let _dialogoEn = '';

    // El texto de un aviso, en un solo sitio: lo usan la banda del panel y el
    // diálogo. Tenerlo dos veces es cómo el tooltip acabó mintiendo (§14.x).
    function textoAviso(a) {
        return [t('avi' + a.tipo)].concat(a.etiquetas.length
            ? [a.etiquetas.join(' · ')] : []).join(' — ');
    }

    // Decide si suena. Devuelve true cuando ha sonado, para que el panel repinte:
    // la banda del aviso no existía cuando se dibujó.
    function evaluarAvisos(daily, cal, pass, discord, pendientes) {
        const now = new Date();
        // Dos consentimientos distintos, y por eso se suman en vez de compartir
        // guarda: los avisos del dia dependen de la casilla del pie, y el de la
        // boveda depende de que hayas pulsado SU campana. Pedir las dos cosas
        // haria que armar la campana no sirviera de nada con la casilla apagada,
        // que es justo lo contrario de lo que armarla significa.
        const vivos = (alertsOn() ? avisosVivos(daily, pass, pendientes, now) : [])
            .concat(avisoVault(now)).concat(avisoTienda(now));
        const guardado = leerAviso();

        if (!vivos.length) {
            // Fuera de ventana, pero la banda se queda si no la has marcado: la
            // ventana limita el RUIDO, no el recordatorio.
            if (!guardado && !vivos.length && !recall(AVISO_KEY)) {
                try {
                    const left = msToDailyReset(now);
                    if (left <= ALERT_MINUTES * 60 * 1000) {
                        console.warn('[AWA-ARP] se acaba el día, pero no queda nada del día pendiente:', {
                            minutosParaElReinicio: Math.round(left / 60000),
                            enAmarillo: pendientes,
                            horasParaLaSemanaDeSteam: Math.round(msToWeekReset(now) / 3600000),
                        });
                    }
                } catch (e) { /* sin consola */ }
            }
            return false;
        }

        // Suena si es la primera vez, si ha cambiado QUÉ está vivo, o si ya toca
        // recordarlo. El intervalo lo manda el aviso más impaciente de los vivos.
        const cada = Math.min.apply(null, vivos.map((a) => a.cada));
        const cambio = !guardado || tiposDe(guardado.avisos) !== tiposDe(vivos);
        const toca = cambio || (Date.now() - guardado.sonoEn >= cada);
        guardarAviso(vivos, toca ? Date.now() : guardado.sonoEn);

        // El diálogo NO se abre aquí: lo abre quien pinta la banda (ver
        // renderDaily). Los dos dicen lo mismo, así que salen del mismo sitio.
        if (!toca) return false;
        marcarTitulo();
        return true;
    }

    // ------------------------------------------------------------------
    // Ficha del script
    // ------------------------------------------------------------------
    // La misma forma que en los demás scripts del catálogo, y por los mismos
    // motivos: cabecera fija con la ficha en dos columnas, cuerpo con la prosa
    // que SÍ scrollea —si scrollease la caja entera se iría el título y habría
    // que bajar hasta el final para encontrar el botón—, y un «Aceptar» centrado.
    // El alto no es fijo porque la descripción cambia de largo con el idioma.
    function openInfo() {
        if (document.getElementById('awa-arp-modal')) return;

        const overlay = noTraducir(el('div'));
        overlay.id = 'awa-arp-modal';
        overlay.className = 'awa-modal';
        const box = el('div', 'awa-modal__box');
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', t('infoTitle'));

        const head = el('div', 'awa-modal__head');
        head.appendChild(el('div', 'awa-modal__title', t('infoTitle')));

        const meta = el('div', 'awa-modal__meta');
        [
            [t('infoName'), 'Alienware Arena ARP Tracker', null],
            [t('infoVersion'), SCRIPT_VERSION, null],
            [t('infoAuthor'), 'g31w0fw0rld', null],
            [t('infoGitHub'), 'github.com/g31w0fw0rld/alienware-arena-arp-tracker', 'https://github.com/g31w0fw0rld/alienware-arena-arp-tracker'],
            ['☕ Ko-fi:', 'ko-fi.com/g31w0fw0rld', 'https://ko-fi.com/g31w0fw0rld'],
        ].forEach(([label, value, href]) => {
            meta.appendChild(el('div', 'awa-modal__k', label));
            const v = el('div', 'awa-modal__v');
            if (href) {
                const a = el('a', null, value);
                a.href = href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                v.appendChild(a);
            } else v.textContent = value;
            meta.appendChild(v);
        });
        head.appendChild(meta);
        box.appendChild(head);
        box.appendChild(el('div', 'awa-modal__hr'));

        const body = el('div', 'awa-modal__body');
        [
            [t('infoDescription'), [t('infoDescriptionText')]],
            // Los cinco párrafos de «cómo funciona esto» viven aquí, que es donde
            // caben: son lo que no se puede explicar en un tooltip de una línea.
            [t('title'), [t('mDaily'), t('mQuests'), t('mQuestTime'), t('mEvento'), t('mTwitch'), t('mTopes'), t('mSim'), t('mPassPage'), t('mLate')]],
            [t('infoPrivacy'), [t('infoPrivacyText'), t('mIntro')]],
        ].forEach(([titulo, parrafos], n) => {
            const h = el('div', 'awa-modal__h');
            // Sin los dos puntos: ya no encabeza una línea, encabeza un bloque. Se
            // quitan también los de ancho completo del chino y el espacio previo
            // del francés.
            h.textContent = String(titulo).replace(/\s*[:：]\s*$/, '');
            if (n) h.classList.add('awa-modal__h--sep');
            body.appendChild(h);
            parrafos.forEach((texto) => body.appendChild(el('p', null, texto)));
        });
        box.appendChild(body);
        box.appendChild(el('div', 'awa-modal__hr'));

        const foot = el('div', 'awa-modal__foot');
        const ok = el('button', 'awa-modal__btn', t('accept'));
        foot.appendChild(ok);
        box.appendChild(foot);

        overlay.appendChild(box);
        document.body.appendChild(overlay);

        const cerrar = () => {
            hideTip();
            document.removeEventListener('keydown', esc);
            overlay.classList.remove('awa-modal--on');
            setTimeout(() => overlay.remove(), 180);
        };
        function esc(e) { if (e.key === 'Escape') cerrar(); }
        ok.addEventListener('click', cerrar);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar(); });
        document.addEventListener('keydown', esc);

        // La animación necesita un cuadro con la clase puesta antes de quitarla.
        setTimeout(() => overlay.classList.add('awa-modal--on'), 10);
        // Sin esto el foco se queda en el ℹ️ del panel, detrás del overlay.
        setTimeout(() => ok.focus(), 140);
    }

    // ------------------------------------------------------------------
    // Simulador del pase: el modal
    // ------------------------------------------------------------------
    // La misma caja que la ficha —cabecera fija, cuerpo que scrollea, «Aceptar»—, y en la cabecera
    // los cuatro datos que no dependen de las casillas: lo que falta, lo que pone el propio pase,
    // cuándo cierra y cuánto ARP al día hace falta. Abajo, una casilla por fuente y el veredicto, que
    // se rehace al tocar cualquiera. Las casillas no se guardan: cada vez arranca en «así como vas».
    function openSim(pass, daily) {
        if (document.getElementById(SIM_ID)) return;

        const overlay = noTraducir(el('div'));
        overlay.id = SIM_ID;
        overlay.className = 'awa-modal awa-sim';
        const box = el('div', 'awa-modal__box');
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', t('simTitle'));
        const head = el('div', 'awa-modal__head');
        head.appendChild(el('div', 'awa-modal__title', t('simTitle')));
        const meta = el('div', 'awa-modal__meta');
        head.appendChild(meta);
        box.appendChild(head);
        box.appendChild(el('div', 'awa-modal__hr'));
        const body = el('div', 'awa-modal__body');
        body.appendChild(el('p', 'awa-sim__note', t('simLoading')));
        box.appendChild(body);
        box.appendChild(el('div', 'awa-modal__hr'));
        const foot = el('div', 'awa-modal__foot');
        const ok = el('button', 'awa-modal__btn', t('accept'));
        foot.appendChild(ok);
        box.appendChild(foot);
        overlay.appendChild(box);
        document.body.appendChild(overlay);

        const cerrar = () => {
            hideTip();
            document.removeEventListener('keydown', esc);
            overlay.classList.remove('awa-modal--on');
            setTimeout(() => overlay.remove(), 180);
        };
        function esc(e) { if (e.key === 'Escape') cerrar(); }
        ok.addEventListener('click', cerrar);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar(); });
        document.addEventListener('keydown', esc);
        setTimeout(() => overlay.classList.add('awa-modal--on'), 10);
        setTimeout(() => ok.focus(), 140);

        // Sin `pasos` —una caché de antes del simulador, o la página del pase con Weglot convirtiendo
        // el «5/30» de un hito en «30 de mayo»— se pide la página al servidor, que lo manda sin
        // traducir. Lo que no llegue se queda como estaba y el simulador lo dice.
        const conPasos = pass && Array.isArray(pass.pasos) ? Promise.resolve(pass)
            : pass && pass.url
                ? pedir(pass.url).then((h) => fusionar(pass, readPass(new DOMParser().parseFromString(h, 'text/html'))))
                    .catch(() => pass)
                : Promise.resolve(pass);
        Promise.all([conPasos, getFuentes()]).then(([p, fu]) => {
            if (overlay.isConnected) pintarSim(meta, body, p, fu, daily);
        });
    }

    function pintarSim(meta, body, pass, fu, daily) {
        body.textContent = '';
        const nf1 = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 });
        const corta = (ms) => {
            try { return new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' }).format(new Date(ms)); }
            catch (e) { return new Date(ms).toLocaleDateString(); }
        };
        const fila = (k, v) => {
            meta.appendChild(el('div', 'awa-modal__k', k));
            meta.appendChild(el('div', 'awa-modal__v', v));
        };
        const pasos = pass && Array.isArray(pass.pasos) ? pass.pasos : null;
        if (!pasos || !pass.endsAt) {
            body.appendChild(el('p', 'awa-sim__warn', t('simNoSteps')));
            return;
        }
        if (!pasos.length) {
            body.appendChild(el('div', 'awa-sim__res awa-sim__res--ok', t('simDone')));
            return;
        }

        const ms = pass.endsAt - Date.now();
        const falta = pasos.reduce((a, p) => a + p.falta, 0);
        const bonos = pasos.reduce((a, p) => a + (p.arp || 0), 0);
        const sinCifra = pasos.filter((p) => p.arp === null).length;
        const base = proyectarPase(pasos, 0, ms);
        fila(t('simLeftK'), t('simLeftV', { f: nf.format(falta), n: nf.format(pass.hito || pasos[0].n), t: nf.format(pass.hitos || pasos[pasos.length - 1].n) }));
        fila(t('simBoostK'), t('simBoostV', { v: nf.format(bonos) }) + (sinCifra ? ' · ' + t('simBoostUnk', { n: nf.format(sinCifra) }) : ''));
        fila(t('simEndK'), t('simEndV', { d: corta(pass.endsAt), v: fmtCountdown(ms) }));
        fila(t('simNeedK'), base.necesario === null ? '—' : t('simPerDay', { v: nf1.format(base.necesario) }));

        if (pass.started === false) body.appendChild(el('p', 'awa-sim__warn', t('simNotStarted')));
        if (!fu) body.appendChild(el('p', 'awa-sim__warn', t('simNoLog')));

        const h = el('div', 'awa-modal__h', t('simSources'));
        body.appendChild(h);
        const lista = el('div', 'awa-sim__list');
        body.appendChild(lista);
        const res = el('div', 'awa-sim__res');
        res.setAttribute('aria-live', 'polite');

        const filas = filasSim(fu, daily);
        const rehacer = () => {
            const ritmo = filas.reduce((a, f) => a + (f.marcado ? f.valor : 0), 0);
            const r = proyectarPase(pasos, ritmo, ms);
            const v = nf1.format(ritmo);
            if (r.completo) {
                res.className = 'awa-sim__res awa-sim__res--ok';
                res.textContent = t('simYes', {
                    v: v, d: corta(Date.now() + r.enDias * 864e5),
                    n: nf.format(Math.max(0, Math.floor(ms / 864e5 - r.enDias))),
                });
            } else {
                res.className = 'awa-sim__res awa-sim__res--ko';
                res.textContent = t('simNo', {
                    v: v, h: nf.format(r.hito), p: nf.format(r.lleva), c: nf.format(r.meta),
                    f: nf1.format(r.faltaDia === null ? 0 : r.faltaDia),
                });
            }
        };
        filas.forEach((f) => {
            const row = el('label', 'awa-sim__row');
            const caja = el('input');
            caja.type = 'checkbox';
            caja.checked = f.marcado;
            caja.setAttribute('data-fuente', f.k);
            caja.addEventListener('change', () => { f.marcado = caja.checked; rehacer(); });
            row.appendChild(caja);
            row.appendChild(el('span', 'awa-sim__k', f.etiqueta));
            row.appendChild(el('span', 'awa-sim__v' + (f.propio ? '' : ' awa-sim__v--tipico'),
                (f.propio ? '' : '≈') + t('simPerDay', { v: nf1.format(f.valor) })));
            tip(row, f.tip + (f.extra ? ' ' + f.extra : ''));
            lista.appendChild(row);
        });
        body.appendChild(res);
        body.appendChild(el('p', 'awa-sim__note', t('simNote', { d: nf.format(fu ? fu.dias : SIM_DIAS) })));
        rehacer();
    }

    // ------------------------------------------------------------------
    // Panel
    // ------------------------------------------------------------------
    function line(label, value, tipText, tone) {
        const row = el('div', 'awa-w__line' + (tone ? ' awa-w__line--' + tone : ''));
        row.appendChild(el('span', 'awa-w__k', label));
        row.appendChild(el('span', 'awa-w__v', value));
        return tip(row, tipText);
    }

    function readPos() {
        const v = recall(POS_KEY);
        return POSITIONS.indexOf(v) >= 0 ? v : 'tr';
    }

    function applyPos(box, pos) {
        POSITIONS.forEach((p) => box.classList.remove('awa-w--' + p));
        box.classList.add('awa-w--' + pos);
    }

    function buildWidget(acc, alCambiarAlerta) {
        const box = noTraducir(el('div'));
        box.id = WIDGET_ID;
        applyPos(box, readPos());

        const head = el('div', 'awa-w__head');
        head.appendChild(el('strong', 'awa-w__title', t('title')));

        const tools = el('div', 'awa-w__tools');
        // El panel arranca arriba a la derecha y no abajo, porque abajo a la
        // derecha vive el selector de idiomas de AWA —fijo, y se despliega hacia
        // arriba—, y abajo a la izquierda su botón de cookies. Este botón rota
        // por las cuatro esquinas por si en alguna página estorba igual.
        const mover = el('button', 'awa-w__btn', '⤡');
        tip(mover, t('move'));
        mover.addEventListener('click', () => {
            const next = POSITIONS[(POSITIONS.indexOf(readPos()) + 1) % POSITIONS.length];
            store(POS_KEY, next);
            applyPos(box, next);
            hideTip();
        });
        tools.appendChild(mover);

        // El ℹ️ va en la cabecera, como en los demás scripts, y no como un botón
        // ancho al pie: la ficha no es una acción del panel, es su documentación.
        const info = el('button', 'awa-w__btn awa-w__btn--info', 'ℹ️');
        tip(info, t('info'));
        info.addEventListener('click', openInfo);
        tools.appendChild(info);

        const fold = el('button', 'awa-w__btn', '–');
        tip(fold, t('fold'));
        fold.addEventListener('click', () => {
            const hidden = box.classList.toggle('awa-w--folded');
            fold.textContent = hidden ? '+' : '–';
            store(FOLD_KEY, hidden ? '1' : null);
        });
        tools.appendChild(fold);
        head.appendChild(tools);
        box.appendChild(head);

        const body = el('div', 'awa-w__body');
        box.appendChild(body);
        if (recall(FOLD_KEY) === '1') { box.classList.add('awa-w--folded'); fold.textContent = '+'; }

        const acct = el('div', 'awa-w__acct');
        tip(acct, t('tipAcct'));
        // Siempre, aunque la global no traiga saldo: lo puede traer la lectura del Centro de control
        // (ver pintarSub). Vacío no ocupa sitio.
        _txtArp = el('span', 'awa-w__arp');
        acct.appendChild(_txtArp);
        _txtSub = el('span', 'awa-w__sub');
        acct.appendChild(_txtSub);
        pintarSub(acc, null);
        body.appendChild(acct);

        const list = el('div', 'awa-w__list');
        body.appendChild(list);

        const relojes = el('div', 'awa-w__clocks');
        body.appendChild(relojes);

        // El botón de actualizar es TAMBIÉN el reloj del dato, y por eso está
        // aquí y no arriba: un icono de 14 px metido entre otros tres se falla
        // con el ratón y no se encuentra con la vista. Una fila entera, con su
        // texto —«↻ hace 3 minutos»—, se ve, se lee y se acierta; y decir cuándo
        // se leyó es justo lo que hace falta para saber si vale la pena pulsar.
        // Lo cablea boot(), que es quien sabe leer.
        const refrescar = el('button', 'awa-w__refresh');
        refrescar.appendChild(el('span', 'awa-w__spin', '↻'));
        _txtEdad = el('span', 'awa-w__age');
        refrescar.appendChild(_txtEdad);
        pintarEdad();
        tip(refrescar, t('tipRefresh'));
        refrescar.setAttribute('aria-label', t('refresh'));
        body.appendChild(refrescar);

        const foot = el('div', 'awa-w__foot');
        const alerta = el('label', 'awa-w__check');
        const box2 = el('input');
        box2.type = 'checkbox';
        box2.checked = alertsOn();
        // Tocar la casilla OLVIDA lo ya notificado, en los dos sentidos. Es la
        // única forma que hay de recuperar un aviso que marcaste sin querer —o de
        // volver a verlo—, y no hace falta explicarla: apagar y encender es lo que
        // ya hace todo el mundo cuando algo no responde.
        //
        // Y al encender **vuelve a avisar en el acto**, si es que había algo que
        // avisar: es la respuesta a lo que acabas de pedir. También es la forma de
        // ver el aviso sin esperar a que llegue su hora.
        box2.addEventListener('change', () => {
            store(ALERT_KEY, box2.checked ? '1' : null);
            olvidarVistos();
            if (alCambiarAlerta) alCambiarAlerta();
        });
        alerta.appendChild(box2);
        alerta.appendChild(el('span', null, t('alertOn')));
        tip(alerta, t('tipAlert'));
        foot.appendChild(alerta);

        const langRow = el('div', 'awa-w__lang-row');
        langRow.appendChild(el('span', null, t('langLabel')));
        const sel = el('select', 'awa-w__lang');
        const opciones = [['', t('auto')]].concat(LANGS.map((l) => [l, {
            en: 'English', es: 'Español', de: 'Deutsch', fr: 'Français',
            pt: 'Português', br: 'Português (BR)', zh: '中文', hi: 'हिन्दी',
        }[l]]));
        opciones.forEach(([v, label]) => {
            const o = el('option', null, label);
            o.value = v;
            if (v === readLangPref()) o.selected = true;
            sel.appendChild(o);
        });
        sel.addEventListener('change', () => { saveLangPref(sel.value); location.reload(); });
        tip(sel, t('tipLang'));
        langRow.appendChild(sel);
        foot.appendChild(langRow);

        body.appendChild(foot);
        return { box, list, relojes, refrescar };
    }

    // Toda cifra del panel se pinta igual: HECHO/TOTAL, y una marca verde cuando
    // ya está. El «hecho» a secas de antes escondía el dato —cinco de cinco y
    // quince de quince se leían igual— y obligaba a abrir el Centro de control
    // para saber de cuánto se hablaba. La marca es lo que se ve de un vistazo;
    // el número es lo que contesta «¿cuánto me falta?».
    const OK_MARK = ' ✅';

    function cuenta(v, total, hecho) {
        return t('ofCap', { v: nf.format(v), c: nf.format(total) }) + (hecho ? OK_MARK : '');
    }

    // ------------------------------------------------------------------
    // Las líneas que se cumplen EN OTRO SITIO
    // ------------------------------------------------------------------
    // Casi todo el panel dice QUÉ falta; estas dicen además DÓNDE se hace. La
    // flecha va con la etiqueta y no con la cifra: pertenece a lo que se abre,
    // no al dato.
    //
    // Ninguna de ellas cobra nada. Llevar a una página no es reclamar: lo que
    // pasa por el captcha lo sigue pulsando el usuario, y la promesa de «solo
    // lee» sigue en pie.
    function enlazar(fila, ir) {
        if (!fila || !ir) return;
        fila.classList.add('awa-w__line--go');
        fila.querySelector('.awa-w__k').appendChild(el('span', 'awa-w__go', ' ↗'));
        fila.addEventListener('click', () => { hideTip(); ir(); });
    }

    // Un destino del propio sitio. Devuelve null si YA ESTÁS AHÍ, y por eso no
    // devuelve la función directamente: una flecha que no te mueve es peor que
    // ninguna flecha, porque promete algo y no pasa nada.
    function yaEstoyEn(ruta) {
        return location.pathname.replace(/\/+$/, '') === ruta.replace(/\/+$/, '');
    }

    function irA(ruta) {
        if (yaEstoyEn(ruta)) return null;
        return () => { location.href = ruta; };
    }

    // Fuera del sitio: pestaña nueva y sin `opener`, que es lo mínimo al abrir
    // algo de terceros desde una página que no es nuestra.
    function irFuera(url) {
        return () => {
            try { window.open(url, '_blank', 'noopener,noreferrer'); }
            catch (e) { /* el navegador lo bloqueó */ }
        };
    }

    // ------------------------------------------------------------------
    // Las líneas que se cumplen en el Centro de control, a SU sección
    // ------------------------------------------------------------------
    // Llevar a la página a secas dejaba al usuario arriba del todo buscando la tarjeta, y
    // estando YA en el Centro de control esas líneas no hacían nada. Ahora bajan a la sección
    // y la resaltan un momento, se esté donde se esté.
    //
    // Las secciones no tienen id. Se encuentran por lo que el panel ya lee de cada una —el
    // mismo selector, así que si el sitio lo cambia, falla la lectura antes que el salto— y se
    // sube a su tarjeta. «Tiempo en el sitio» no vive en ninguna: es el bloque de texto de la
    // franja de arriba, y ese es su destino. Verificado en los cuatro volcados del Centro de
    // control, de agosto a septiembre: Twitch, diarias y Steam, cada una en su tarjeta.
    const CC_SECCION = { tos: SEL.tosArp, twitch: SEL.twitchArp, qDaily: SEL.questLink, qSteam: SEL.steamStatus };
    const FOCO_KEY = 'awa-arp-foco';
    const FOCO_MS = 2600;

    function seccionCC(clave) {
        const sel = CC_SECCION[clave];
        const n = sel ? document.querySelector(sel) : null;
        if (!n) return null;
        return n.closest('.user-profile__profile-card') || n.closest('.lh-sm') || n;
    }

    // El calendario de campaña se abre en una capa del sitio que NO es fija: es `absolute`, mide
    // una pantalla y lleva la ✕ arriba del todo. Mientras está abierta el `body` lleva
    // `no-overflow`, que impide mover la página con la rueda pero no con `scrollTo`. Así que
    // bajar a una sección con el calendario abierto se llevaba la ✕ fuera de la pantalla y no
    // dejaba volver a por ella: el calendario se quedaba colgado (lo vio el usuario el
    // 2026-12-30). De ahí la regla: **con esa capa abierta, el script no mueve la página**.
    //
    //   - Si lo pide un clic en el panel, se cierra antes, con la ✕ del propio sitio: pedir otra
    //     sección es haber terminado con el calendario.
    //   - Si es una bajada automática al cargar, se espera a que la cierres tú. La primera
    //     página del día la abre el sitio solo, y cerrártela sería esconderte la recompensa.
    function overlayAbierto() {
        const capa = document.querySelector(SEL.overlay);
        return !!capa && capa.classList.contains('active');
    }

    function cerrarOverlay() {
        if (!overlayAbierto()) return true;
        const x = document.querySelector(SEL.overlayX);
        if (x) x.click();
        return !overlayAbierto();
    }

    // El sitio, al cerrar, sube la página del todo DESPUÉS de quitar la clase. El observador
    // avisa cuando ese código ya ha terminado, así que la bajada va detrás y es la que queda.
    function alCerrarOverlay(hacer) {
        if (typeof MutationObserver !== 'function') return;
        const obs = new MutationObserver(() => {
            if (overlayAbierto()) return;
            obs.disconnect();
            hacer();
        });
        obs.observe(document.querySelector(SEL.overlay), { attributes: true, attributeFilter: ['class'] });
    }

    // Bajar la página hasta un elemento con su borde de arriba justo debajo de la barra fija
    // del sitio, y no centrado: la tarjeta de Twitch es más alta que la pantalla —la lista de
    // canales entera—, y centrarla dejaba fuera justo su principio, el título «Ver Twitch» del
    // que cuelga la lista (lo pidió el usuario el 2026-09-25). `scrollIntoView` con
    // `block: 'start'` lo dejaría debajo de la barra fija, así que se calcula a mano restando su
    // alto.
    function bajarA(destino) {
        try {
            const barra = document.querySelector('nav.fixed-top, .navbar.fixed-top, header.fixed-top');
            const tapa = barra ? barra.getBoundingClientRect().height : 80;
            const y = destino.getBoundingClientRect().top + window.scrollY - tapa - 12;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        } catch (e) { /* sin scroll programático: el resaltado sigue marcando dónde está */ }
    }

    // Quitar y volver a poner la clase para que la animación arranque de nuevo si se pide dos
    // veces seguidas.
    function resaltar(destino) {
        destino.classList.remove('awa-foco');
        void destino.offsetWidth;
        destino.classList.add('awa-foco');
        setTimeout(() => destino.classList.remove('awa-foco'), FOCO_MS);
    }

    function enfocar(clave) {
        const destino = seccionCC(clave);
        if (!destino || !cerrarOverlay()) return false;
        bajarA(destino);
        resaltar(destino);
        return true;
    }

    // Devuelve la acción de la línea, o null si no hay adónde ir. Desde otra página deja
    // apuntada la sección en `sessionStorage` —de esta pestaña y solo de ella, no viaja a las
    // demás— y la recoge `enfocarPendiente` al cargar el Centro de control.
    function irASeccion(clave) {
        if (yaEstoyEn(CC_URL)) return seccionCC(clave) ? () => enfocar(clave) : null;
        return () => {
            try { sessionStorage.setItem(FOCO_KEY, JSON.stringify({ clave: clave, at: Date.now() })); }
            catch (e) { /* sin almacenamiento: se llega a la página igual, sin bajar */ }
            location.href = CC_URL;
        };
    }

    // Un minuto de margen: si la navegación se cortó y vuelves al Centro de control más tarde
    // por tu cuenta, no tiene sentido que baje solo a una tarjeta que ya no pediste.
    function enfocarPendiente() {
        if (!yaEstoyEn(CC_URL)) return;
        let f = null;
        try {
            f = JSON.parse(sessionStorage.getItem(FOCO_KEY) || 'null');
            sessionStorage.removeItem(FOCO_KEY);
        } catch (e) { return; }
        if (!f || !CC_SECCION[f.clave] || !(Date.now() - f.at < 60 * 1000)) return;
        // Un respiro para que la página termine de colocarse: las imágenes de arriba empujan
        // las tarjetas al cargar, y bajar antes deja el destino fuera de la vista.
        setTimeout(() => {
            if (overlayAbierto()) alCerrarOverlay(() => enfocar(f.clave));
            else enfocar(f.clave);
        }, 400);
    }

    // ------------------------------------------------------------------
    // La página de un evento: el carrusel, en el hito que te toca
    // ------------------------------------------------------------------
    // El sitio abre el carrusel de premios siempre por el hito 1, y con nueve hitos el que
    // importa suele estar tres o cuatro clics más allá. Así que al entrar se coloca en el que te
    // toca, se resalta y la página baja hasta la sección. Solo al cargar: si luego lo mueves tú,
    // no se vuelve a mover.
    //
    // Cuál: el primero que TÚ no has cumplido; si ya los tienes todos, el primero al que le
    // falta la COMUNIDAD, que es el que te queda por cobrar; si está todo, ninguno. Y sin
    // minutos fiables (`personal` a null) no se adivina.
    //
    // En un evento al que NO te has unido —o cuyo juego el sitio no te ve— no hay hito «tuyo»:
    // tus minutos no cuentan. Ahí el carrusel va al primero que le falta a la comunidad, pero la
    // página NO baja: lo que importa en ella es su botón de unirse o de sincronizar, que está
    // arriba, y bajar hasta los premios te lo quitaría de delante. Al bajar tú, ya está colocado
    // (lo pidió el usuario el 2026-09-26, al ver que en Aniimo, sin el juego, no hacía nada).
    function hitoObjetivo(hitos) {
        if (!hitos || !hitos.length || hitos.some((h) => h.personal === null)) return null;
        return hitos.find((h) => !h.personal) || hitos.find((h) => h.comunidad === false) || null;
    }

    // El carrusel es Flickity, y el sitio guarda su instancia en `window.main_flkty` —es la
    // misma que usa su botón de mostrar detalles para recolocarlo—. Se crea en su `$(…)`, que
    // puede llegar después que este script, así que se espera un poco a que exista; si no
    // aparece, no se hace nada. Redimensionar la ventana no lo deshace: el sitio vuelve a
    // llamar a `new Flickity` sobre el mismo elemento, y Flickity 2 devuelve la instancia que
    // ya había, con su selección («do not initialize twice on same element», 2.1.2).
    function enfocarHito(intento) {
        const ev = readEventoPagina(document);
        if (!ev) return;
        const unido = ev.estado === 'joined';
        const h = unido ? hitoObjetivo(ev.hitos)
            : (ev.hitos || []).find((x) => x.comunidad === false) || null;
        if (!h || !h.id) return;
        const barra = document.querySelector('.milestone-progress[data-milestone="' + h.id + '"]');
        const celda = barra && barra.closest('.carousel-cell');
        if (!celda) return;
        // Los premios van en un bloque plegable, y en la página de un evento terminado llegan
        // plegados. Plegados no hay nada que enseñar, y desplegarlos no es cosa del script.
        const caja = document.getElementById('rewardsCollapse');
        if (caja && !visibleEnLinea(caja)) return;
        const flk = pageWindow().main_flkty;
        if (!flk || typeof flk.select !== 'function') {
            const n = intento || 0;
            if (n < 20) setTimeout(() => enfocarHito(n + 1), 250);
            return;
        }
        const celdas = Array.isArray(flk.cells) && flk.cells.length
            ? flk.cells.map((c) => c.element)
            : Array.from(document.querySelectorAll('.main-carousel .carousel-cell'));
        const i = celdas.indexOf(celda);
        if (i < 0) return;
        if (overlayAbierto()) { alCerrarOverlay(() => enfocarHito(intento)); return; }
        try { flk.select(i); } catch (e) { return; }
        if (unido) bajarA(celda.closest('.rewards-section') || celda);
        resaltar(celda);
    }

    // ------------------------------------------------------------------
    // La página del pase: el hito que toca, y recargar al reclamar
    // ------------------------------------------------------------------
    // El sitio abre la página del pase arriba del todo, con el mapa entero y sin decir por dónde
    // vas; en móvil su carrusel salta al hito en curso, pero no a uno por reclamar. Así que al
    // entrar se lleva la vista al hito que toca —el primero por reclamar y, si no hay, el que está
    // en curso— y se resalta. El de reclamar, además, con su ventana abierta, que es donde está el
    // botón: abrirla es lo mismo que pulsar el hito, y reclamar lo sigue haciendo el usuario.
    //
    // Escritorio y móvil a la vez y sin preguntar cuál se ve: el sitio esconde el mapa que no
    // toca, y `scrollIntoView` sobre algo sin caja no hace nada. En móvil no se abre la ventana: allí
    // es un modal a pantalla completa, y taparía justo lo que se quería enseñar.
    function hitoQueToca(doc) {
        const marcas = Array.prototype.slice.call(doc.querySelectorAll(SEL.passMarker))
            .sort((a, b) => (num(a.getAttribute('data-index')) || 0) - (num(b.getAttribute('data-index')) || 0));
        return marcas.find((m) => m.getAttribute('data-state') === 'unlockable')
            || marcas.find((m) => m.getAttribute('data-state') === 'in_progress') || null;
    }

    function centrar(nodo) {
        if (!nodo || typeof nodo.scrollIntoView !== 'function') return;
        try { nodo.scrollIntoView({ block: 'center', inline: 'nearest' }); } catch (e) { /* sin scroll */ }
    }

    function enfocarPase(intento) {
        if (!rutaPase(location.pathname) || !readPass(document)) return;
        const marca = hitoQueToca(document);
        if (!marca) return;
        // El mapa coloca los hitos en % sobre su imagen de fondo, así que hasta que esa imagen carga
        // el mapa no tiene su altura y el hito no está donde va a estar. Se la espera, con tope.
        const mapa = marca.closest('.bp-map');
        const fondo = mapa && mapa.querySelector('.bp-map__background');
        const n = intento || 0;
        if (fondo && fondo.complete === false && n < 16) { setTimeout(() => enfocarPase(n + 1), 250); return; }
        if (overlayAbierto()) { alCerrarOverlay(() => enfocarPase(n)); return; }
        centrar(marca);
        resaltar(marca);
        if (marca.getAttribute('data-state') === 'unlockable' && !marca.classList.contains('bp-marker--popup-open')) {
            marca.click();
        }
        // Móvil: el carrusel es Flickity 2.1.2 y el sitio no guarda su instancia, pero
        // `Flickity.data` la devuelve desde el elemento; `selectCell` busca el slide que contiene
        // la tarjeta, que con `groupCells: 2` no es su índice.
        const carrusel = document.getElementById('bp-mobile-carousel');
        const id = marca.getAttribute('data-milestone-id');
        const tarjeta = carrusel && id ? carrusel.querySelector('.bp-mobile-card[data-milestone-id="' + id + '"]') : null;
        if (!tarjeta) return;
        try {
            const F = pageWindow().Flickity;
            const flk = F && typeof F.data === 'function' ? F.data(carrusel) : null;
            if (flk && typeof flk.selectCell === 'function') flk.selectCell(tarjeta, false, true);
        } catch (e) { /* sin carrusel: queda donde lo dejó el sitio */ }
        centrar(carrusel);
        resaltar(tarjeta);
    }

    // El sitio reclama con un `fetch` y SIN recargar —«so the user keeps their carousel position»,
    // dice su propio comentario—: si contesta `success`, cambia la ventana por «CLAIMED» y pone el
    // hito en `data-state="claimed"` (su `updateMilestoneStateToClaimed`, leída el 2026-11-10). Nada
    // más: ni el hito siguiente ni las fichas de la cabecera se ponen al día, y el panel seguiría
    // diciendo «1 por reclamar». Así que ese cambio de estado es la señal, y se recarga la página un
    // momento después, para que dé tiempo a ver el «CLAIMED». Si el reclamo falla, el sitio no toca
    // el estado y aquí no pasa nada. Se vigilan los marcadores del mapa de escritorio, que existen
    // también en móvil (ocultos) y el sitio actualiza siempre, se reclame desde donde se reclame.
    const RECLAMO_MS = 1200;
    function vigilarReclamo() {
        if (!rutaPase(location.pathname) || typeof MutationObserver !== 'function') return;
        const primera = document.querySelector(SEL.passMarker);
        const caja = primera && primera.parentNode;
        if (!caja) return;
        let hecho = false;
        const obs = new MutationObserver((cambios) => {
            if (hecho) return;
            const cobrado = cambios.some((c) => c.oldValue !== 'claimed'
                && c.target.getAttribute('data-state') === 'claimed');
            if (!cobrado) return;
            hecho = true;
            obs.disconnect();
            setTimeout(() => location.reload(), RECLAMO_MS);
        });
        obs.observe(caja, { subtree: true, attributes: true, attributeFilter: ['data-state'], attributeOldValue: true });
    }

    // El aviso de una línea con enlace lleva pegado a dónde va; sin enlace, no
    // lo dice, que sería prometer un clic que no hace nada.
    function tipMas(base, clave) {
        return clave ? base + ' ' + t(clave) : base;
    }

    function renderDaily(list, relojes, daily, cal, pass, discord, evento, acc) {
        list.textContent = '';
        relojes.textContent = '';
        pintarSub(acc, daily);

        // La lista de lo pendiente se hace AQUÍ, mientras se pinta, y es la misma
        // que decide el aviso: **si sale en amarillo, entra**. Calcularla aparte
        // era tener dos ideas de «pendiente» que acabaron contradiciéndose (ver
        // evaluarAvisos).
        // Guarda la CLAVE i18n y no la etiqueta: quien decide los avisos tiene que
        // poder distinguir «qSteam» del resto, y hacerlo por el texto pintado
        // sería casar contra ocho traducciones.
        const pendientes = [];
        // Los tres destinos, calculados una vez: `irA` devuelve null si ya estás
        // en esa página, y de eso depende tanto la flecha como el aviso.
        // Las cuatro del Centro de control llevan cada una a SU sección (ver irASeccion); en
        // el propio Centro de control bajan a ella en vez de quedarse sin acción.
        const aSec = (clave) => {
            const ir = irASeccion(clave);
            return { ir: ir, tip: ir ? (yaEstoyEn(CC_URL) ? 'goHere' : 'goCC') : null };
        };
        const aPase = irA((pass && pass.url) || PASS_URL);
        const pinta = (clave, label, value, tipText, tone) => {
            if (tone === 'todo') pendientes.push(clave);
            return list.appendChild(line(label, value, tipText, tone));
        };

        // Lo primero del panel, porque es lo único que exige una respuesta. Se
        // queda hasta que la marcas —no se borra por volver a la pestaña— y con
        // ella se va la marca 👽 del título.
        const aviso = leerAviso();
        if (aviso) {
            const banda = el('div', 'awa-w__alert');
            banda.setAttribute('role', 'status');
            const textos = el('div', 'awa-w__alert-txt');
            // Puede haber más de uno vivo a la vez: el domingo por la noche la
            // semana de Steam y el fin del día se solapan. Van los dos, y un solo
            // «visto» los calla a los dos.
            aviso.avisos.forEach((a) => {
                // El de la boveda es el UNICO aviso con un sitio al que ir, y por eso
                // es el unico que se enlaza: los otros tres avisan de cosas que se
                // cumplen en varios sitios —o en ninguno concreto— y una flecha que
                // no sabe a donde lleva es peor que ninguna flecha.
                //
                // Y va como <a href> DE VERDAD, no como un div con listener: asi
                // funcionan el clic central, «abrir en pestaña nueva», «copiar
                // dirección» y el foco de teclado, que un div se come todos. El resto
                // del panel usa listeners porque sus filas son etiqueta+valor y no
                // texto enlazable; esta si lo es.
                //
                // No se pinta estando YA en la boveda: prometer un salto que no mueve
                // nada es lo que `yaEstoyEn` existe para evitar.
                // La de la tienda es la otra, y por lo mismo: las dos son campanas con un sitio
                // concreto al que ir.
                const destino = a.tipo === 'auction' ? VAULT_URL : a.tipo === 'storeopen' ? STORE_URL : null;
                const enlazable = !!destino && !yaEstoyEn(destino);
                const fila = el(enlazable ? 'a' : 'div', null, textoAviso(a));
                if (enlazable) {
                    fila.href = destino;
                    fila.classList.add('awa-w__alert-go');
                    fila.appendChild(el('span', 'awa-w__go', ' ↗'));
                    tip(fila, t(a.tipo === 'auction' ? 'goVault' : 'goStore'));
                    fila.addEventListener('click', (e) => {
                        // stopPropagation, pero NO preventDefault: la navegacion la
                        // hace el <a> por su cuenta, incluidos el clic central y el
                        // ctrl+clic, que nunca llegan aqui como navegacion. Lo unico
                        // que se anade es marcarlo visto —irte alli es acusar recibo—
                        // sin que ademas lo marque la banda, que hace lo mismo.
                        e.stopPropagation();
                        marcarVisto();
                        hideTip();
                    });
                }
                textos.appendChild(fila);
            });

            // El diálogo va CON LA BANDA y no con la decisión de avisar, porque
            // son la misma cosa vista de dos maneras y tenerlos en dos sitios ya
            // se pagó: la banda sale de la constancia guardada, que sobrevive a
            // cambiar de página, mientras que la decisión se recalcula y necesita
            // datos. En una página donde no se pueden leer —la portada, por
            // ejemplo— salía la banda y no salía el diálogo.
            //
            // Una vez por CARGA de página y por tanda: ni en cada recordatorio
            // —un modal cada cinco minutos es un secuestro— ni una sola vez en la
            // vida del aviso, que es lo que lo hacía desaparecer en cuanto
            // cambiabas de página.
            const tipos = tiposDe(aviso.avisos);
            if (_dialogoEn !== tipos) {
                _dialogoEn = tipos;
                dialogo('👽 Alienware Arena\n\n'
                    + aviso.avisos.map(textoAviso).join('\n') + '\n\n' + t('aviMudo'));
            }
            banda.appendChild(textos);
            banda.appendChild(el('span', 'awa-w__alert-x', '✕'));
            tip(banda, t('aviSeen'));
            // El clic vale en toda la banda y no solo en la ✕: es lo que se quiere
            // pulsar, y una diana de 8 px es una diana que se falla.
            banda.addEventListener('click', () => {
                marcarVisto();
                hideTip();
                banda.remove();
            });
            list.appendChild(banda);
        }

        if (!daily) {
            list.appendChild(tip(el('div', 'awa-w__empty', t('noData')), t('tipNoData')));
        } else {
            if (daily.tos !== null && daily.tosMax !== null) {
                const hecho = daily.tos >= daily.tosMax;
                const a = aSec('tos');
                enlazar(pinta('tos', t('tos'), cuenta(daily.tos, daily.tosMax, hecho),
                    tipMas(t('tipTos'), a.tip), hecho ? 'done' : 'todo'), a.ir);
            }

            if (daily.twitch !== null) {
                // `twitchDone` puede venir marcado con la cifra por debajo del
                // tope, así que el número que se enseña es el que hay, y la marca
                // la pone el estado: inventarle un 15 sería mentir sobre el ARP.
                //
                // Y al revés: 15 no es terminado si el sitio dice que no. Un
                // artefacto Tech sube el tope, y hasta 1.3.5 el panel pintaba
                // «15/15 ✅» con el sitio diciendo «Incomplete» y el bonus por
                // cobrar. La comparación con 15 queda solo para cuando el sitio no
                // dijo nada. El tope que se enseña es 15 más el bonus ya cobrado;
                // el pendiente no se sabe —el Centro de control no manda el tope
                // en ningún campo, y el único que lo trae es `track`, que no se
                // llama (ver TWITCH_CAP)—, así que se pinta «15/15+» en vez de
                // inventar un 16.
                // Sin el booleano, lo de 1.3.5 tal cual: el texto o el 15.
                const hecho = daily.twitchKnown ? daily.twitchDone
                    : daily.twitchDone || daily.twitch >= TWITCH_CAP;
                const tope = TWITCH_CAP + (daily.twitchBonus || 0);
                const pend = !hecho && daily.twitch >= tope;
                const cifra = hecho ? cuenta(daily.twitch, Math.max(tope, daily.twitch), true)
                    : pend ? t('ofCap', { v: nf.format(daily.twitch), c: nf.format(tope) + '+' })
                        : cuenta(daily.twitch, tope, false);
                // Un tope que no es el 15 que dice el tooltip tiene que explicarse
                // en el propio tooltip. Sin nombrar la carta: hay más de una que
                // lo sube, y no todas lo mismo. Con bonus pendiente manda ese
                // texto aunque ya haya llegado parte: el tope de verdad no se sabe.
                const porque = pend ? ' ' + t('tipTwitchPend')
                    : tope > TWITCH_CAP ? ' ' + t('tipTwitchBonus', { c: nf.format(tope) }) : '';
                const a = aSec('twitch');
                enlazar(pinta('twitch', t('twitch'), cifra,
                    tipMas(t('tipTwitch') + porque, a.tip), hecho ? 'done' : 'todo'), a.ir);
                // El cero no demuestra que el widget esté apagado —también vale
                // cero si aún no has visto nada hoy—, así que es recordatorio y
                // no diagnóstico.
                if (!hecho && daily.twitch === 0) {
                    list.appendChild(tip(el('div', 'awa-w__note', t('tipTwitchZero')), t('tipTwitch')));
                }
            }

            if (discord) {
                const hecho = discord.discord >= DISCORD_CAP;
                // El total se estira si lo cobrado lo pasa: enseñar «8/5» sería
                // afirmar un tope que el sitio no publica (ver DISCORD_CAP).
                const tope = Math.max(DISCORD_CAP, discord.discord);
                // Sábado y domingo no hay encuesta (ver finDeSemana). Sin esto la
                // línea se quedaba en amarillo TODO el fin de semana, y como el
                // aviso de fin de día se alimenta de lo amarillo, avisaba de algo
                // que no se podía hacer y no había forma de callarlo.
                //
                // La condición pide ADEMÁS que no se haya cobrado nada: si algún
                // sábado llegara a pagar, esto no lo esconde. El código no afirma
                // que sea imposible, solo deja de pedirlo.
                const cerrado = finDeSemana(Date.now()) && !discord.discord;
                // El único destino FUERA del sitio, así que va en pestaña nueva:
                // el panel no se lleva por delante la página en la que estabas
                // para mandarte a otro dominio.
                // La cifra se enseña SIEMPRE, también el fin de semana: el «de
                // lunes a viernes» vive en el tooltip y no en la columna del
                // valor. Lo que sí cambia el fin de semana es el tono —gris en
                // vez de amarillo—, y con él que la línea NO entre en la lista de
                // pendientes que alimenta el aviso de fin de día.
                enlazar(pinta('discord', t('discord'),
                    cuenta(discord.discord, tope, hecho),
                    tipMas(t('tipDiscord'), 'goDiscord'),
                    cerrado ? 'off' : (hecho ? 'done' : 'todo')),
                    irFuera(DISCORD_URL));
            }

            // Las quests se cuentan HECHAS de TOTAL, no «faltan N»: es el mismo
            // dato, pero dice además cuántas había, que es lo que hace falta para
            // saber si vale la pena entrar.
            if (daily.dailyPending !== null && daily.dailyTotal) {
                const hecho = daily.dailyPending === 0;
                const a = aSec('qDaily');
                enlazar(pinta('qDaily', t('qDaily'),
                    cuenta(daily.dailyTotal - daily.dailyPending, daily.dailyTotal, hecho),
                    tipMas(t('tipDaily'), a.tip), hecho ? 'done' : 'todo'), a.ir);
            }

            if (daily.steamPending !== null && daily.steamTotal) {
                const hecho = daily.steamPending === 0;
                const a = aSec('qSteam');
                enlazar(pinta('qSteam', t('qSteam'),
                    cuenta(daily.steamTotal - daily.steamPending, daily.steamTotal, hecho),
                    tipMas(t('tipSteam'), a.tip), hecho ? 'done' : 'todo'), a.ir);
            }
        }

        // HECHO/TOTAL como todo lo demás. Antes era «por reclamar» / «hecho ✅»,
        // que escondía de cuántos días hablaba la campaña.
        if (cal) {
            const fila = pinta('calendar', t('calendar'), cuenta(cal.hechos, cal.total, !cal.claimable),
                t('tipCalendar'), cal.claimable ? 'todo' : 'done');
            // Es la ÚNICA línea del panel que se cobra en otro sitio: no en la
            // página en la que estés, sino en el icono de la campaña de la barra
            // de arriba. Decir «5/5» sin decir dónde deja al usuario buscando.
            //
            // El icono no se puede nombrar por su dibujo —cambia con cada
            // campaña— así que la línea hace algo mejor que describirlo: lo
            // pulsa. Abrir el calendario no es cobrarlo; cobrar sigue pasando por
            // el captcha del sitio y lo sigue haciendo el usuario.
            const gatillo = document.querySelector(SEL.calTrigger);
            enlazar(fila, gatillo && (() => (gatillo.querySelector('a') || gatillo).click()));
        }

        if (pass) {
            const cerrada = pass.endsAt && pass.endsAt <= Date.now();
            let valor, tono;
            if (!pass.started) { valor = t('passNone'); tono = 'todo'; }
            else if (pass.claimable > 0) { valor = t('passClaim', { n: pass.claimable }); tono = 'todo'; }
            else if (cerrada) { valor = t('passClosed') + OK_MARK; tono = 'done'; }
            // El avance del hito en curso, como lo enseña el sitio en su ventana («1/40»). Es lo
            // que se mueve día a día; las fichas pasan a la línea de la tienda, que es donde se
            // gastan. Hasta 1.3.8 esta línea enseñaba las fichas, y con el pase recién empezado
            // decía «0/150», que se leía como avance del pase y no lo era.
            else if (pass.hitoMeta !== null && pass.hitoMeta !== undefined) {
                valor = cuenta(pass.hitoArp, pass.hitoMeta, false) + ' ARP'; tono = 'done';
            }
            else if (pass.hitosTodos) { valor = t('evAll') + OK_MARK; tono = 'done'; }
            // Sin hitos legibles, las fichas como antes. Van a su propio ritmo —la temporada—,
            // así que la cuenta NO lleva marca aunque esté llena.
            else if (pass.tokens !== null && pass.tokens !== undefined) { valor = cuenta(pass.tokens, pass.tokensMax, false); tono = 'done'; }
            else { valor = t('done') + OK_MARK; tono = 'done'; }
            const delHito = pass.hito && pass.hitos && pass.hitoMeta
                ? ' ' + t('tipPassStep', {
                    n: nf.format(pass.hito), t: nf.format(pass.hitos),
                    v: nf.format(pass.hitoArp), c: nf.format(pass.hitoMeta)
                })
                + (pass.hitoFalta !== null && pass.hitoFalta !== undefined
                    ? ' ' + t('tipPassLeft', { f: nf.format(pass.hitoFalta) }) : '')
                : '';
            enlazar(pinta('qPass', t('qPass'), valor,
                tipMas(t('tipPass') + delHito, aPase && 'goPass'), tono), aPase);

            // Las fichas caducan cuando cierra la tienda, así que lo que valen ahora es
            // información con fecha. Se enseña la mejor COMBINACIÓN de paquetes que aún
            // puedes comprar (ver mejorCompra), y «todos comprados» cuando ya no queda
            // ninguno.
            //
            // «Faltan N fichas» solo mientras el pase sigue: es lo único que las da. Con el pase
            // cerrado —que es cuando abre la tienda— ya no se gana ninguna, así que esa cuenta
            // pedía algo imposible; entonces dice que las gastaste o que las que quedan no
            // alcanzan para ningún paquete.
            //
            // El tono NUNCA es 'todo', y no es un descuido: lo amarillo alimenta
            // el aviso de fin de día, y esto no vence hoy sino al cerrar la
            // tienda, que tiene su propio aviso. Ponerlo en amarillo sería avisar
            // cada noche durante semanas de algo que no corre prisa.
            const fichas = fichasDe(pass);
            if (fichas !== null && fichas !== undefined) {
                const compra = mejorCompra(fichas, pass.storeBought);
                const paquete = compra.mejor;
                const todos = !compra.libres.length;
                const falta = todos ? 0
                    : Math.min.apply(null, compra.libres.map((q) => q.fichas)) - fichas;
                const gastadas = !todos && !paquete && cerrada && fichas === 0;
                const lista = paquetesTienda().slice().sort((x, y) => x.arp - y.arp)
                    .map((q) => t('storePack', { a: nf.format(q.arp), f: nf.format(q.fichas) })).join(', ');
                enlazar(pinta('store', t('store'),
                    todos ? t('storeAll') + OK_MARK
                        : paquete ? t('storePack', { a: nf.format(paquete.arp), f: nf.format(paquete.fichas) })
                            : gastadas ? t('storeSpent') + OK_MARK
                                : cerrada ? t('storeNone')
                                    : t('storeShort', { n: nf.format(falta) }),
                    tipMas(t('tipStore', { p: lista }) + ' ' + t('tipStoreHave', { n: nf.format(fichas) })
                        + (cerrada ? ' ' + t('tipStoreNoMore') : ''),
                        irA(STORE_URL) && 'goStore'),
                    paquete || todos || gastadas ? 'done' : 'off'), irA(STORE_URL));
            }
        }

        // Los eventos comunitarios. Solo existe la linea si hay uno vivo: fuera de esa
        // ventana no hay nada que decir, y una linea permanente en gris seria
        // ruido once meses al ano.
        //
        // UNA LINEA POR EVENTO, y no una que los resuma: el 2026-09-23 hubo dos a la vez, y una
        // sola fila no sabria a cual enlazar. Cada una lleva su estado, su flecha y su reloj,
        // porque cada evento pide lo suyo (en aquel caso, los dos juegos sin poseer). Con uno solo
        // la etiqueta sigue siendo la de siempre; con varios lleva el nombre del juego, que es lo
        // unico que las distingue.
        const eventos = (evento && evento.hay && evento.eventos) || [];
        const varios = eventos.length > 1;
        eventos.forEach((ev) => {
            const aEvento = ev.url ? irA(ev.url) : null;
            const corto = varios ? evCorto(ev) : null;
            let valor, tono, cualTip;
            if (ev.estado === 'unowned') {
                valor = t('evOwn'); tono = 'todo'; cualTip = 'tipEvOwn';
            } else if (ev.estado === 'unjoined') {
                valor = t('evJoin'); tono = 'todo'; cualTip = 'tipEvJoin';
            } else {
                // El siguiente hito que TE falta a ti. El de la comunidad no se
                // muestra: no depende de ti y no hay nada que hacer con el dato.
                //
                // `personal` vale null cuando el icono de estado no se pudo leer, y
                // eso NO es lo mismo que «cumplido». Filtrando solo por `=== false`,
                // un dia en que AWA renombrara esas clases dejaria la lista vacia y
                // la fila diria «todos los hitos ✅»: anunciar el evento terminado
                // justo cuando el script se ha quedado ciego. Asi que se separa lo
                // LEIDO de lo cumplido, y solo se da por terminado si de verdad se
                // leyeron todos y ninguno queda.
                const hitos = ev.hitos || [];
                const leidos = hitos.filter((h) => h.personal !== null);
                const falta = leidos.length === hitos.length
                    ? leidos.filter((h) => !h.personal)[0]
                    : hitos[hitos.length - 1];   // sin minutos fiables, el ultimo umbral
                // Un hito se COBRA con las dos condiciones, no solo con la tuya: si
                // la comunidad no ha llegado a sus horas, tu hora no paga nada
                // todavia. Por eso «todos los hitos ✅» exige tambien que la parte
                // de la comunidad este cumplida donde se haya podido leer. Sin esto,
                // alguien que juegue sus cinco horas la primera semana veria el
                // evento por terminado con premios que aun no ha ganado.
                const faltaComunidad = hitos.some((h) => h.comunidad === false);
                cualTip = 'tipEv';
                if (!hitos.length || (!falta && leidos.length !== hitos.length)) { valor = t('evOn'); tono = 'done'; }
                else if (!falta && faltaComunidad) { valor = t('evOn'); tono = 'done'; }
                else if (!falta) { valor = t('evAll') + OK_MARK; tono = 'done'; }
                else if (ev.minutos === null || ev.minutos === undefined) { valor = t('evOn'); tono = 'done'; }
                else {
                    // En MINUTOS a proposito. El sitio pinta Math.floor(min/60), asi
                    // que por debajo de una hora enseña 0 y no se distingue de no
                    // haber jugado nada: es justo el numero que no sirve para saber
                    // si te esta contando el tiempo.
                    valor = t('evMin', { v: nf.format(ev.minutos), c: nf.format(falta.meta) });
                    tono = 'done';
                }
            }
            enlazar(pinta('evento', corto ? t('evNamed', { n: corto }) : t('evento'), valor,
                tipMas(t(cualTip), aEvento && 'goEvento'), tono), aEvento);
        });

        // Los dos relojes, separados: no caduca lo mismo a la misma hora.
        const now = new Date();
        relojes.appendChild(tip(el('div', 'awa-w__clock awa-w__clock--day', t('dailyReset', { v: fmtCountdown(msToDailyReset(now)) })), t('tipReset')));
        if (daily && daily.steamPending !== null) {
            relojes.appendChild(tip(el('div', 'awa-w__clock awa-w__clock--week',
                t('weekReset', { v: fmtCountdown(msToWeekReset(now)) })), t('tipSteam')));
        }
        // El tercer reloj solo aparece con un evento vivo, y por eso no rompe la
        // regla de arriba: no son «dos relojes» siempre, son los que tengan algo
        // que contar. Su fin NO es a las 00:00 UTC como los otros dos: sale de las
        // fechas del indice, y el ultimo dia va incluido entero.
        // Con varios eventos, uno por cada uno y con su nombre delante: dos «Evento: 7d» y
        // «Evento: 16d» a secas no dicen cual es cual.
        eventos.forEach((ev) => {
            if (!ev.hasta) return;
            const quedan = fmtCountdown(ev.hasta - now.getTime());
            const corto = varios ? evCorto(ev) : null;
            relojes.appendChild(tip(el('div', 'awa-w__clock',
                t('evEnds', { v: corto ? corto + ' ' + quedan : quedan })), t('tipEv')));
        });
        // El del pase, como el de los eventos: hasta cuándo cuenta el ARP para sus hitos. Cuando
        // el pase cierra, su sitio lo toma el de la tienda, que es cuando se borran las fichas —y
        // solo si quedan—. Sin fecha de cierre leída no se pinta: no se inventa la semana.
        if (pass && pass.endsAt) {
            const ya = now.getTime();
            if (pass.endsAt > ya) {
                // Y es la puerta del simulador (ver openSim): el reloj es lo que contesta «¿me da
                // tiempo?», así que es ahí donde se pregunta. El 🧮 dice que se pulsa, como el ↗ de
                // las líneas que llevan a algún sitio, y el tooltip dice para qué.
                const reloj = tip(el('div', 'awa-w__clock awa-w__clock--sim',
                    t('passEnds', { v: fmtCountdown(pass.endsAt - ya) })), t('tipPassEnds') + ' ' + t('simGo'));
                reloj.appendChild(el('span', 'awa-w__go', ' 🧮'));
                reloj.setAttribute('role', 'button');
                const abrir = () => { hideTip(); openSim(pass, daily); };
                reloj.addEventListener('click', abrir);
                reloj.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); }
                });
                relojes.appendChild(reloj);
            } else if (pass.storeClosesAt && pass.storeClosesAt > ya && fichasDe(pass)) {
                relojes.appendChild(tip(el('div', 'awa-w__clock',
                    t('storeEnds', { v: fmtCountdown(pass.storeClosesAt - ya) })), t('tipStoreEnds')));
            }
        }
        // La edad del dato, que es lo único que distingue una caché de una
        // lectura fresca cuando no hay consola —la lección de bing-rewards—. Sin
        // esto, el botón de actualizar no se puede comprobar: repinta lo mismo y
        // no hay forma de saber si releyó. Vive en el botón, que no se rehace en
        // cada pintada y así conserva su listener.
        pintarEdad();

        return pendientes;
    }

    // Lo justo para notar que el calendario ha cambiado sin repintar por si acaso.
    function firmaCal(cal) {
        return cal ? cal.hechos + '/' + cal.total + (cal.claimable ? '!' : '') : '';
    }

    // La fecha no cambia, asi que aqui no hay nada que repintar cada 30 s —esa era
    // la version con cuenta atras—. Lo que si hace falta es RETIRARLO cuando la hora
    // llega: un cartel que dice «abre el jueves a las 12:00» con la boveda ya
    // abierta es informacion caducada, y quien habla a partir de ahi es la campana.
    function refreshVaultBanner() {
        const box = document.querySelector('.awa-vault:not(.awa-tienda)');
        if (box) {
            const abre = vaultUnlockMs();
            if (abre === null || abre <= Date.now()) box.remove();
        }
        // El cartel de la tienda, lo mismo y con su propia fecha.
        const caja = document.querySelector('.awa-tienda');
        if (caja && tiendaAbreMs() === null) caja.remove();
    }

    // Cada reloj por SU clase. Hasta 1.3.15 iban por posición —el primero el del día, el segundo el
    // de la semana—, y el de la semana no se pinta cuando no hay quests de Steam: entonces el segundo
    // era el del evento o el del pase, y cada 30 s pasaba a decir «Semana de Steam».
    function refreshClocks(relojes) {
        const now = new Date();
        const dia = relojes.querySelector('.awa-w__clock--day');
        const semana = relojes.querySelector('.awa-w__clock--week');
        if (dia) dia.textContent = t('dailyReset', { v: fmtCountdown(msToDailyReset(now)) });
        if (semana) semana.textContent = t('weekReset', { v: fmtCountdown(msToWeekReset(now)) });
        refreshVaultBanner();
        pintarEdad();
    }

    // ------------------------------------------------------------------
    // Ficha de sorteo
    // ------------------------------------------------------------------
    // El inventario real está en la global countryKeys, un mapa de país a
    // {nivel: claves}. El DOM no sirve: .key-count llega vacío del servidor y lo
    // rellena el JS del sitio después.
    function paintGiveaway(acc) {
        const keys = pageWindow().countryKeys;
        if (!keys || typeof keys !== 'object') return;
        const host = document.querySelector(SEL.giveawayActions);
        if (!host || document.querySelector('.awa-keys')) return;

        const mine = acc.country && Object.prototype.hasOwnProperty.call(keys, acc.country) ? keys[acc.country] : null;
        const tiers = mine && typeof mine === 'object' ? Object.keys(mine).map(Number).sort((a, b) => a - b) : [];
        const conClaves = tiers.filter((tier) => mine[tier] > 0);

        const box = noTraducir(el('div', 'awa-keys'));
        if (!conClaves.length) {
            box.classList.add('awa-keys--none');
            box.textContent = t('keysNone', { c: acc.country || '—' });
        } else {
            const alcanzables = conClaves.filter((tier) => acc.tier !== null && acc.tier >= tier);
            if (!alcanzables.length) {
                box.classList.add('awa-keys--tier');
                box.textContent = t('keysTier', { t: conClaves[0], u: acc.tier === null ? '—' : acc.tier });
            } else {
                const mejor = Math.max.apply(null, alcanzables.map((tier) => mine[tier]));
                box.classList.add('awa-keys--ok');
                box.textContent = t('keysFor', { n: nf.format(mejor), t: alcanzables[0] });
            }
        }
        tip(box, t('tipKeys'));
        host.insertBefore(box, host.firstChild);
    }

    // ------------------------------------------------------------------
    // Pagina de una quest de Steam
    // ------------------------------------------------------------------
    // La pagina publica el progreso sin una sola cifra: la barra lleva el
    // porcentaje en `aria-valuenow` y en su propio ancho, y nada mas. Lo que aqui
    // se hace es deshacer esa cuenta y decir los minutos, que es la unidad en la
    // que se juega.
    //
    // El tiempo que pide la quest solo existe en la PROSA de `.quest-desc`
    // («¡Juega a Marvel Rivals durante 1 hora para recibir tu recompensa!»), que
    // Weglot traduce. De ahi esta tabla, y de ahi que sea la UNION de los ocho
    // idiomas y no la del idioma vigente: cuando el script arranca, Weglot puede
    // no haber llegado todavia y `siteLang()` devolver el idioma de ENTRADA en vez
    // del pintado (ver su comentario). Buscar en los ocho no cuesta nada y no
    // puede confundir una unidad con la otra, porque ninguna palabra de horas
    // aparece dentro de una de minutos.
    //
    // Lo COMPROBADO es el espanol de los cinco volcados de quest. El ingles es el
    // idioma ORIGEN del sitio, asi que su cadena es la de partida; los otros seis
    // son la traduccion PROBABLE y no estan verificadas. Por eso el fallo se cae
    // con gracia: sin unidad reconocida no se inventan minutos, se pinta el
    // porcentaje a secas (`qtPct`). Un idioma mal adivinado cuesta la cifra fina,
    // no una cifra falsa.
    //
    // Cada lista va de la palabra mas larga a la mas corta, porque son
    // alternativas de una expresion regular y la primera que casa gana: con
    // 'hora' delante de 'horas', «2 horas» se habria leido como «2 hora».
    const QT_HORAS = ['horas', 'hora', 'hours', 'hour', 'hrs', 'hr',
        'stunden', 'stunde', 'heures', 'heure', '小时', '小時', 'घंटों', 'घंटे', 'घंटा'];
    const QT_MINUTOS = ['minutos', 'minuten', 'minutes', 'minuto', 'minute',
        'mins', 'min', '分钟', '分鐘', 'मिनट'];

    // El tiempo exigido, en minutos. La palabra de la unidad es OBLIGATORIA:
    // coger «el primer numero» habria bastado con las quests vistas —todas piden
    // 1 hora y el numero va solo—, pero el nombre del juego entra en la frase del
    // tipo B, y en «Juega a Dota 2 durante 1 hora» el primer numero es el 2 del
    // titulo.
    function questExigido(doc) {
        const desc = doc.querySelector(SEL.questDesc);
        const txt = desc ? (desc.textContent || '') : '';
        if (!txt) return null;
        const pega = (unidades, factor) => {
            const re = new RegExp('(\\d+(?:[.,]\\d+)?)\\s*(?:' + unidades.join('|') + ')', 'i');
            const m = re.exec(txt);
            if (!m) return null;
            const v = Number(m[1].replace(',', '.')) * factor;
            // Un dia es el techo. Por encima de eso lo leido no es el tiempo de una
            // quest, es otra cifra que ha casado por casualidad, y mas vale no dar
            // minutos que dar los de otra cosa.
            return v >= 1 && v <= 1440 ? Math.round(v) : null;
        };
        return pega(QT_HORAS, 60) || pega(QT_MINUTOS, 1);
    }

    // Deshacer el porcentaje. El sitio lo calcula como jugado ÷ exigido × 100 y lo
    // TRUNCA —lo prueba el 71 % de un volcado, que no es multiplo de ningun paso
    // grueso: contar de cinco en cinco daria multiplos de 8,33—, asi que la cuenta
    // tiene inversa. Si floor(100·m/n) = p, el menor entero que lo cumple es
    // ceil(p·n/100) y el mayor, ceil((p+1)·n/100) − 1.
    //
    // Con los 60 minutos que piden todas las quests vistas los dos coinciden —el
    // 71 % solo lo produce el minuto 43—, o sea que la cifra no es un redondeo
    // nuestro: es el minuto que AWA tiene apuntado. Con exigencias mas largas el
    // intervalo puede admitir dos minutos (a 3 horas, el 71 % vale por el 128 y
    // por el 129), y entonces se dice «≈» en vez de fingir una precision que no
    // esta.
    function questMinutos(pct, exig) {
        const bajo = Math.ceil(pct * exig / 100);
        const alto = Math.ceil((pct + 1) * exig / 100) - 1;
        return { min: bajo, exacto: alto <= bajo };
    }

    function paintQuest() {
        const barra = document.querySelector(SEL.questBar);
        if (!barra) return;                          // no es la pagina de una quest empezada
        if (document.querySelector('.awa-quest')) return;
        // Completada no se pinta: el propio sitio lo dice con su `.alert-steam` justo
        // debajo de la barra, y repetirlo con otras palabras solo añade ruido donde
        // ya no queda nada que decidir. Ademas ahi el porcentaje se pasa de 100
        // —150 % y 171 % en dos volcados independientes—, asi que «te ve 103 de 60»
        // seria exacto y a la vez inutil.
        if (document.querySelector(SEL.questDone)) return;

        const pct = num(barra.getAttribute('aria-valuenow'));
        if (pct === null || pct < 0) return;
        const exig = questExigido(document);

        const box = noTraducir(el('div', 'awa-quest'));
        if (exig === null) {
            box.textContent = t('qtPct', { v: nf.format(pct) });
        } else {
            const cuenta = questMinutos(pct, exig);
            const jugado = (cuenta.exacto ? '' : '≈') + nf.format(cuenta.min);
            if (cuenta.min <= 0) {
                // Cero con la barra puesta NO es «sin empezar»: la quest esta en
                // marcha y lo que pasa es que AWA aun no ha visto nada, que con su
                // hora de retraso es lo normal al arrancar. Decir «te faltan 60 de
                // 60» sonaria a que no has jugado.
                box.textContent = t('qtZero', { n: nf.format(exig) });
            } else if (cuenta.min >= exig) {
                box.classList.add('awa-quest--ok');
                box.textContent = t('qtFull', { p: jugado, n: nf.format(exig) });
            } else {
                box.textContent = t('qtSeen', {
                    p: jugado, n: nf.format(exig), f: nf.format(exig - cuenta.min),
                });
            }
        }
        tip(box, t('tipQuest'));
        // Debajo de la barra y encima del boton de lanzar el juego, que es el orden
        // en el que se lee: cuanto llevas, y luego con que seguir.
        const hueco = barra.closest('.progress') || barra.parentNode;
        hueco.parentNode.insertBefore(box, hueco.nextSibling);
    }

    // ------------------------------------------------------------------
    // Marketplace y Bóveda
    // ------------------------------------------------------------------
    // Los dos traen precio, stock y nivel en atributos, así que el cruce con el
    // saldo es directo y no hace falta leer un solo texto.
    // Lo que de verdad se paga en el Marketplace. `data-product-price` es el precio de LISTA
    // aunque lleves un artefacto de descuento: el sitio pinta al lado el rebajado
    // (`.arp-discount-new`) y lo redondea HACIA ABAJO —150 → 148, 60 → 59, 9999 → 9899, y así
    // las 38 tarjetas con precio del volcado—. Hasta 1.3.5 el panel comparaba el saldo con el de
    // lista, así que en el borde decía «te faltan 2 ARP» de algo que ya te alcanzaba.
    // El épsilon es por la coma flotante: 0.99 no es exacto, y un producto que debería dar un
    // entero podría quedarse una millonésima por debajo y perder un ARP al redondear.
    function precioReal(lista, acc) {
        const d = acc.langDiscount;
        if (lista === null || !(d > 0 && d < 1)) return lista;
        return Math.floor(lista * d + 1e-9);
    }

    function tagCard(card, price, tier, inStock, acc, lista) {
        if (card.querySelector('.awa-tag')) return;
        const tag = noTraducir(el('div', 'awa-tag'));
        if (inStock === false) {
            tag.classList.add('awa-tag--out');
            tag.textContent = t('soldOut');
        } else if (tier !== null && acc.tier !== null && acc.tier < tier) {
            tag.classList.add('awa-tag--tier');
            tag.textContent = t('tierShort', { t: tier });
        } else if (price !== null && acc.balance !== null) {
            if (acc.balance >= price) {
                tag.classList.add('awa-tag--ok');
                tag.textContent = t('afford');
            } else {
                tag.classList.add('awa-tag--short');
                tag.textContent = t('short', { v: nf.format(price - acc.balance) });
            }
        } else return;
        tip(tag, price !== null && acc.balance !== null
            ? (lista !== undefined && lista !== null && lista !== price
                ? t('tipTagDisc', { p: nf.format(price), l: nf.format(lista), b: nf.format(acc.balance) })
                : t('tipTag', { p: nf.format(price), b: nf.format(acc.balance) }))
            : t('tipKeys'));
        card.appendChild(tag);
    }

    // Solo aquí se aplica el descuento de artefacto, y no en la Bóveda: la carta dice «items in
    // the Marketplace», y de la Bóveda no hay volcado con la carta puesta que diga si rebaja.
    function paintMarketplace(acc) {
        document.querySelectorAll(SEL.marketCard).forEach((card) => {
            const stock = card.getAttribute('data-product-in-stock');
            const lista = num(card.getAttribute('data-product-price'));
            tagCard(card, precioReal(lista, acc), null,
                stock === null ? null : stock === 'true', acc, lista);
        });
    }

    // Los filtros del Marketplace —tipo, rareza— NO recargan la página: el sitio pide
    // `/marketplace/ajax/products` y cambia la rejilla entera con
    // `$('#product-grid-container').html(html)` (su `loadProducts`, en
    // dom-marketplace-artifact-discount-2026-09-25.html). Pintadas solo al arrancar, las tarjetas
    // que llegaban así salían sin etiqueta. Se vigilan los hijos directos de la rejilla y nada más:
    // las etiquetas van DENTRO de cada tarjeta, así que ponerlas no despierta al observador. Y
    // `tagCard` se salta la tarjeta que ya lleva la suya.
    function vigilarMarketplace(acc) {
        const rejilla = document.querySelector(SEL.marketGrid);
        if (!rejilla || typeof MutationObserver !== 'function') return;
        new MutationObserver(() => paintMarketplace(acc)).observe(rejilla, { childList: true });
    }

    // Una subasta a ciegas no se compra, se puja, así que los dos datos con los
    // que `tagCard` decide MIENTEN en esa tarjeta y hay que sacarla de ahí:
    //
    //   - `data-product-in-stock` no sigue al stock, sigue al final de la subasta:
    //     vale `true` mientras está abierta Y antes de abrir, y pasa a `false` solo
    //     cuando TERMINA. Verificado con los tres estados: abierta el 2026-09-18
    //     (STALKER 2 y Cronos, `true`), sin empezar el 2026-09-01 (los mismos dos,
    //     `true`) y terminada en agosto (Dinoblade, `false`). Hasta 1.3.1 este
    //     comentario decía lo contrario —`false` también con la subasta abierta—,
    //     inferido del único volcado que había entonces, que era el del final. Lo
    //     que sí rompe es la tarjeta cerrada: ahí `tagCard` rotularía «AGOTADO»
    //     donde toca «Subasta terminada», y no es lo mismo —un stock agotado se
    //     repone y una subasta que cerró no vuelve—.
    //   - `data-product-price` no es lo que pagas. En la de Dinoblade valía 2400
    //     con la entrada en 100 (`data-min-bid-amount`) y las diez ganadoras
    //     entre 7.000 y 8.500, o sea que un «te faltan N ARP» contra 2400 no
    //     significaba nada.
    //
    // Se reconoce por `data-is-blind-auction`, y el estado por `data-auction-active`
    // MAS `data-auction-ended`, que son suyos y no se solapan con los de una tarjeta
    // normal.
    //
    // Los dos atributos hacen falta porque los estados son TRES, no dos. Hasta 1.1.2
    // esto leia solo `data-auction-active` y daba por terminada cualquier subasta que
    // no estuviera abierta, asi que una que AUN NO HABIA ABIERTO salia rotulada
    // «Subasta terminada». No era hipotetico: el 2026-09-01 el Game Vault tenia dos
    // subastas con `active="false"` y `ended="false"` —STALKER 2 y Cronos, con el vault
    // cerrado hasta el 18 de septiembre— y el script las tachaba a las dos durante
    // diecisiete dias. No se habia visto porque ningun volcado tenia ese estado: el de
    // agosto solo traia `ended="true"`, o sea el final (ver
    // docs/dom-marketplace-auction-unstarted-2026-09-01.html).
    //
    // `unlockMs` llega de fuera —lo lee `paintVault` una sola vez— porque el dato es
    // uno para toda la seccion y no vive en la tarjeta.
    function tagAuction(card, unlockMs) {
        if (card.querySelector('.awa-tag')) return;
        const activa = card.getAttribute('data-auction-active') === 'true';
        const attrFin = card.getAttribute('data-auction-ended');
        // Si el marcado NO trae `data-auction-ended`, se cae al criterio de antes
        // («no activa» = terminada). Es la lectura conservadora: da por cerrado lo
        // que no puede fechar, en vez de prometer una apertura que no consta.
        const terminada = attrFin === null ? !activa : attrFin === 'true';
        const minimo = num(card.getAttribute('data-min-bid-amount'));
        const tag = noTraducir(el('div', 'awa-tag'));
        let masTip = '';
        if (activa && minimo !== null) {
            tag.classList.add('awa-tag--bid');
            tag.textContent = t('bidFrom', { v: nf.format(minimo) });
        } else if (activa) {
            tag.classList.add('awa-tag--bid');
            tag.textContent = t('bidOpen');
        } else if (!terminada) {
            tag.classList.add('awa-tag--soon');
            const falta = unlockMs === null || unlockMs === undefined ? null : unlockMs - Date.now();
            // La cuenta atras NO se pinta aqui: la pinta el SITIO, en el banner de la
            // seccion («Game Vault abre en: 16 days 16 hours»). Y no es que se decida
            // no competir con el: es que `vaultUnlockMs()` lee justo ese elemento, o
            // sea que si sabemos la fecha es porque el contador esta en pantalla. Un
            // segundo contador diciendo lo mismo dos lineas mas arriba es ruido.
            if (falta !== null && falta > 0) {
                // Lo que SI es de la tarjeta es la puja minima, que ya se conoce antes
                // de abrir (300 y 100 ARP en las dos del 2026-09-01) y es el dato con
                // el que se decide si ahorrar ARP para llegar. Antes solo se ensenaba
                // con la subasta abierta.
                tag.textContent = minimo !== null
                    ? t('bidFrom', { v: nf.format(minimo) })
                    : t('bidPending');
                // La fecha exacta va al aviso de la tarjeta: es lo que el contador del
                // sitio no da —el suyo va redondeado a horas y en su huso—, y ahi no
                // ocupa sitio en pantalla.
                masTip = t('tipOpensAt', { d: fechaLocal(unlockMs) });
            } else {
                // Consta que no ha abierto, pero no hay fecha (o ya paso y la pagina
                // no se ha recargado). Se dice eso y no se inventa una cuenta atras.
                tag.textContent = t('bidPending');
            }
        } else {
            tag.classList.add('awa-tag--out');
            tag.textContent = t('bidOver');
        }
        tip(tag, masTip + t('tipAuction'));
        card.appendChild(tag);
    }

    // El aviso general de la Boveda. NO lleva cuenta atras, y eso es deliberado: el
    // sitio ya pinta la suya justo encima («Game Vault abre en: 16 days 16 hours»),
    // asi que repetirla era un segundo contador diciendo lo mismo. Aqui va solo lo
    // que el suyo NO da:
    //
    //   - La FECHA EXACTA en el reloj del usuario. El contador del sitio viene
    //     redondeado a horas, y su dato de origen esta en UTC: 18:00 UTC no son las
    //     18:00 de nadie en particular, y para estar delante hace falta la hora.
    //   - La CAMPANA, que es el unico control del script que arma algo en vez de
    //     solo informar.
    //
    // Vale para las DIECIOCHO tarjetas —`data-unlock-date` es uno para toda la
    // seccion y hasta que llegue todas van con `data-product-disabled="true"`—, y
    // por eso se dice una vez y no dieciocho.
    function paintVaultBanner(unlockMs) {
        if (unlockMs === null || unlockMs <= Date.now()) return;
        const host = document.querySelector(SEL.vaultBanner);
        if (!host || document.querySelector('.awa-vault')) return;

        const box = noTraducir(el('div', 'awa-vault'));
        const txt = el('div', 'awa-vault__txt');
        txt.appendChild(el('span', 'awa-vault__when', t('vaultOpens', { d: fechaLocal(unlockMs) })));
        box.appendChild(txt);

        const campana = el('button', 'awa-vault__bell');
        const pintarCampana = () => {
            const on = vaultArmado() !== null;
            campana.textContent = on ? t('bidUnremind') : t('bidRemind');
            campana.classList.toggle('awa-vault__bell--on', on);
            // El aviso se reescribe con el estado, y por eso va con setAttribute y
            // no una sola vez: el tooltip propio devuelve el `title` al cerrarse,
            // asi que el que quede puesto tiene que ser el del estado actual.
            campana.setAttribute('title', t('tipRemind'));
        };
        campana.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (vaultArmado() !== null) desarmarVault(); else armarVault(unlockMs);
            hideTip();
            pintarCampana();
        });
        pintarCampana();
        tip(campana, t('tipRemind'));
        box.appendChild(campana);
        // DETRAS del banner y no dentro: `.gv-section-banner` es la caja de la
        // imagen, con su overlay posicionado encima, asi que un hijo mas quedaba
        // invisible. Como hermano cae debajo, en el flujo, donde se lee.
        host.insertAdjacentElement('afterend', box);
    }

    // El cartel de la Tienda de Batalla mientras no abre: la fecha de apertura en tu reloj y la
    // campana. Mismo molde que el de la Bóveda —y su misma clase, para heredar el aspecto—, con
    // `awa-tienda` para que cada uno se retire por su fecha.
    function paintStoreBanner() {
        const abre = tiendaAbreMs();
        if (abre === null) return;
        const host = document.querySelector(SEL.storeBanner);
        if (!host || document.querySelector('.awa-tienda')) return;

        const box = noTraducir(el('div', 'awa-vault'));
        const txt = el('div', 'awa-vault__txt');
        txt.appendChild(el('span', 'awa-vault__when', t('vaultOpens', { d: fechaLocal(abre) })));
        box.appendChild(txt);

        const campana = el('button', 'awa-vault__bell');
        const pintarCampana = () => {
            const on = tiendaArmada() !== null;
            campana.textContent = on ? t('bidUnremind') : t('bidRemind');
            campana.classList.toggle('awa-vault__bell--on', on);
            campana.setAttribute('title', t('tipRemindStore'));
        };
        campana.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (tiendaArmada() !== null) desarmarTienda(); else armarTienda(abre);
            hideTip();
            pintarCampana();
        });
        pintarCampana();
        tip(campana, t('tipRemindStore'));
        box.appendChild(campana);
        // El banner de la tienda es una COLUMNA (`col-lg-8 …`) dentro de una fila flex de
        // Bootstrap, no una caja suelta como el de la Bóveda: colgado detrás tal cual, el cartel
        // entraba en la misma fila y se quedaba a su lado, encogiéndolo (captura del usuario,
        // 2026-09-30). Va dentro de una columna con las mismas clases que el banner, que no cabe en
        // la misma línea y baja debajo de él, centrada y con su mismo ancho.
        const col = el('div', String(host.className).replace(/\b(token-store-banner|full)\b/g, '').trim() + ' awa-tienda');
        col.appendChild(box);
        host.insertAdjacentElement('afterend', col);
    }

    function paintVault(acc) {
        // Una sola lectura para todas las tarjetas: el contador es de la seccion.
        const unlockMs = vaultUnlockMs();
        paintVaultBanner(unlockMs);
        document.querySelectorAll(SEL.vaultCard).forEach((card) => {
            if (card.getAttribute('data-is-blind-auction') === 'true') { tagAuction(card, unlockMs); return; }
            const stock = card.getAttribute('data-product-in-stock');
            tagCard(card, num(card.getAttribute('data-product-price')),
                num(card.getAttribute('data-arp-tier')),
                stock === null ? null : stock === 'true', acc);
        });
    }

    // ------------------------------------------------------------------
    // Estilos
    // ------------------------------------------------------------------
    function injectCss() {
        if (document.getElementById('awa-arp-css')) return;
        const css = el('style');
        css.id = 'awa-arp-css';
        const W = '#' + WIDGET_ID;
        css.textContent = [
            W + '{position:fixed;z-index:99999;width:246px;',
            'font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ee;',
            'background:rgba(17,22,29,.96);border:1px solid #2b3644;border-radius:10px;',
            'box-shadow:0 6px 20px rgba(0,0,0,.45);overflow:hidden;}',
            // Arriba a la derecha por defecto: abajo a la derecha está el selector
            // de idioma de AWA y abajo a la izquierda su botón de cookies.
            W + '.awa-w--tr{top:92px;right:14px;}',
            W + '.awa-w--br{bottom:76px;right:14px;}',
            W + '.awa-w--bl{bottom:76px;left:14px;}',
            W + '.awa-w--tl{top:92px;left:14px;}',
            W + ' .awa-w__head{display:flex;align-items:center;justify-content:space-between;',
            'padding:8px 10px;background:#1b2230;border-bottom:1px solid #2b3644;}',
            W + ' .awa-w__title{font-size:12px;letter-spacing:.03em;text-transform:uppercase;}',
            W + ' .awa-w__tools{display:flex;gap:5px;}',
            W + ' .awa-w__btn{font:inherit;line-height:1.2;cursor:pointer;background:transparent;',
            'border:1px solid #3a465a;border-radius:4px;color:#9aa4b2;padding:3px 8px;min-width:26px;}',
            W + ' .awa-w__btn:hover{color:#fff;border-color:#7d8899;}',
            W + '.awa-w--folded .awa-w__body{display:none;}',
            W + ' .awa-w__body{padding:9px 10px 10px;}',
            W + ' .awa-w__acct{margin-bottom:8px;}',
            W + ' .awa-w__arp{display:block;font-size:17px;font-weight:600;color:#01f5ff;}',
            W + ' .awa-w__sub{display:block;color:#9aa4b2;font-size:11px;}',
            W + ' .awa-w__line{display:flex;justify-content:space-between;gap:8px;padding:3px 0;outline:none;}',
            W + ' .awa-w__line:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .awa-w__k{color:#b8c1cd;}',
            W + ' .awa-w__v{font-weight:600;white-space:nowrap;}',
            W + ' .awa-w__line--done .awa-w__v{color:#67d98b;}',
            W + ' .awa-w__line--todo .awa-w__v{color:#ffcf66;}',
            // Tercer tono: ni hecho ni pendiente. Hoy solo lo usa Discord el fin de
            // semana, y por eso es gris y no verde: verde diria «ya esta», y no lo esta.
            W + ' .awa-w__line--off .awa-w__v{color:#8b95a3;}',
            // La línea que además LLEVA a algún sitio. La flecha va con la
            // etiqueta y no con la cifra: pertenece a lo que se abre, no al dato.
            W + ' .awa-w__line--go{cursor:pointer;border-radius:4px;margin:0 -4px;padding:3px 4px;}',
            W + ' .awa-w__line--go:hover{background:rgba(1,245,255,.08);}',
            W + ' .awa-w__line--go:hover .awa-w__k{color:#01f5ff;}',
            W + ' .awa-w__go{opacity:.65;}',
            // El resaltado de la sección a la que lleva una línea (ver enfocar). Fuera del panel,
            // en las tarjetas del sitio: un contorno que se desvanece, sin mover nada de sitio.
            '.awa-foco{outline:2px solid #01f5ff;outline-offset:4px;border-radius:8px;',
            'animation:awa-foco 2.6s ease-out forwards;}',
            '@keyframes awa-foco{0%,60%{outline-color:#01f5ff}100%{outline-color:rgba(1,245,255,0)}}',
            // En una tarjeta del carrusel de un evento el contorno va hacia DENTRO: el visor de
            // Flickity recorta con overflow:hidden todo lo que sale de la tarjeta.
            '.carousel-cell.awa-foco{outline-offset:-3px;}',
            // El único elemento del panel que pide una respuesta, así que es el
            // único que se pinta como algo pulsable de cuerpo entero.
            W + ' .awa-w__alert{display:flex;align-items:flex-start;gap:8px;cursor:pointer;',
            'margin:0 0 8px;padding:6px 8px;border-radius:6px;line-height:1.3;',
            'background:rgba(1,245,255,.10);border:1px solid rgba(1,245,255,.45);color:#01f5ff;}',
            W + ' .awa-w__alert:hover{background:rgba(1,245,255,.18);}',
            W + ' .awa-w__alert:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .awa-w__alert-txt{flex:1 1 auto;font-weight:600;}',
            W + ' .awa-w__alert-x{flex:0 0 auto;opacity:.7;}',
            // La fila que lleva a algun sitio, dentro de la banda. Subrayado al pasar
            // y no un color distinto: la banda ya es cyan entera y otro tono ahi no se
            // leeria como «esto se pulsa», se leeria como «esto es otra cosa».
            W + ' .awa-w__alert-go{cursor:pointer;color:inherit;text-decoration:none;display:block;}',
            W + ' .awa-w__alert-go:hover{text-decoration:underline;}',
            W + ' .awa-w__alert-go:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .awa-w__note{margin:3px 0 6px;padding:5px 7px;border-radius:5px;',
            'background:rgba(255,207,102,.10);border:1px solid rgba(255,207,102,.35);color:#ffcf66;font-size:11px;}',
            W + ' .awa-w__clocks{margin-top:8px;padding-top:7px;border-top:1px solid #2b3644;}',
            W + ' .awa-w__clock{color:#9aa4b2;padding:1px 0;outline:none;}',
            W + ' .awa-w__clock--week{color:#7f8998;}',
            // El reloj del pase abre el simulador: se pinta pulsable como las líneas con flecha. Dos
            // clases y no una, para ganarle al `cursor:help` de todo lo que lleva tooltip en el panel.
            W + ' .awa-w__clock.awa-w__clock--sim{cursor:pointer;border-radius:4px;margin:0 -4px;padding:1px 4px;}',
            W + ' .awa-w__clock--sim:hover{color:#01f5ff;background:rgba(1,245,255,.08);}',
            W + ' .awa-w__clock--sim:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            // Fila entera y no un icono: es el control que más se pulsa y era el
            // que peor se acertaba de los cuatro que había en la cabecera.
            W + ' .awa-w__refresh{display:flex;align-items:center;gap:6px;width:100%;',
            'margin-top:6px;padding:5px 7px;font:inherit;text-align:left;cursor:pointer;',
            'color:#8d97a5;background:transparent;border:1px solid transparent;border-radius:5px;}',
            W + ' .awa-w__refresh:hover{color:#01f5ff;border-color:#3a465a;background:rgba(1,245,255,.06);}',
            W + ' .awa-w__refresh:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .awa-w__age{font-size:11px;}',
            // Mientras relee, el icono gira: sin esto un clic sobre datos que no
            // cambian no se distingue de un botón que no hace nada. Gira solo el
            // icono; si girase el botón entero el texto quedaría ilegible.
            W + ' .awa-w__spin{display:inline-block;line-height:1;}',
            W + ' .awa-w__refresh--busy{color:#01f5ff;}',
            W + ' .awa-w__refresh--busy .awa-w__spin{animation:awa-spin 900ms linear infinite;}',
            '@keyframes awa-spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}',
            W + ' .awa-w__empty{color:#9aa4b2;font-style:italic;}',
            W + ' .awa-w__foot{margin-top:9px;padding-top:8px;border-top:1px solid #2b3644;}',
            W + ' .awa-w__check{display:flex;align-items:center;gap:7px;color:#b8c1cd;cursor:pointer;',
            'user-select:none;line-height:1.25;}',
            W + ' .awa-w__check input{flex:0 0 auto;width:13px;height:13px;margin:0;cursor:pointer;accent-color:#4b72d4;}',
            W + ' .awa-w__lang-row{display:flex;align-items:center;justify-content:space-between;',
            'gap:6px;margin-top:8px;color:#7f8998;font-size:11px;}',
            W + ' .awa-w__lang{font:inherit;padding:1px 3px;border-radius:3px;max-width:120px;',
            'border:1px solid #3a465a;background:#1f2733;color:#e6e9ee;}',
            W + ' .awa-w__btn--info{border-color:#3a465a;padding:1px 4px;}',
            // Tooltip propio: cuelga del body para que no lo recorte el panel, y no
            // recibe puntero para no robarle el hover ni el clic al control.
            '#' + TIP_ID + '{position:fixed;left:0;top:0;z-index:999999;max-width:300px;',
            'padding:8px 10px;border-radius:6px;white-space:normal;',
            'font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ee;',
            'background:#141a22;border:1px solid #01f5ff;box-shadow:0 4px 16px rgba(0,0,0,.55);',
            'opacity:0;pointer-events:none;transition:opacity 120ms ease;}',
            '#' + TIP_ID + '.awa-tip--on{opacity:1;}',
            '#' + WIDGET_ID + ' [title],#' + WIDGET_ID + ' [' + TIP_STASH + ']{cursor:help;}',
            '#' + WIDGET_ID + ' button[title],#' + WIDGET_ID + ' select[title]{cursor:pointer;}',
            // Ficha del script, con la misma forma que en los demás scripts: overlay
            // con padding (el margen lo reserva él, no una altura fija que en un
            // idioma sobra y en otro falta), caja que aparece con un desplazamiento
            // corto, y solo el cuerpo scrollea.
            '.awa-modal{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;',
            'justify-content:center;padding:24px;box-sizing:border-box;background:rgba(0,0,0,.6);',
            'opacity:0;transition:opacity 180ms ease;}',
            '.awa-modal.awa-modal--on{opacity:1;}',
            '.awa-modal__box{display:flex;flex-direction:column;min-width:min(340px,100%);',
            'max-width:560px;max-height:100%;overflow:hidden;box-sizing:border-box;',
            'padding:26px 30px;border-radius:14px;background:#141a22;color:#e6e9ee;',
            'border:1px solid #01f5ff;box-shadow:0 8px 32px rgba(0,0,0,.5);',
            'font:13px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;',
            'transform:translateY(8px) scale(.98);opacity:0;',
            'transition:transform 180ms ease,opacity 180ms ease;}',
            '.awa-modal--on .awa-modal__box{transform:none;opacity:1;}',
            '.awa-modal__head{flex-shrink:0;}',
            '.awa-modal__title{font-weight:700;font-size:17px;margin-bottom:12px;color:#01f5ff;}',
            // Rejilla en dos columnas: con «etiqueta en negrita + valor» en la misma
            // línea, el ancho de la etiqueta empujaba al valor y los cinco salían
            // escalonados.
            '.awa-modal__meta{display:grid;grid-template-columns:auto minmax(0,1fr);',
            'column-gap:10px;row-gap:5px;font-size:13px;}',
            '.awa-modal__k{font-weight:600;color:#9aa4b2;white-space:nowrap;}',
            // Sin esto la URL no parte y estira la caja más allá de su max-width.
            '.awa-modal__v{min-width:0;overflow-wrap:anywhere;}',
            '.awa-modal__v a{color:#01f5ff;text-decoration:underline;}',
            '.awa-modal__hr{flex-shrink:0;height:1px;margin:14px 0;background:#2b3644;}',
            '.awa-modal__body{overflow-y:auto;min-height:0;padding-right:4px;}',
            '.awa-modal__h{font-weight:700;color:#01f5ff;margin-bottom:6px;}',
            '.awa-modal__h--sep{margin-top:16px;}',
            '.awa-modal__body p{margin:0 0 8px;}',
            '.awa-modal__foot{flex-shrink:0;display:flex;align-items:center;justify-content:center;gap:10px;}',
            '.awa-modal__btn{font:inherit;cursor:pointer;padding:5px 18px;border-radius:6px;',
            'border:1px solid #01f5ff;background:rgba(1,245,255,.12);color:#01f5ff;}',
            '.awa-modal__btn:hover{background:rgba(1,245,255,.22);}',
            // El simulador del pase, dentro de la misma caja. Cada fuente en una rejilla de tres
            // columnas —casilla, nombre, ARP al día— para que las cifras queden en una columna y se
            // comparen de un vistazo. Lo típico (lo que no sale en tu registro) va en cursiva y gris:
            // es una referencia, no un dato tuyo. El veredicto, verde si llegas y ámbar si no.
            // Las filas son `<label>` y el COLOR va explícito: el sitio pinta todo `label` de gris casi
            // negro (rgb(40,40,41)), y en la caja oscura las diez filas salían ilegibles —visto en el
            // navegador el 2026-11-10; jsdom no carga la hoja del sitio y no lo podía ver—.
            '.awa-sim__list{display:flex;flex-direction:column;gap:2px;margin:0 0 10px;}',
            '.awa-sim__row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;',
            'column-gap:9px;padding:3px 5px;border-radius:5px;cursor:pointer;user-select:none;color:#e6e9ee;}',
            '.awa-sim__row:hover{background:rgba(1,245,255,.06);}',
            '.awa-sim__row:focus-visible{outline:1px solid #4b72d4;outline-offset:1px;}',
            '.awa-sim__row input{width:14px;height:14px;margin:0;cursor:pointer;accent-color:#4b72d4;}',
            '.awa-sim__v{font-weight:600;white-space:nowrap;}',
            '.awa-sim__v--tipico{font-weight:400;font-style:italic;color:#9aa4b2;}',
            '.awa-sim__res{margin:4px 0 10px;padding:8px 10px;border-radius:8px;font-weight:600;}',
            '.awa-sim__res--ok{background:rgba(103,217,139,.12);border:1px solid rgba(103,217,139,.5);color:#67d98b;}',
            '.awa-sim__res--ko{background:rgba(255,207,102,.10);border:1px solid rgba(255,207,102,.45);color:#ffcf66;}',
            '.awa-modal__body .awa-sim__note{font-size:12px;color:#9aa4b2;}',
            '.awa-modal__body .awa-sim__warn{color:#ffcf66;}',
            '.awa-keys{margin:0 auto 10px;padding:7px 12px;border-radius:8px;text-align:center;',
            'font:600 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;}',
            '.awa-keys--ok{background:rgba(103,217,139,.12);border:1px solid rgba(103,217,139,.5);color:#67d98b;}',
            '.awa-keys--none{background:rgba(255,107,107,.12);border:1px solid rgba(255,107,107,.5);color:#ff8f8f;}',
            '.awa-keys--tier{background:rgba(255,207,102,.12);border:1px solid rgba(255,207,102,.5);color:#ffcf66;}',
            // El aviso de la pagina de una quest. Va justo debajo de la barra del
            // sitio, que vive dentro de un `.col-lg-12.text-dark`: el color del
            // texto va EXPLICITO porque heredarlo lo dejaba negro sobre el fondo
            // oscuro de la pagina.
            '.awa-quest{margin:0 auto 10px;padding:6px 12px;border-radius:8px;text-align:center;',
            'font:600 14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;',
            'background:rgba(1,245,255,.10);border:1px solid rgba(1,245,255,.45);color:#01f5ff;}',
            '.awa-quest--ok{background:rgba(103,217,139,.12);border-color:rgba(103,217,139,.5);color:#67d98b;}',
            '.awa-tag{margin-top:6px;padding:2px 6px;border-radius:4px;text-align:center;',
            'font:600 11px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;}',
            // En una tarjeta de subasta el contador del sitio (`.auction-timer`) va
            // POSICIONADO ENCIMA y centrado, y nuestra etiqueta se anade al final de esa
            // misma tarjeta: con el texto centrado los dos caen en la misma vertical y el
            // contador tapa medio letrero —«Puja desde 300 ARP» se leia «Puja desde ... ARP»,
            // justo la cifra con la que se decide—. Alinear al inicio saca el texto de debajo
            // sin mover nada del sitio. Va `start` y no `left` porque la etiqueta se traduce a
            // dieciseis idiomas, y scoped a `.auction-game` porque las tarjetas normales de la
            // Boveda y del Marketplace no llevan contador encima y ahi el centrado esta bien.
            '.auction-game .awa-tag{text-align:start;}',
            '.awa-tag--ok{background:rgba(103,217,139,.14);color:#67d98b;}',
            '.awa-tag--short{background:rgba(154,164,178,.14);color:#9aa4b2;}',
            '.awa-tag--tier{background:rgba(255,207,102,.14);color:#ffcf66;}',
            '.awa-tag--out{background:rgba(255,107,107,.14);color:#ff8f8f;}',
            // Azul y no verde: «puedes pujar» no es «te alcanza». Lo que cuesta de
            // verdad una subasta no se sabe hasta que cierra (ver tagAuction).
            '.awa-tag--bid{background:rgba(102,181,255,.14);color:#66b5ff;}',
            // El mismo azul, apagado: sigue siendo una subasta —de ahi la familia—
            // pero todavia no se puede pujar, asi que no puede leerse igual de viva
            // que `--bid`. Y no es roja: no ha terminado, no ha empezado.
            '.awa-tag--soon{background:rgba(102,181,255,.07);color:#7f9dbf;}',
            // Aviso general de la Boveda. Cyan y no ambar: informa de cuando abre,
            // no reclama nada ahora; el ambar del panel esta reservado a lo que
            // vence hoy. Se pega al banner de la seccion, ancho completo.
            '.awa-vault{display:flex;align-items:center;justify-content:space-between;gap:12px;',
            'flex-wrap:wrap;margin:10px 0 14px;padding:8px 12px;border-radius:8px;',
            'font:13px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#01f5ff;',
            'background:rgba(1,245,255,.10);border:1px solid rgba(1,245,255,.45);}',
            '.awa-vault__txt{min-width:0;}',
            '.awa-vault__when{font-weight:600;}',
            '.awa-vault__bell{flex:0 0 auto;font:inherit;cursor:pointer;padding:5px 12px;',
            'border-radius:6px;border:1px solid #01f5ff;background:transparent;color:#01f5ff;}',
            '.awa-vault__bell:hover{background:rgba(1,245,255,.18);}',
            // Armada: el relleno la separa de la version «pulsable» de un vistazo,
            // que es lo que hace falta para no armarla dos veces sin darse cuenta.
            '.awa-vault__bell--on{background:rgba(1,245,255,.22);font-weight:600;}',
        ].join('');
        document.head.appendChild(css);
    }

    // ------------------------------------------------------------------
    // Arranque
    // ------------------------------------------------------------------
    function boot() {
        const acc = readAccount();
        if (!acc.logged) return;          // sin sesión no hay nada que contar

        injectCss();

        const path = location.pathname;
        // La rama de `/community-giveaways/` entra y hoy no pinta nada: esos
        // sorteos NO llevan `countryKeys` —comprobado en los dos volcados de la
        // comunidad—, así que `paintGiveaway` se encuentra sin inventario y se
        // va. Se deja a propósito y no se borra: no está mal, está inerte, y si
        // AWA les diera inventario algún día el aviso aparecería solo. Borrarla
        // sería cambiar «no hay nada que decir» por «no lo miramos».
        if (/\/Giveaway\//.test(path) || /\/community-giveaways\//.test(path)) paintGiveaway(acc);
        // La quest NO se filtra por ruta, a diferencia de las de arriba, y es a
        // proposito: `SEL.questBar` solo existe en las paginas de quest empezadas
        // —comprobado contra los sesenta y tantos volcados—, asi que la barra ya es
        // el filtro. Una ruta escrita a mano habria añadido una segunda forma de
        // fallar, y en silencio: si el sitio le pusiera un prefijo de idioma, la
        // linea dejaria de salir sin que nada lo dijera.
        paintQuest();
        if (/^\/marketplace\/game-vault/.test(path)) paintVault(acc);
        else if (yaEstoyEn(STORE_URL)) paintStoreBanner();
        else if (/^\/marketplace/.test(path)) { paintMarketplace(acc); vigilarMarketplace(acc); }

        let { box, list, relojes, refrescar } = buildWidget(acc, alCambiarAlerta);
        document.body.appendChild(box);
        // Si se llegó aquí desde una línea del panel, bajar a su sección. No espera a ningún
        // dato: las tarjetas vienen servidas en el HTML.
        enfocarPendiente();
        // Y en la página de un evento, el carrusel al hito que te toca.
        enfocarHito();
        // Y en la del pase, el hito que toca a la vista, y recargar cuando reclames uno.
        enfocarPase();
        vigilarReclamo();

        let leyendo = false;
        // Lo último que se leyó BIEN de cada cosa. Una relectura fallida no puede
        // borrar el panel: dejarlo en blanco por un fetch caído se lee como «no
        // queda nada» —y además apagaría el aviso, que necesita `daily` para
        // decidir—. Es mejor un dato de hace un rato, con su edad a la vista.
        const ultimo = { daily: null, pass: null, discord: null, evento: null };

        // Lo último que se pintó en amarillo. Lo guarda quien pinta y lo usa quien
        // avisa, y por eso el aviso puede evaluarse en cada tic SIN volver a pedir
        // nada: los de amanecer y de semana de Steam dependen del reloj, no de que
        // acabe de llegar un dato.
        let pendientes = [];

        // Cuándo se ocultó esta pestaña, o 0 si está a la vista. Una pestaña abierta
        // directamente de fondo cuenta desde que carga. Ver revisarRefresco.
        let _ocultaEn = document.hidden ? Date.now() : 0;

        // Declarada (y no `const`) para que se pueda pasar a buildWidget arriba:
        // las declaraciones se izan, las asignaciones no.
        function alCambiarAlerta() { repinta(); }

        // El estado del calendario la última vez que se pintó. Lo usa el reloj
        // para notar que has cobrado un día sin tener que releer el sitio.
        let calFirma = '';

        function repinta() {
            // Una sola lectura para las tres: ahora cruza los dos ejemplares del
            // calendario y escribe en localStorage, así que llamarla tres veces
            // por repintado ya no es gratis.
            const cal = readCalendar(document);
            calFirma = firmaCal(cal);
            pendientes = renderDaily(list, relojes, ultimo.daily, cal,
                ultimo.pass, ultimo.discord, ultimo.evento, acc) || [];
            // El aviso se decide DESPUÉS de pintar, porque necesita saber qué salió
            // en amarillo. Si suena, hay que volver a pintar: su banda no existía
            // cuando se dibujó el panel. La segunda pasada no puede disparar nada
            // —las marcas de «ya sonó» ya están puestas—, así que no hay bucle.
            if (evaluarAvisos(ultimo.daily, cal, ultimo.pass, ultimo.discord, pendientes)) {
                pendientes = renderDaily(list, relojes, ultimo.daily, cal,
                    ultimo.pass, ultimo.discord, ultimo.evento, acc) || [];
            }
        }

        // Tres modos, y la diferencia entre ellos es cuánto se pide a la red:
        //
        //   'inicial' — lo que haya en la página, y si no, la caché; solo pide lo
        //               que falte. Es lo que se hace al cargar.
        //   'auto'    — el reloj. Fuerza SOLO lo volátil: el día y Discord (este,
        //               mientras pueda cambiar: ver getDiscord). El
        //               pase cambia una vez al día, y forzarlo cada cuarto de hora
        //               era una petición tirada a la basura por ciclo.
        //   'manual'  — el botón. Fuerza las tres, que para eso lo pulsas.
        //   'tope'    — la carrera hacia un tope (ver cadenciaCarrera). SOLO el Centro de
        //               control, que es lo único que cambia mientras ves Twitch: ni el
        //               registro, ni el pase, ni el evento, que en una pestaña de fondo
        //               serían peticiones para un panel que no estás mirando.
        function pintar(modo) {
            if (leyendo) return Promise.resolve();
            leyendo = true;
            _intentoEn = Date.now();
            store(REFRESH_KEY, String(_intentoEn));
            if (modo === 'manual') refrescar.classList.add('awa-w__refresh--busy');
            const dia = modo === 'auto' || modo === 'manual' || modo === 'tope';
            const solo = modo === 'tope';
            // El evento se fuerza solo a mano, como el pase y por lo mismo: son dos
            // peticiones (indice + pagina del evento) para un dato que cambia con la
            // hora, no con el cuarto de hora.
            return Promise.all([getDaily(dia),
                solo ? null : getPass(modo === 'manual'),
                solo ? null : getDiscord(dia, modo === 'manual'),
                solo ? null : getEvento(modo === 'manual')])
                .then(([daily, pass, discord, evento]) => {
                    // Antes de fusionar y de pintar: el aviso de tope se decide al pintar y
                    // necesita saber si esta lectura vio subir el contador.
                    anotarCarrera(daily);
                    ultimo.daily = fusionar(ultimo.daily, daily);
                    ultimo.pass = fusionar(ultimo.pass, pass);
                    ultimo.discord = fusionar(ultimo.discord, discord);
                    ultimo.evento = fusionar(ultimo.evento, evento);
                    // La edad solo avanza si de verdad se leyó algo nuevo: si no,
                    // el «↻ hace un momento» estaría mintiendo sobre un dato viejo.
                    if (daily) _leidoEn = Date.now();
                    repinta();
                })
                .catch(() => { /* sin red: se queda lo que hubiera */ })
                .then(() => {
                    leyendo = false;
                    refrescar.classList.remove('awa-w__refresh--busy');
                });
        }

        // Lo que trajo OTRA pestaña, sin pedir nada. Es la mitad barata de la
        // coordinación: una pide y las demás se enteran por localStorage.
        function pintarDeAlmacen() {
            const d = leerAlmacen(CACHE_KEY);
            // El pase de otra pestaña solo si es el de la temporada que se conoce (ver getPass).
            const conocida = urlGuardada();
            const paCrudo = leerAlmacen(PASS_KEY);
            const pa = paCrudo && conocida && paCrudo.url === conocida.url ? paCrudo : null;
            const lo = leerAlmacen(LOG_KEY);
            if (!d && !pa && !lo) return false;
            // La pestaña que leyó ya lo apuntó; esto solo cubre que lo leyera una versión
            // anterior del script. Lo repetido no cuenta: anotarCarrera descarta lo que no
            // sea más nuevo.
            anotarCarrera(d);
            ultimo.daily = fusionar(ultimo.daily, d);
            ultimo.pass = fusionar(ultimo.pass, pa);
            ultimo.discord = fusionar(ultimo.discord, lo);
            if (d && d.at > _leidoEn) _leidoEn = d.at;
            repinta();
            return true;
        }

        pintar('inicial');

        function alPulsarRefresco() { hideTip(); pintar('manual'); }
        refrescar.addEventListener('click', alPulsarRefresco);

        // Rehacer el panel entero es la forma barata de cambiar de idioma: las
        // cadenas están repartidas por cada nodo y su `title`, así que traducir
        // en sitio sería recorrerlo todo. La posición, el plegado y la casilla
        // viven en localStorage, así que el panel vuelve como estaba.
        function rehacer() {
            hideTip();
            box.remove();
            const nuevo = buildWidget(acc, alCambiarAlerta);
            box = nuevo.box; list = nuevo.list; relojes = nuevo.relojes; refrescar = nuevo.refrescar;
            document.body.appendChild(box);
            refrescar.addEventListener('click', alPulsarRefresco);
            renderDaily(list, relojes, ultimo.daily, readCalendar(document),
                ultimo.pass, ultimo.discord, ultimo.evento, acc);
            // La linea de la quest se rehace con el panel, y hace falta: se pinta UNA
            // VEZ al arrancar, y al arrancar el idioma puede ser el de ENTRADA y no el
            // que Weglot va a dejar pintado (ver siteLang). Sin esto, la barra quedaba
            // con su texto en un idioma y el panel de al lado en otro.
            //
            // El aviso de claves de los sorteos y las etiquetas de las tarjetas tienen
            // el mismo problema y NO se arreglan aqui: son otro cambio, y mezclarlo con
            // este haria que un bump dijera dos cosas.
            const questVieja = document.querySelector('.awa-quest');
            if (questVieja) { questVieja.remove(); paintQuest(); }
        }

        // Weglot llega tarde: cuando arranca el script su selector no existe y su
        // API tampoco, así que el primer idioma puede salir mal (ver siteLang).
        // Se revisa medio minuto al arrancar, y luego con el reloj —que además
        // recoge el caso de que el usuario cambie de idioma sin recargar—.
        function vigilarIdioma() {
            const nuevo = idiomaVigente();
            if (nuevo === LANG) return false;
            aplicarIdioma(nuevo);
            rehacer();
            return true;
        }
        let weglotEnganchado = false;
        function engancharWeglot() {
            if (weglotEnganchado) return true;
            try {
                const wg = pageWindow().Weglot;
                if (!wg || typeof wg.on !== 'function') return false;
                wg.on('languageChanged', () => vigilarIdioma());
                weglotEnganchado = true;
                return true;
            } catch (e) { return false; }
        }
        engancharWeglot();

        let intentosIdioma = 0;
        const relojIdioma = setInterval(() => {
            // El enganche va DENTRO de este sondeo y no en un intervalo propio:
            // el panel ya tiene dos relojes vivos y una prueba que los cuenta,
            // porque un temporizador que nadie apaga es una fuga silenciosa.
            engancharWeglot();
            if (vigilarIdioma() || ++intentosIdioma > 60) clearInterval(relojIdioma);
        }, 500);

        // Y DESPUÉS de esos treinta segundos, el sondeo se acaba: a partir de ahí
        // solo quedaba el reloj de 30 s, así que cambiar de idioma en el selector
        // de AWA tardaba hasta medio minuto en llegar al panel. Se ve como «a
        // veces no lo hace», que es lo que reportó el usuario, porque medio minuto
        // es más de lo que nadie espera mirando.
        //
        // Dos avisos inmediatos, y los dos son del propio sitio:
        //
        //   1. El evento de Weglot. Es la fuente que manda —`getCurrentLang()` ya
        //      es la primera opción de `siteLang()`—, así que escuchar su cambio
        //      es enterarse en el mismo instante. Su API no está al arrancar, por
        //      eso se engancha aquí y también desde el sondeo de arriba.
        //   2. El `lang` del <html>. Weglot lo reescribe al cambiar de idioma, y
        //      un observer de ESE ATRIBUTO Y NADA MÁS no se ve a sí mismo: rehacer
        //      el panel no toca el <html>, así que no hay bucle. (La lección de
        //      «un observer que se ve a sí mismo» costó un repintado cada 200 ms
        //      en otro script; aquí el alcance es un atributo de un solo nodo.)
        //
        // El reloj de 30 s se queda como última red: si el sitio cambiara de
        // mecanismo, el panel seguiría acabando en el idioma correcto.
        // El segundo aviso inmediato, para cuando la API de Weglot no esté: se
        // vigila lo que el sitio CAMBIA al traducir. Y no es el `lang` del <html>
        // —o no solo—: en el volcado del Centro de control el idioma vigente lo
        // marca la clase `wgcurrent` moviéndose entre los <div> del selector, que
        // es justo lo que `siteLang()` lee en segundo lugar. Vigilar solo el
        // <html> habría parecido que funcionaba y no habría reaccionado.
        //
        // El observer no se ve a sí mismo: mira `class` dentro del selector de
        // Weglot y `lang` en el <html>, y `rehacer()` no toca ninguno de los dos.
        try {
            const alCambiar = new MutationObserver(() => vigilarIdioma());
            alCambiar.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
            const conmutador = document.querySelector('#weglot-switcher-1, .weglot_switcher');
            if (conmutador) {
                alCambiar.observe(conmutador, { attributes: true, attributeFilter: ['class'], subtree: true });
            }
        } catch (e) { /* sin MutationObserver */ }

        // Volver a la pestaña ya NO borra la marca 👽: eso la convertía en un aviso
        // que se cancelaba solo por mirar de refilón, aunque no hubieras hecho
        // nada. Ahora se apaga marcando el aviso como visto en el panel, que es
        // un acto y no un accidente. Lo que sí se hace al volver es mirar si el
        // dato quedó viejo mientras no mirabas.
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) { _ocultaEn = Date.now(); return; }
            _ocultaEn = 0;
            soltarDialogoPendiente();
            revisarRefresco();
        });
        // Y si la página se cargó con un aviso sin ver, la marca vuelve al título.
        if (leerAviso()) marcarTitulo();

        // El sitio avisa por su cuenta de que ha cobrado un día del calendario
        // —`$('body').trigger('pac.claim.success')`—, y ese es el ÚNICO instante en
        // que la copia del overlay dice la verdad: al cerrarla se vacía. Es un
        // evento de jQuery, y los eventos propios de jQuery no llegan a
        // `addEventListener`, así que hay que pedírselo a la jQuery de la página.
        // Si no está, lo recoge el reloj de abajo unos segundos después.
        try {
            const jq = pageWindow().jQuery;
            if (jq) jq('body').on('pac.claim.success', () => repinta());
        } catch (e) { /* sin jQuery en la página */ }

        // Los relojes se repintan solos: calcularlos una vez al cargar es el
        // fallo que ya se pagó en el panel de Bing Rewards.
        //
        // Y el AVISO tiene el mismo problema, que es peor porque no se ve: si
        // solo se decide al pintar, una pestaña abierta desde antes del último
        // tramo del día nunca llega a evaluarlo. O sea que el sonido no sonaba
        // «cuando llega la hora», sonaba solo si recargabas una página dentro de
        // la media hora justa —que es casi nunca, y precisamente el rato en el
        // que se supone que sirve—. Así que la ventana se vigila con el reloj.
        // Cuándo toca volver a pedir, y sobre todo cuándo NO.
        //
        // Los términos del sitio prohíben usar «any robot… or other manual or
        // automatic device or process to retrieve… its contents», así que un
        // panel que pide en bucle no es gratis por muy tuyas que sean las páginas.
        // Tres frenos, y ninguno le quita nada al panel que estás mirando:
        //
        //   - **Pestaña oculta, nada.** Una pestaña de fondo pidiendo ocho horas
        //     es el peor patrón y el menos útil: se relee al volver a ella.
        //   - **Una pestaña pide, todas se enteran.** La hora del último refresco
        //     se comparte por localStorage; la que llega tarde repinta de la caché
        //     en vez de pedir lo mismo otra vez.
        //   - **El automático no fuerza el pase** (ver `pintar`).
        //
        // Hay dos excepciones a lo de la pestaña oculta, y las dos son de avisos: si
        // no se relee, no se puede decidir si avisar —y es justo cuando no estás
        // mirando cuando el aviso sirve—.
        //
        //   - La ventana del aviso de fin de día: 6 ciclos al día como mucho.
        //   - La carrera hacia un tope (ver cadenciaCarrera): mientras el tiempo en el
        //     sitio o Twitch suben, y solo el Centro de control. Se acaba sola en
        //     cuanto el contador llega o se para.
        //
        // La carrera necesita haber VISTO subir el contador, y con la pestaña de
        // fondo no se lee. El caso de siempre —abres AWA y te vas a ver Twitch— no
        // arrancaba nunca. Así que durante la media hora siguiente a ocultarla, si
        // queda un tope pendiente, la pestaña sigue al paso de 15 minutos, como si
        // la miraras: dos lecturas como mucho, y si en ellas sube, sigue la carrera.
        function revisarRefresco() {
            const ahora = Date.now();
            const enVentana = alertsOn()
                && recall(VISTO_DIA_KEY) !== utcStamp(ahora)
                && msToDailyReset(new Date()) <= ALERT_MINUTES * 60 * 1000;
            const carrera = cadenciaCarrera(ahora);
            const gracia = document.hidden && _ocultaEn > 0
                && ahora - _ocultaEn <= CARRERA_PARADA_MS && topePendiente(ahora);
            if (document.hidden && !enVentana && carrera === null && !gracia) return false;
            const cada = enVentana ? ALERT_REFRESH_MS : Math.min(REFRESH_MS, carrera || REFRESH_MS);
            // Dentro de la ventana se relee más seguido, porque ahí decidir con un
            // dato viejo significa avisar en falso o no avisar; y mirar una sola
            // vez daría por pendiente algo que se acaba de hacer.
            if (ahora - _intentoEn < cada) return false;
            const ajeno = Number(recall(REFRESH_KEY)) || 0;
            if (ahora - ajeno < cada) {
                // La lectura de la otra pestaña cuenta como intento de esta. Si no, `_intentoEn`
                // seguía viejo y cada tic de 30 s volvía a entrar aquí y repintaba el panel —el
                // tooltip abierto y el foco de teclado se iban con él— hasta que `ajeno` caducaba.
                _intentoEn = ajeno;
                return pintarDeAlmacen();
            }
            // Lo de siempre si toca por el reloj normal o por la ventana; solo el día
            // si lo adelanta la carrera, o si la pestaña está de fondo.
            const porCarrera = !enVentana && (document.hidden || ahora - _intentoEn < REFRESH_MS);
            pintar(porCarrera ? 'tope' : 'auto');
            return true;
        }

        setInterval(() => {
            if (vigilarIdioma()) return;      // rehacer ya repinta todo
            refreshClocks(relojes);
            vigilarTitulo();

            // Cobrar un día del calendario no cambia ningún dato que se pida por
            // red: pasa entero en el DOM, y en un overlay que el sitio vacía al
            // cerrarlo. Sin vigilarlo aquí, la línea seguiría en amarillo hasta la
            // siguiente relectura, hasta un cuarto de hora después.
            if (firmaCal(readCalendar(document)) !== calFirma) { repinta(); return; }

            // Empieza un día nuevo. Dos cosas, y ninguna puede esperar al ciclo
            // normal de 15 minutos:
            //
            //   - **Lo de ayer se tira.** Los contadores del sitio se ponen a cero
            //     a las 00:00 UTC, pero `ultimo` sigue guardando los de ayer, y
            //     `fusionar` los conserva —que es lo correcto DENTRO de un día y
            //     lo peor posible al cruzarlo—. Sin esto el panel enseñaría «5/5 ✅»
            //     un cuarto de hora largo con el día entero por hacer.
            //   - **Se relee ya**, aunque los avisos estén apagados y aunque la
            //     pestaña esté oculta: es una vez al día, y es la lectura que hace
            //     que el panel signifique algo al empezar.
            //
            // El pase NO se tira: su reloj es la temporada, no el día.
            if (amaneció()) {
                ultimo.daily = null;
                ultimo.discord = null;
                // Salvo que otra pestaña ya haya leído el día nuevo: con varias abiertas, cada una
                // pedía el Centro de control y el registro en el mismo minuto. No basta con que
                // REFRESH_KEY sea de hoy —se escribe al EMPEZAR a leer, y la lectura puede seguir
                // en vuelo—: hacen falta además el Centro de control y el registro ya guardados con
                // fecha de hoy. Con uno solo, la línea del otro se quedaría vacía hasta el cuarto de
                // hora siguiente, porque `_intentoEn` frena la relectura.
                const ajeno = Number(recall(REFRESH_KEY)) || 0;
                if (utcStamp(ajeno) === utcStamp(Date.now()) && leerAlmacen(CACHE_KEY)
                    && leerAlmacen(LOG_KEY) && pintarDeAlmacen()) {
                    _intentoEn = ajeno;
                    return;
                }
                pintar('auto');
                return;
            }
            // El aviso se evalúa en CADA tic y no solo al repintar: dos de los
            // tres dependen del reloj —el amanecer y la semana de Steam— y
            // esperar a que llegue un dato nuevo es cómo el aviso de la noche se
            // pasaba de largo antes (§14.2).
            //
            // Pero primero se mira si toca releer, y si va a haber repintado NO se
            // evalúa aquí: `repinta` lo hará con el dato nuevo. Si no, la media
            // hora final decidiría con datos de hasta un cuarto de hora antes y
            // podría avisar de algo que ya hiciste.
            if (!revisarRefresco()) {
                if (evaluarAvisos(ultimo.daily, readCalendar(document), ultimo.pass,
                    ultimo.discord, pendientes)) repinta();
            }
        }, 30000);
        bindTips();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
