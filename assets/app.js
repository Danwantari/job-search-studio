/* Shared layout + helpers. */
(function () {
  var page = document.body.getAttribute("data-page") || "";

  var nav = document.getElementById("nav");
  if (nav) {
    var links = [
      ["index.html", "Home", "home"],
      ["check.html", "Free Profile Check", "check"],
      ["dashboard.html", "Client Dashboard", "dashboard"],
      ["report.html", "Weekly Report", "report"],
      ["ops.html", "Ops Dashboard", "ops"],
      ["counsellor.html", "Counsellor Brief", "counsellor"]
    ];
    var html = '<div class="nav-inner"><a class="brand" href="index.html">Job Search <span>Studio</span></a><div class="nav-links">';
    links.forEach(function (l) {
      html += '<a href="' + l[0] + '"' + (page === l[2] ? ' class="active"' : "") + ">" + l[1] + "</a>";
    });
    html += "</div></div>";
    nav.innerHTML = html;
  }

  var footer = document.getElementById("footer");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap"><div class="footer">' +
      "<p><b>Job Search Studio</b> is a concept project for a Y-Axis product interview. It is not a Y-Axis product and uses no Y-Axis material.</p>" +
      "<p>Every person, company, number and metric on this site is <b>sample data</b>. AI features here only draft; a consultant always reviews.</p>" +
      "</div></div>";
  }

  JSS.clientById = function (id) {
    return JSS.clients.find(function (c) { return c.id === id; });
  };
  JSS.appsFor = function (id) {
    return JSS.applications.filter(function (a) { return a.clientId === id; });
  };
  JSS.daysSince = function (dateStr) {
    return JSS.daysBetween(dateStr, JSS.TODAY);
  };
  JSS.fmtDate = function (dateStr) {
    var d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };
  JSS.badgeFor = function (stage) {
    var cls = "badge";
    if (stage === "Interview" || stage === "Offer") cls += " ok";
    else if (stage === "Reply") cls += " accent";
    return '<span class="' + cls + '">' + stage + "</span>";
  };
  JSS.replyRate = function (apps) {
    if (!apps.length) return 0;
    var replied = apps.filter(function (a) {
      return ["Reply", "Interview", "Offer"].indexOf(a.stage) !== -1;
    }).length;
    return Math.round((replied / apps.length) * 100);
  };
})();
