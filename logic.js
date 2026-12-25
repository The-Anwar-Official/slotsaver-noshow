// SlotSaver core logic — pure functions, testable in Node and browser.
(function (root) {
  function cleanPhone(p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.length === 10) d = "91" + d; // India default
    return d;
  }
  function riskScore(a, now) {
    // 0-100: higher = more likely to no-show
    var s = 10;
    s += Math.min(40, (a.pastNoShows || 0) * 20);
    if (!a.confirmed) s += 25;
    var hours = (new Date(a.when).getTime() - (now || Date.now())) / 36e5;
    if (hours < 0) s += 10;
    else if (hours < 3) s += a.confirmed ? 0 : 15;
    else if (hours > 72) s += 10; // booked far ahead, easy to forget
    if (!cleanPhone(a.phone)) s += 10;
    return Math.max(0, Math.min(100, s));
  }
  function riskLabel(score) {
    return score >= 60 ? "High" : score >= 35 ? "Medium" : "Low";
  }
  function reminderMessage(a, clinic, lang) {
    var when = new Date(a.when).toLocaleString("en-IN", {
      weekday: "short", day: "numeric", month: "short",
      hour: "numeric", minute: "2-digit", hour12: true
    });
    if (lang === "hinglish") {
      return "Namaste " + a.name + " ji, " + clinic + " se reminder hai. Aapki " +
        a.service + " appointment " + when + " par hai. Kripya reply karein: 1 = Confirm, 2 = Reschedule. Dhanyavaad!";
    }
    return "Hello " + a.name + ", this is a reminder from " + clinic + ". Your " +
      a.service + " appointment is on " + when + ". Please reply 1 to Confirm or 2 to Reschedule. Thank you!";
  }
  function whatsAppLink(a, clinic, lang) {
    var phone = cleanPhone(a.phone);
    if (!phone) return "";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(reminderMessage(a, clinic, lang));
  }
  function stats(list, now) {
    now = now || Date.now();
    var today = new Date(now).toDateString();
    var done = list.filter(function (a) { return a.status === "done"; }).length;
    var noShow = list.filter(function (a) { return a.status === "noshow"; }).length;
    var upcoming = list.filter(function (a) { return a.status === "upcoming"; });
    var atRisk = upcoming.filter(function (a) { return riskScore(a, now) >= 60; });
    return {
      total: list.length,
      today: list.filter(function (a) { return new Date(a.when).toDateString() === today && a.status === "upcoming"; }).length,
      upcoming: upcoming.length,
      atRiskCount: atRisk.length,
      atRiskRevenue: atRisk.reduce(function (sum, a) { return sum + (Number(a.fee) || 0); }, 0),
      noShowRate: (done + noShow) ? Math.round(noShow / (done + noShow) * 100) : 0
    };
  }
  function toCSV(list) {
    var esc = function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; };
    var rows = [["Name", "Phone", "Service", "When", "Fee", "Confirmed", "PastNoShows", "Status"].join(",")];
    list.forEach(function (a) {
      rows.push([a.name, a.phone, a.service, a.when, a.fee, a.confirmed ? "yes" : "no", a.pastNoShows || 0, a.status].map(esc).join(","));
    });
    return rows.join("\n");
  }
  var api = { cleanPhone, riskScore, riskLabel, reminderMessage, whatsAppLink, stats, toCSV };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SlotSaver = api;
})(typeof window !== "undefined" ? window : globalThis);
