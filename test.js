const assert = require("assert");
const S = require("./logic.js");
const now = Date.now(), h = 36e5;

// phone cleaning
assert.strictEqual(S.cleanPhone("98765 43210"), "919876543210");
assert.strictEqual(S.cleanPhone("+91 98765-43210"), "919876543210");
assert.strictEqual(S.cleanPhone(""), "");

// risk: repeat no-show + unconfirmed + soon = high
const risky = { name: "R", phone: "9876543210", service: "Physio", when: new Date(now + 2 * h).toISOString(), fee: 600, pastNoShows: 2, confirmed: false, status: "upcoming" };
assert.ok(S.riskScore(risky, now) >= 60, "risky should be high: " + S.riskScore(risky, now));
assert.strictEqual(S.riskLabel(S.riskScore(risky, now)), "High");

// confirmed, no history = low
const safe = { ...risky, pastNoShows: 0, confirmed: true, when: new Date(now + 26 * h).toISOString() };
assert.strictEqual(S.riskLabel(S.riskScore(safe, now)), "Low");

// reminder + WhatsApp link
assert.ok(S.reminderMessage(risky, "Sharma Physio", "en").includes("reply 1 to Confirm"));
assert.ok(S.reminderMessage(risky, "Sharma Physio", "hinglish").includes("Namaste"));
assert.ok(S.whatsAppLink(risky, "Sharma Physio", "en").startsWith("https://wa.me/919876543210?text="));
assert.strictEqual(S.whatsAppLink({ ...risky, phone: "" }, "X", "en"), "");

// stats
const list = [risky, safe,
  { ...safe, status: "done" }, { ...safe, status: "noshow" }];
const st = S.stats(list, now);
assert.strictEqual(st.atRiskCount, 1);
assert.strictEqual(st.atRiskRevenue, 600);
assert.strictEqual(st.noShowRate, 50);

// CSV escaping
assert.ok(S.toCSV([{ ...risky, name: 'A "B"' }]).includes('"A ""B"""'));

console.log("All SlotSaver tests passed.");
