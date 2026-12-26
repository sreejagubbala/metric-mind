/* MetricMind — hosted workspace behaviour.
 * Dashboard, charts, answers, import/export and reports run in the browser
 * on window.METRICMIND_DATA (website/data.js), built from the real dataset.
 */
(function () {
  "use strict";

  const ORIGINAL_DATA = window.METRICMIND_DATA;
  if (!ORIGINAL_DATA) return;
  const ORIGINAL_SOURCE = "clean_global_superstore.csv";

  let D = ORIGINAL_DATA;
  let S = D.summary;
  let importedSource = ORIGINAL_SOURCE;
  let importedCsvText = null;
  let historyFallback = [];
  let currentView = "dashboard";
  let busy = false;

  /* ---------- theme colours ---------- */
  const C = {
    ink: "#101828",
    green: "#0E7A5F",
    terracotta: "#D97757",
    gold: "#E3A008",
    blue: "#3B6EA5",
    sage: "#8A9A5B",
    violet: "#7A6FA8",
    slate: "#64748B",
    greenTint: "rgba(14, 122, 95, 0.08)",
    terraTint: "rgba(217, 119, 87, 0.10)",
  };
  const PALETTE = [C.green, C.blue, C.terracotta, C.gold, C.sage, C.violet, "#B45309", C.slate, "#0F766E", "#9A3412", "#475569", "#CA8A04"];

  /* ---------- formatting ---------- */
  const fmtMoney = (v) =>
    (v < 0 ? "-" : "") +
    "$" +
    Math.abs(Number(v)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = (v) => Number(v).toLocaleString("en-US");
  const fmtPct = (v) => Number(v).toFixed(2) + "%";
  const share = (part, whole) => (whole ? ((part / whole) * 100).toFixed(1) + "%" : "0.0%");
  const top = (arr, key) => [...arr].sort((a, b) => b[key] - a[key]);
  const round2 = (v) => Math.round(Number(v) * 100) / 100;
  const round1 = (v) => Math.round(Number(v) * 10) / 10;

  function fmtCompact(v) {
    const n = Number(v);
    const abs = Math.abs(n);
    const sign = n < 0 ? "-" : "";
    if (abs >= 1000000) return sign + "$" + (abs / 1000000).toFixed(2) + "M";
    if (abs >= 1000) return sign + "$" + Math.round(abs / 1000) + "K";
    return sign + "$" + Math.round(abs);
  }
  function formatValue(v, type) {
    if (type === "int") return fmtInt(v);
    if (type === "percent") return Number(v).toFixed(1) + "%";
    return fmtMoney(v);
  }
  function formatTick(v, type) {
    if (type === "percent") return Number(v).toFixed(0) + "%";
    if (type === "int") return fmtInt(v);
    return fmtCompact(v);
  }
  function truncate(text, max) {
    const t = String(text);
    return t.length > max ? t.slice(0, max - 1).trimEnd() + "…" : t;
  }
  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return (div.textContent || "").replace(/\s+/g, " ").trim();
  }
  function downloadBlob(content, filename, type) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function csvCell(value) {
    const s = String(value == null ? "" : value);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csvLine(cells) {
    return cells.map(csvCell).join(",");
  }
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => el.classList.remove("show"), 3200);
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- views ---------- */
  const VIEWS = Array.from(document.querySelectorAll(".view"));
  const NAV = Array.from(document.querySelectorAll(".side-card"));

  function showView(name) {
    if (!VIEWS.some((v) => v.dataset.view === name)) name = "dashboard";
    currentView = name;
    VIEWS.forEach((v) => v.classList.toggle("active", v.dataset.view === name));
    NAV.forEach((a) => {
      const on = a.dataset.view === name;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (name === "history") renderHistory();
    if (name === "dataset") renderDatasetInfo();
    if (name === "reports") renderReportMeta();
    if (name === "analytics") window.setTimeout(drawVisibleCharts, 40);
  }
  function go(name) {
    if (location.hash === "#" + name) showView(name);
    else location.hash = name;
  }
  window.addEventListener("hashchange", () => showView(location.hash.slice(1)));

  /* ---------- chart helpers ---------- */
  const charts = {};
  let chartObserver = null;

  function makeChart(canvas, spec, extra) {
    if (!window.Chart) {
      const note = document.createElement("p");
      note.textContent = "The chart library did not load. The numbers are in the text.";
      canvas.parentNode.appendChild(note);
      return null;
    }
    window.Chart.defaults.font.family = "'Inter', system-ui, 'Segoe UI', sans-serif";
    window.Chart.defaults.font.size = 11;
    window.Chart.defaults.color = "#667085";

    const circular = spec.type === "doughnut" || spec.type === "pie";
    const valueType = spec.valueType || "money";
    const datasets = spec.datasets.map((ds) => {
      const base = {
        label: ds.label,
        data: ds.data,
        backgroundColor: ds.backgroundColor || ds.color || PALETTE,
        borderColor: ds.borderColor || "transparent",
        borderWidth: ds.borderWidth != null ? ds.borderWidth : spec.type === "line" ? 3 : 0,
        borderRadius: ds.borderRadius != null ? ds.borderRadius : spec.type === "bar" ? 4 : 0,
        tension: ds.tension != null ? ds.tension : 0.35,
        fill: ds.fill || false,
        pointRadius: ds.pointRadius != null ? ds.pointRadius : spec.type === "line" ? 0 : 3,
        pointHoverRadius: 5,
        pointBackgroundColor: ds.pointBackgroundColor || ds.borderColor || ds.color,
      };
      if (spec.type === "line") {
        base.pointBackgroundColor = ds.pointBackgroundColor || ds.borderColor || ds.color;
        base.pointBorderWidth = 0;
      }
      return base;
    });

    const showLegend = spec.legend === true || circular || datasets.length > 1;
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: spec.horizontal ? "y" : "x",
      interaction: circular ? { intersect: true, mode: "nearest" } : { intersect: false, mode: "index" },
      plugins: {
        legend: {
          display: showLegend,
          position: "bottom",
          labels: { color: "#3B4657", usePointStyle: true, boxWidth: 9, boxHeight: 9, padding: 16, font: { size: 12 } },
        },
        tooltip: {
          backgroundColor: C.ink,
          borderColor: C.ink,
          borderWidth: 1,
          titleColor: "#FFFFFF",
          bodyColor: "#E4E7EC",
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              if (spec.type === "scatter") {
                return "Sales " + fmtMoney(ctx.parsed.x) + " · Profit " + fmtMoney(ctx.parsed.y);
              }
              const label = ctx.dataset.label ? ctx.dataset.label + ": " : circular ? ctx.label + ": " : "";
              if (circular) {
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                return label + formatValue(ctx.parsed, valueType) + " (" + (total ? ((ctx.parsed / total) * 100).toFixed(1) : "0.0") + "%)";
              }
              const value = ctx.parsed[spec.horizontal ? "x" : "y"];
              return label + formatValue(value, valueType);
            },
          },
        },
      },
    };

    if (circular) {
      options.cutout = "62%";
    } else {
      const valueAxisTicks = {
        color: "#667085",
        font: { size: 11 },
        callback: (v) => formatTick(v, valueType),
      };
      const labelAxisTicks = (values, truncateAt) => ({
        color: "#667085",
        font: { size: 11 },
        maxRotation: spec.type === "line" ? 0 : 40,
        autoSkip: spec.type === "line",
        maxTicksLimit: 12,
        callback: function (value) {
          const text = values ? (values[value] != null ? values[value] : value) : this.getLabelForValue(value);
          return truncateAt ? truncate(text, truncateAt) : text;
        },
      });

      const x = {
        grid: { display: false },
        border: { display: false },
        ticks: spec.horizontal ? valueAxisTicks : labelAxisTicks(spec.labels, spec.truncateLabels),
      };
      const y = {
        beginAtZero: true,
        grid: { color: "rgba(16, 24, 40, 0.07)" },
        border: { display: false },
        ticks: spec.horizontal ? labelAxisTicks(spec.labels, spec.truncateLabels) : valueAxisTicks,
      };
      if (spec.type === "scatter") {
        x.grid = { color: "rgba(16, 24, 40, 0.07)" };
        x.title = { display: true, text: "Sales ($)", color: "#667085", font: { size: 11 } };
        y.title = { display: true, text: "Profit ($)", color: "#667085", font: { size: 11 } };
      }
      if (spec.horizontal) {
        y.grid = { display: false };
        x.beginAtZero = true;
      }
      options.scales = { x, y };
    }

    if (extra && extra.animation === false) options.animation = false;
    if (extra && extra.devicePixelRatio) options.devicePixelRatio = extra.devicePixelRatio;

    return new Chart(canvas, { type: spec.type, data: { labels: spec.labels, datasets }, options });
  }

  function chartSpec(name) {
    const regions = top(D.regions, "sales");
    const regionProfit = top(D.regions, "profit");
    const categoriesSales = top(D.categories, "sales");
    const categoriesProfit = top(D.categories, "profit");
    const categoriesOrders = top(D.categories, "orders");
    const segments = top(D.segments, "sales");
    const customers = D.top_customers;
    const products = D.top_products;

    const map = {
      regionSales: () => ({
        type: "bar",
        labels: regions.map((r) => r.name),
        datasets: [{ label: "Sales", data: regions.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta, C.gold] }],
        valueType: "money",
      }),
      regionProfit: () => ({
        type: "bar",
        labels: regionProfit.map((r) => r.name),
        datasets: [{ label: "Profit", data: regionProfit.map((r) => r.profit), backgroundColor: regionProfit.map((r) => (r.profit < 0 ? C.terracotta : C.green)) }],
        valueType: "money",
      }),
      categorySales: () => ({
        type: "doughnut",
        labels: categoriesSales.map((r) => r.name),
        datasets: [{ label: "Sales", data: categoriesSales.map((r) => r.sales), backgroundColor: [C.green, C.terracotta, C.gold], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      }),
      categoryProfit: () => ({
        type: "bar",
        labels: categoriesProfit.map((r) => r.name),
        datasets: [{ label: "Profit", data: categoriesProfit.map((r) => r.profit), backgroundColor: [C.green, C.blue, C.gold] }],
        valueType: "money",
      }),
      monthly: () => ({
        type: "line",
        labels: D.monthly.map((m) => m.label),
        datasets: [
          { label: "Sales", data: D.monthly.map((m) => m.sales), borderColor: C.green, backgroundColor: C.greenTint, fill: true, pointRadius: 0 },
          { label: "Profit", data: D.monthly.map((m) => m.profit), borderColor: C.terracotta, backgroundColor: C.terraTint, fill: true, pointRadius: 0 },
        ],
        valueType: "money",
        legend: true,
      }),
      segment: () => ({
        type: "doughnut",
        labels: segments.map((r) => r.name),
        datasets: [{ label: "Sales", data: segments.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      }),
      categoryOrders: () => ({
        type: "bar",
        labels: categoriesOrders.map((r) => r.name),
        datasets: [{ label: "Orders", data: categoriesOrders.map((r) => r.orders), backgroundColor: [C.gold, C.green, C.blue] }],
        valueType: "int",
      }),
      topCustomers: () => ({
        type: "bar",
        horizontal: true,
        labels: customers.map((r) => r.name + " (" + r.id + ")"),
        datasets: [{ label: "Sales", data: customers.map((r) => r.sales), backgroundColor: C.green }],
        valueType: "money",
        truncateLabels: 26,
      }),
      topProducts: () => ({
        type: "bar",
        horizontal: true,
        labels: products.map((r) => r.name),
        datasets: [{ label: "Sales", data: products.map((r) => r.sales), backgroundColor: C.blue }],
        valueType: "money",
        truncateLabels: 30,
      }),
      discount: () => ({
        type: "bar",
        labels: D.discount_bands.map((b) => b.band),
        datasets: [{ label: "Profit", data: D.discount_bands.map((b) => b.profit), backgroundColor: D.discount_bands.map((b) => (b.profit < 0 ? C.terracotta : C.green)) }],
        valueType: "money",
      }),
      scatter: () => ({
        type: "scatter",
        labels: D.scatter.map((p) => p.sales),
        datasets: [{ label: "Order lines", data: D.scatter.map((p) => ({ x: p.sales, y: p.profit })), backgroundColor: "rgba(14, 122, 95, 0.5)", borderColor: "rgba(14, 122, 95, 0.85)" }],
        valueType: "money",
      }),
    };
    return map[name] ? map[name]() : null;
  }

  function drawChart(canvas) {
    const name = canvas.dataset.chart;
    if (!name) return;
    if (charts[name]) {
      charts[name].destroy();
      delete charts[name];
    }
    const spec = chartSpec(name);
    if (!spec) return;
    charts[name] = makeChart(canvas, spec);
    canvas.dataset.done = "1";
  }

  function drawVisibleCharts() {
    if (currentView !== "analytics") return;
    document.querySelectorAll("canvas[data-chart]").forEach((canvas) => {
      if (canvas.dataset.done) return;
      const r = canvas.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.top < window.innerHeight + 260 && r.bottom > -260) drawChart(canvas);
    });
  }

  /* Draw a chart off-screen and return it as an image for the PDF report. */
  function renderChartImage(name, cssW, cssH) {
    if (!window.Chart) return null;
    const spec = chartSpec(name);
    if (!spec) return null;
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:fixed;left:-10000px;top:0;width:" + cssW + "px;height:" + cssH + "px;pointer-events:none;opacity:0;";
    const canvas = document.createElement("canvas");
    host.appendChild(canvas);
    document.body.appendChild(host);
    let chart = null;
    try {
      chart = makeChart(canvas, spec, { animation: false, devicePixelRatio: 2 });
      if (!chart) return null;
      chart.draw();
      const ctx = canvas.getContext("2d");
      ctx.save();
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      // JPEG keeps the PDF small; the white background is already painted behind the chart.
      return { data: canvas.toDataURL("image/jpeg", 0.92), width: canvas.width, height: canvas.height };
    } finally {
      if (chart) chart.destroy();
      host.remove();
    }
  }

  function setupCharts() {
    if (chartObserver) chartObserver.disconnect();
    const canvases = Array.from(document.querySelectorAll("canvas[data-chart]"));
    canvases.forEach((canvas) => {
      const name = canvas.dataset.chart;
      if (charts[name]) {
        charts[name].destroy();
        delete charts[name];
      }
      delete canvas.dataset.done;
    });
    if (!("IntersectionObserver" in window)) {
      canvases.forEach(drawChart);
      return;
    }
    chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          drawChart(entry.target);
          chartObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "160px 0px" }
    );
    canvases.forEach((canvas) => chartObserver.observe(canvas));
    window.setTimeout(drawVisibleCharts, 60);
  }

  /* ---------- summary UI ---------- */
  function renderBrief() {
    const regions = top(D.regions, "sales").slice(0, 4);
    if (!regions.length) return;
    const max = regions[0].sales || 1;
    const first = regions[0];
    const answer = document.getElementById("briefA");
    if (answer) {
      answer.innerHTML =
        "<strong>" + escapeHtml(first.name) + "</strong> leads with <b>" + fmtMoney(first.sales) + "</b><span>" +
        share(first.sales, S.total_sales) + " of total sales</span>";
    }
    const bars = document.getElementById("briefBars");
    if (bars) {
      bars.innerHTML = regions
        .map(
          (r) =>
            '<div><span>' + escapeHtml(r.name) + '</span><i style="--w:' + Math.max(4, Math.round((r.sales / max) * 100)) +
            '%"></i><em>' + fmtCompact(r.sales) + "</em></div>"
        )
        .join("");
    }
    setText("briefRows", fmtInt(S.order_lines) + " rows");
    setText("briefSource", importedSource);
  }

  function renderSummary() {
    setText("kpiSales", fmtMoney(S.total_sales));
    setText("kpiProfit", fmtMoney(S.total_profit));
    setText("kpiMargin", fmtPct(S.profit_margin));
    setText("kpiOrders", fmtInt(S.total_orders));
    setText("kpiQuantity", fmtInt(S.total_quantity));
    setText("kpiSalesNote", "Across " + fmtInt(S.order_lines) + " order lines");
    setText("kpiProfitNote", fmtPct(S.profit_margin) + " profit margin");
    setText("kpiOrdersNote", fmtMoney(S.avg_order_value) + " average order value");
    setText("kpiQuantityNote", S.avg_discount + "% average discount");
    setText("ledeLines", fmtInt(S.order_lines));
    const startYear = String(S.date_start).split(" ").pop();
    const endYear = String(S.date_end).split(" ").pop();
    setText("factPeriod", startYear + " — " + endYear);
    setText("factCustomers", fmtInt(S.customers));
    setText("factProducts", fmtInt(S.products));
    setText("factLines", fmtInt(S.order_lines));
    renderBrief();
    renderDatasetInfo();
  }

  function renderDatasetInfo() {
    const profile = document.getElementById("datasetProfile");
    if (profile) {
      const rows = [
        ["Order lines", fmtInt(S.order_lines)],
        ["Unique orders", fmtInt(S.total_orders)],
        ["Customers", fmtInt(S.customers)],
        ["Products", fmtInt(S.products)],
        ["Period", S.date_start + " – " + S.date_end],
        ["Average order", fmtMoney(S.avg_order_value)],
        ["Total sales", fmtMoney(S.total_sales)],
        ["Total profit", fmtMoney(S.total_profit)],
      ];
      profile.innerHTML = rows.map((r) => "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>").join("");
    }
    const sideRows = document.getElementById("sideRows");
    if (sideRows) sideRows.innerHTML = "<b>" + fmtInt(S.order_lines) + " rows</b>";
    setText("sideSource", importedSource);
    const hint = document.getElementById("exportHint");
    if (hint) {
      hint.textContent = importedCsvText
        ? "Exports the CSV you imported (" + fmtInt(S.order_lines) + " rows)."
        : "The CSV has " + fmtInt(S.order_lines) + " rows and 21 columns, the same file the backend loads.";
    }
  }

  function renderReportMeta() {
    const meta = document.getElementById("reportMeta");
    if (meta) {
      meta.textContent = importedSource + " · " + getFindings().length + " findings · " + fmtInt(S.order_lines) + " order lines";
    }
  }

  /* ---------- findings ---------- */
  function getFindings() {
    const items = [];
    const regions = top(D.regions, "sales");
    const catProfit = top(D.categories, "profit");
    const segments = top(D.segments, "sales");
    const modes = top(D.ship_modes, "sales");
    const bestSalesMonth = top(D.monthly, "sales")[0];
    const worstProfitMonth = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    const badBands = D.discount_bands.filter((b) => parseInt(b.band, 10) > 20);
    const badProfit = badBands.reduce((a, b) => a + b.profit, 0);
    const zeroBand = D.discount_bands.find((b) => parseInt(b.band, 10) === 0);
    const worstSubs = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 2);

    if (regions.length >= 2) {
      const topRegion = regions[0];
      items.push({
        kicker: "Regional leader",
        title: fmtMoney(topRegion.sales),
        body:
          "<b>" + escapeHtml(topRegion.name) + "</b> brings " + share(topRegion.sales, S.total_sales) + " of all sales at a " +
          topRegion.margin + "% margin. <b>" + escapeHtml(regions[1].name) + "</b> is second with " + fmtMoney(regions[1].sales) + ".",
      });
    }
    if (catProfit.length >= 3) {
      const topProfitCat = catProfit[0];
      const lowMarginCat = [...D.categories].sort((a, b) => a.margin - b.margin)[0];
      items.push({
        kicker: "Profit engine",
        title: escapeHtml(topProfitCat.name) + " · " + topProfitCat.margin + "%",
        body:
          "<b>" + escapeHtml(topProfitCat.name) + "</b> sells " + fmtMoney(topProfitCat.sales) + " and earns " + fmtMoney(topProfitCat.profit) +
          " profit. <b>" + escapeHtml(lowMarginCat.name) + "</b> sells " + fmtMoney(lowMarginCat.sales) + " but keeps only " + fmtMoney(lowMarginCat.profit) +
          " (" + lowMarginCat.margin + "%).",
      });
    }
    if (badBands.length) {
      items.push({
        kicker: "Discount warning",
        title: fmtMoney(badProfit),
        body:
          "Every discount band above 20% loses money in total. Lines with no discount earn " + fmtMoney(zeroBand ? zeroBand.profit : 0) +
          ". Across the dataset, " + fmtInt(S.loss_lines) + " order lines lost " + fmtMoney(Math.abs(S.loss_total)) + ".",
      });
    }
    if (bestSalesMonth && worstProfitMonth) {
      items.push({
        kicker: "Seasonality",
        title: escapeHtml(bestSalesMonth.label),
        body:
          "<b>" + escapeHtml(bestSalesMonth.label) + "</b> is the strongest month with " + fmtMoney(bestSalesMonth.sales) +
          " in sales. The weakest profit month is <b>" + escapeHtml(worstProfitMonth.label) + "</b> at " + fmtMoney(worstProfitMonth.profit) + ".",
      });
    }
    if (segments.length >= 3) {
      items.push({
        kicker: "Customer mix",
        title: escapeHtml(segments[0].name) + " · " + share(segments[0].sales, S.total_sales),
        body:
          "<b>" + escapeHtml(segments[0].name) + "</b> is the largest segment at " + fmtMoney(segments[0].sales) + ". " +
          escapeHtml(segments[1].name) + " adds " + fmtMoney(segments[1].sales) + " and " + escapeHtml(segments[2].name) + " adds " + fmtMoney(segments[2].sales) + ".",
      });
    }
    if (modes.length && worstSubs.length >= 2) {
      items.push({
        kicker: "Shipping",
        title: escapeHtml(modes[0].name) + " · " + share(modes[0].sales, S.total_sales),
        body:
          "<b>" + escapeHtml(modes[0].name) + "</b> carries " + fmtMoney(modes[0].sales) + " of sales across " + fmtInt(modes[0].orders) +
          " orders. Watch the loss makers: " + escapeHtml(worstSubs[0].name) + " (profit " + fmtMoney(worstSubs[0].profit) + ") and " +
          escapeHtml(worstSubs[1].name) + " (profit " + fmtMoney(worstSubs[1].profit) + ").",
      });
    }
    return items;
  }

  function renderFindings() {
    const host = document.getElementById("findings");
    if (!host) return;
    const items = getFindings();
    host.innerHTML = items
      .map(
        (item, i) =>
          '<article class="finding"><div class="finding-top"><span class="finding-no">' + String(i + 1).padStart(2, "0") +
          '</span><span class="finding-kicker">' + item.kicker + '</span></div><h3>' + item.title + "</h3><p>" + item.body + "</p></article>"
      )
      .join("");
  }

  /* ---------- Ask MetricMind answers ---------- */
  function barSpec(labels, data, opts) {
    opts = opts || {};
    return {
      type: opts.type || "bar",
      horizontal: !!opts.horizontal,
      labels,
      datasets: [
        {
          label: opts.label || "Sales",
          data,
          backgroundColor: opts.colors || (opts.horizontal ? C.green : PALETTE),
          borderColor: opts.colors || C.green,
        },
      ],
      valueType: opts.valueType || "money",
      truncateLabels: opts.truncateLabels || 0,
    };
  }

  function answerTotalSales() {
    return {
      html:
        "<p>Total sales are <b>" + fmtMoney(S.total_sales) + "</b> across <b>" + fmtInt(S.order_lines) +
        "</b> order lines from " + S.date_start + " to " + S.date_end + ". That is <b>" + fmtInt(S.total_orders) +
        "</b> unique orders at an average of <b>" + fmtMoney(S.avg_order_value) + "</b> per order.</p>",
    };
  }

  function answerTotalProfit() {
    return {
      html:
        "<p>Total profit is <b>" + fmtMoney(S.total_profit) + "</b>, a profit margin of <b>" + fmtPct(S.profit_margin) +
        "</b>. Profit comes from " + fmtInt(S.total_quantity) + " items sold. " + fmtInt(S.loss_lines) +
        " order lines lost money, for a total loss of <b>" + fmtMoney(Math.abs(S.loss_total)) + "</b>.</p>",
    };
  }

  function answerMargin() {
    const regions = top(D.regions, "margin");
    return {
      html:
        "<p>The overall profit margin is <b>" + fmtPct(S.profit_margin) + "</b>. <b>" + escapeHtml(regions[0].name) + "</b> has the best regional margin at <b>" +
        regions[0].margin + "%</b>. <b>" + escapeHtml(regions[regions.length - 1].name) + "</b> has the lowest at <b>" + regions[regions.length - 1].margin + "%</b>.</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.margin), { label: "Profit margin", valueType: "percent", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerRegion(q) {
    const regions = top(D.regions, "sales");
    if (/margin/.test(q)) return answerMargin();
    if (/profit/.test(q)) {
      const byProfit = top(D.regions, "profit");
      return {
        html:
          "<p><b>" + escapeHtml(byProfit[0].name) + "</b> earns the most profit: <b>" + fmtMoney(byProfit[0].profit) + "</b> at a " + byProfit[0].margin +
          "% margin. It also has the highest profit per order (" + fmtMoney(byProfit[0].orders ? byProfit[0].profit / byProfit[0].orders : 0) + "). <b>" +
          escapeHtml(byProfit[byProfit.length - 1].name) + "</b> is last with " + fmtMoney(byProfit[byProfit.length - 1].profit) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.terracotta, C.gold] }),
      };
    }
    return {
      html:
        "<p><b>" + escapeHtml(regions[0].name) + "</b> leads with <b>" + fmtMoney(regions[0].sales) + "</b> — " + share(regions[0].sales, S.total_sales) +
        " of total sales. " + escapeHtml(regions[1] ? regions[1].name : "") + " follows with " + fmtMoney(regions[1] ? regions[1].sales : 0) + " (" + share(regions[1] ? regions[1].sales : 0, S.total_sales) + ").</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.sales), { label: "Sales", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerCategory(q) {
    if (/profit/.test(q)) {
      const rows = top(D.categories, "profit");
      return {
        html:
          "<p><b>" + escapeHtml(rows[0].name) + "</b> generates the highest profit: <b>" + fmtMoney(rows[0].profit) + "</b> (" + rows[0].margin +
          "% margin). " + escapeHtml(rows[1] ? rows[1].name : "") + " earns " + fmtMoney(rows[1] ? rows[1].profit : 0) + " and " + escapeHtml(rows[2] ? rows[2].name : "") + " earns " + fmtMoney(rows[2] ? rows[2].profit : 0) +
          " (" + (rows[2] ? rows[2].margin : 0) + "% margin).</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.gold] }),
      };
    }
    if (/order/.test(q)) {
      const rows = top(D.categories, "orders");
      return {
        html:
          "<p><b>" + escapeHtml(rows[0].name) + "</b> appears in the most orders: <b>" + fmtInt(rows[0].orders) + "</b>. " + escapeHtml(rows[1] ? rows[1].name : "") + " appears in " +
          fmtInt(rows[1] ? rows[1].orders : 0) + " orders and " + escapeHtml(rows[2] ? rows[2].name : "") + " in " + fmtInt(rows[2] ? rows[2].orders : 0) + ". An order with items from two categories counts in both.</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.orders), { label: "Orders", valueType: "int", colors: [C.gold, C.green, C.blue] }),
      };
    }
    const rows = top(D.categories, "sales");
    return {
      html:
        "<p><b>" + escapeHtml(rows[0].name) + "</b> has the highest sales: <b>" + fmtMoney(rows[0].sales) + "</b> (" + share(rows[0].sales, S.total_sales) +
        "). " + escapeHtml(rows[1] ? rows[1].name : "") + " follows with " + fmtMoney(rows[1] ? rows[1].sales : 0) + " and " + escapeHtml(rows[2] ? rows[2].name : "") + " with " + fmtMoney(rows[2] ? rows[2].sales : 0) + ".</p>",
      chart: {
        type: "doughnut",
        labels: rows.map((r) => r.name),
        datasets: [{ label: "Sales", data: rows.map((r) => r.sales), backgroundColor: [C.green, C.terracotta, C.gold], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      },
    };
  }

  function answerSubCategory(q) {
    if (/lowest|least|loss|negative|worst/.test(q)) {
      const rows = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 10);
      const losers = rows.filter((r) => r.profit < 0);
      return {
        html:
          "<p>" + (losers.length ? "<b>" + escapeHtml(losers[0].name) + "</b> has the lowest profit: <b>" + fmtMoney(losers[0].profit) + "</b>. " : "") +
          "Loss-making sub-categories: " + D.sub_categories.filter((r) => r.profit < 0).map((r) => "<b>" + escapeHtml(r.name) + "</b> (" + fmtMoney(r.profit) + ")").join(", ") + ".</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: rows.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 22 }),
      };
    }
    const rows = top(D.sub_categories, "sales").slice(0, 10);
    const best = rows[0];
    const bestProfit = top(D.sub_categories, "profit")[0];
    return {
      html:
        "<p><b>" + escapeHtml(best.name) + "</b> is the top sub-category with <b>" + fmtMoney(best.sales) + "</b> in sales. " + escapeHtml(bestProfit.name) +
        " is the most profitable sub-category at " + fmtMoney(bestProfit.profit) + " profit.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 22 }),
    };
  }

  function answerSegment() {
    const rows = top(D.segments, "sales");
    return {
      html:
        "<p><b>" + escapeHtml(rows[0].name) + "</b> is the largest segment with <b>" + fmtMoney(rows[0].sales) + "</b> (" + share(rows[0].sales, S.total_sales) +
        " of sales). " + escapeHtml(rows[1].name) + " brings " + fmtMoney(rows[1].sales) + " (" + share(rows[1].sales, S.total_sales) + ") and " + escapeHtml(rows[2].name) + " brings " +
        fmtMoney(rows[2].sales) + " (" + share(rows[2].sales, S.total_sales) + ").</p>",
      chart: {
        type: "doughnut",
        labels: rows.map((r) => r.name),
        datasets: [{ label: "Sales", data: rows.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      },
    };
  }

  function answerShipping(q) {
    if (/profit/.test(q)) {
      const byProfit = top(D.ship_modes, "profit");
      return {
        html:
          "<p><b>" + escapeHtml(byProfit[0].name) + "</b> generates the most profit: <b>" + fmtMoney(byProfit[0].profit) + "</b>. " + escapeHtml(byProfit[1] ? byProfit[1].name : "") +
          " earns " + fmtMoney(byProfit[1] ? byProfit[1].profit : 0) + ", " + escapeHtml(byProfit[2] ? byProfit[2].name : "") + " earns " + fmtMoney(byProfit[2] ? byProfit[2].profit : 0) + " and " + escapeHtml(byProfit[3] ? byProfit[3].name : "") +
          " earns " + fmtMoney(byProfit[3] ? byProfit[3].profit : 0) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.terracotta, C.gold] }),
      };
    }
    const byOrders = top(D.ship_modes, "orders");
    return {
      html:
        "<p><b>" + escapeHtml(byOrders[0].name) + "</b> is used the most: <b>" + fmtInt(byOrders[0].orders) + "</b> orders (" + share(byOrders[0].orders, S.total_orders) +
        ") and " + fmtMoney(byOrders[0].sales) + " in sales. " + escapeHtml(byOrders[byOrders.length - 1].name) + " is the least used at " + fmtInt(byOrders[byOrders.length - 1].orders) + " orders.</p>",
      chart: barSpec(byOrders.map((r) => r.name), byOrders.map((r) => r.orders), { label: "Orders", valueType: "int", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerState(q) {
    const bySales = D.states.slice(0, 10);
    if (/profit/.test(q)) {
      const byProfit = [...D.states].sort((a, b) => b.profit - a.profit).slice(0, 10);
      const worst = [...D.states].sort((a, b) => a.profit - b.profit)[0];
      return {
        html:
          "<p><b>" + escapeHtml(byProfit[0].name) + "</b> is the most profitable state with <b>" + fmtMoney(byProfit[0].profit) + "</b>. " + escapeHtml(byProfit[1] ? byProfit[1].name : "") +
          " earns " + fmtMoney(byProfit[1] ? byProfit[1].profit : 0) + ". <b>" + escapeHtml(worst.name) + "</b> has the biggest loss: " + fmtMoney(worst.profit) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: byProfit.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 18 }),
      };
    }
    return {
      html:
        "<p><b>" + escapeHtml(bySales[0].name) + "</b> has the highest sales: <b>" + fmtMoney(bySales[0].sales) + "</b>. " + escapeHtml(bySales[1] ? bySales[1].name : "") + " follows with " +
        fmtMoney(bySales[1] ? bySales[1].sales : 0) + " and " + escapeHtml(bySales[2] ? bySales[2].name : "") + " with " + fmtMoney(bySales[2] ? bySales[2].sales : 0) + ".</p>",
      chart: barSpec(bySales.map((r) => r.name), bySales.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 18 }),
    };
  }

  function answerCity() {
    const rows = D.cities.slice(0, 10);
    return {
      html:
        "<p><b>" + escapeHtml(rows[0].name) + "</b> has the highest sales of any city: <b>" + fmtMoney(rows[0].sales) + "</b>. " + escapeHtml(rows[1] ? rows[1].name : "") + " is next with " +
        fmtMoney(rows[1] ? rows[1].sales : 0) + ".</p>",
      chart: barSpec(rows.map((r) => r.name + ", " + r.orders + " orders"), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerCustomers(q) {
    if (/profit/.test(q)) {
      const rows = D.top_customers_profit;
      return {
        html:
          "<p><b>" + escapeHtml(rows[0].name) + "</b> generated the highest profit: <b>" + fmtMoney(rows[0].profit) + "</b> from " + fmtMoney(rows[0].sales) +
          " in sales. " + escapeHtml(rows[1] ? rows[1].name : "") + " follows with " + fmtMoney(rows[1] ? rows[1].profit : 0) + ".</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", horizontal: true, truncateLabels: 20 }),
      };
    }
    const rows = D.top_customers;
    return {
      html:
        "<p><b>" + escapeHtml(rows[0].name) + "</b> is the top customer with <b>" + fmtMoney(rows[0].sales) + "</b> in sales across " + fmtInt(rows[0].orders) +
        " orders. " + escapeHtml(rows[1] ? rows[1].name : "") + " is second with " + fmtMoney(rows[1] ? rows[1].sales : 0) + ".</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerProducts(q) {
    if (/profit/.test(q)) {
      const rows = top(D.sub_categories, "profit").slice(0, 10);
      return {
        html:
          "<p><b>" + escapeHtml(rows[0].name) + "</b> is the most profitable sub-category at <b>" + fmtMoney(rows[0].profit) + "</b>, followed by " + escapeHtml(rows[1] ? rows[1].name : "") +
          " (" + fmtMoney(rows[1] ? rows[1].profit : 0) + ") and " + escapeHtml(rows[2] ? rows[2].name : "") + " (" + fmtMoney(rows[2] ? rows[2].profit : 0) + ").</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", horizontal: true, truncateLabels: 20 }),
      };
    }
    const rows = D.top_products;
    return {
      html:
        "<p><b>" + escapeHtml(rows[0].name) + "</b> is the best-selling product with <b>" + fmtMoney(rows[0].sales) + "</b> in sales and " + fmtMoney(rows[0].profit) +
        " profit. " + escapeHtml(rows[1] ? rows[1].name : "") + " is second with " + fmtMoney(rows[1] ? rows[1].sales : 0) + ".</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 28, colors: C.blue }),
    };
  }

  function answerDiscount() {
    const rows = D.discount_bands;
    const zero = rows[0] || { profit: 0 };
    const bad = rows.filter((b) => parseInt(b.band, 10) > 20);
    const badProfit = bad.reduce((a, b) => a + b.profit, 0);
    return {
      html:
        "<p>Discounts hurt profit. Lines with <b>no discount</b> earn <b>" + fmtMoney(zero.profit) + "</b> profit. Every band above 20% loses money; together they lose <b>" +
        fmtMoney(Math.abs(badProfit)) + "</b>. The average discount in the data is <b>" + S.avg_discount + "%</b>.</p>",
      chart: barSpec(rows.map((b) => b.band), rows.map((b) => b.profit), { label: "Profit", colors: rows.map((b) => (b.profit < 0 ? C.terracotta : C.green)) }),
    };
  }

  function answerDiscountByCategory() {
    const rows = top(D.categories, "avg_discount");
    return {
      html:
        "<p>Average discount by category: " + rows.map((r) => "<b>" + escapeHtml(r.name) + "</b> " + r.avg_discount + "%").join(", ") +
        ". The overall average discount is <b>" + S.avg_discount + "%</b>.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.avg_discount), { label: "Average discount", valueType: "percent", colors: [C.terracotta, C.gold, C.green] }),
    };
  }

  function answerMonthly() {
    const bestSales = top(D.monthly, "sales")[0];
    const bestProfit = top(D.monthly, "profit")[0];
    const worstProfit = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    return {
      html:
        "<p>Sales and profit for each month from <b>" + D.monthly[0].label + "</b> to <b>" + D.monthly[D.monthly.length - 1].label + "</b>. The strongest month is <b>" +
        bestSales.label + "</b> with <b>" + fmtMoney(bestSales.sales) + "</b> in sales. The best profit month is " + bestProfit.label + " (" + fmtMoney(bestProfit.profit) +
        "); the weakest is " + worstProfit.label + " (" + fmtMoney(worstProfit.profit) + ").</p>",
      chart: {
        type: "line",
        labels: D.monthly.map((m) => m.label),
        datasets: [
          { label: "Sales", data: D.monthly.map((m) => m.sales), borderColor: C.green, backgroundColor: C.greenTint, fill: true, pointRadius: 0 },
          { label: "Profit", data: D.monthly.map((m) => m.profit), borderColor: C.terracotta, backgroundColor: C.terraTint, fill: true, pointRadius: 0 },
        ],
        valueType: "money",
        legend: true,
      },
    };
  }

  function answerLowestProfitMonth() {
    const worst = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    const rows = [...D.monthly].sort((a, b) => a.profit - b.profit).slice(0, 6);
    return {
      html:
        "<p><b>" + worst.label + "</b> has the lowest profit: <b>" + fmtMoney(worst.profit) + "</b> on " + fmtMoney(worst.sales) + " in sales across " +
        fmtInt(worst.orders) + " orders.</p>",
      chart: barSpec(rows.map((m) => m.label), rows.map((m) => m.profit), { label: "Profit", colors: rows.map((m) => (m.profit < 0 ? C.terracotta : C.gold)), horizontal: true }),
    };
  }

  function answerLosses() {
    const rows = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 10);
    const losers = D.sub_categories.filter((r) => r.profit < 0);
    return {
      html:
        "<p><b>" + fmtInt(S.loss_lines) + " order lines</b> lost money, for a total loss of <b>" + fmtMoney(Math.abs(S.loss_total)) + "</b>. The loss-making sub-categories are " +
        losers.map((r) => "<b>" + escapeHtml(r.name) + "</b> (" + fmtMoney(r.profit) + ")").join(", ") + ". High discounts on Tables and Bookcases are the main cause.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: rows.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerSalesVsProfit() {
    const pts = D.scatter;
    const neg = pts.filter((p) => p.profit < 0).length;
    return {
      html:
        "<p>Sales and profit move together, but not always. The overall margin is <b>" + fmtPct(S.profit_margin) +
        "</b>. In a " + pts.length + "-line sample, " + neg + " lines have negative profit — usually lines with a large discount. Big sales do not guarantee big profit.</p>",
      chart: {
        type: "scatter",
        labels: pts.map((p) => p.sales),
        datasets: [{ label: "Order lines", data: pts.map((p) => ({ x: p.sales, y: p.profit })), backgroundColor: "rgba(14, 122, 95, 0.5)", borderColor: "rgba(14, 122, 95, 0.85)" }],
        valueType: "money",
      },
    };
  }

  function answerCounts(kind) {
    if (kind === "orders") {
      return {
        html: "<p><b>" + fmtInt(S.total_orders) + "</b> orders were placed across " + fmtInt(S.order_lines) + " order lines. The average order value is <b>" + fmtMoney(S.avg_order_value) + "</b>.</p>",
      };
    }
    if (kind === "quantity") {
      return { html: "<p><b>" + fmtInt(S.total_quantity) + "</b> items were sold across all orders.</p>" };
    }
    return {
      html: "<p>The average order value is <b>" + fmtMoney(S.avg_order_value) + "</b> (" + fmtMoney(S.total_sales) + " in sales divided by " + fmtInt(S.total_orders) + " orders).</p>",
    };
  }

  function answerCustomerCount() {
    return {
      html: "<p>There are <b>" + fmtInt(S.customers) + "</b> unique customers and <b>" + fmtInt(S.products) + "</b> unique products. The top 10 customers by sales are listed in the chart below.</p>",
      chart: barSpec(D.top_customers.map((r) => r.name), D.top_customers.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerSummary() {
    const regions = top(D.regions, "sales");
    const cats = top(D.categories, "sales");
    const bestMonth = top(D.monthly, "sales")[0];
    return {
      html:
        "<p>MetricMind covers <b>" + fmtInt(S.order_lines) + "</b> order lines from " + S.date_start + " to " + S.date_end + ": <b>" + fmtMoney(S.total_sales) +
        "</b> in sales, <b>" + fmtMoney(S.total_profit) + "</b> profit (<b>" + fmtPct(S.profit_margin) + "</b> margin), <b>" + fmtInt(S.total_orders) +
        "</b> orders and <b>" + fmtInt(S.total_quantity) + "</b> items. <b>" + escapeHtml(regions[0].name) + "</b> leads sales, <b>" + escapeHtml(cats[0].name) +
        "</b> leads categories, and <b>" + escapeHtml(bestMonth.label) + "</b> is the strongest month. The biggest risk: discounts above 20% lose money.</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.sales), { label: "Sales", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerGreeting() {
    return {
      html: "<p>Hello! Ask me about sales, profit, orders, customers, products, regions, categories or discounts. Pick an example question on the left, or ask in your own words.</p>",
    };
  }

  function answerFallback() {
    return {
      html:
        "<p>I could not match that question to a metric yet. I can answer questions like <b>“What is the total profit?”</b>, <b>“Show sales by region”</b>, " +
        "<b>“Monthly revenue trend”</b>, <b>“Top 10 customers by sales”</b> or <b>“How does discount affect profit?”</b></p>",
    };
  }

  const RULES = [
    { test: (q) => /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q), run: answerGreeting },
    { test: (q) => /(least|lowest|worst|weakest).*(profit).*month|month.*(least|lowest|worst|weakest).*(profit)/.test(q), run: answerLowestProfitMonth },
    { test: (q) => /(monthly|per month|month by month|by month|trend|over time|yearly|year by year|time series)/.test(q), run: answerMonthly },
    { test: (q) => /discount/.test(q) && /categor/.test(q), run: answerDiscountByCategory },
    { test: (q) => /region/.test(q), run: answerRegion },
    { test: (q) => /sub[- ]?categor/.test(q), run: answerSubCategory },
    { test: (q) => /categor/.test(q), run: answerCategory },
    { test: (q) => /segment/.test(q), run: answerSegment },
    { test: (q) => /ship/.test(q), run: answerShipping },
    { test: (q) => /state/.test(q), run: answerState },
    { test: (q) => /cit(y|ies)/.test(q), run: answerCity },
    { test: (q) => /customer/.test(q) && /profit/.test(q), run: () => answerCustomers("profit") },
    { test: (q) => /customer/.test(q) && /(top|best|highest|biggest|most|who|spent|valuable|10)/.test(q), run: () => answerCustomers("sales") },
    { test: (q) => /(how many|number of|unique|total).*(customer)/.test(q), run: answerCustomerCount },
    { test: (q) => /(product|selling|best[- ]?sell)/.test(q) && /(profit)/.test(q), run: () => answerProducts("profit") },
    { test: (q) => /(product|best[- ]?sell)/.test(q) && /(top|best|highest|most|10)/.test(q), run: () => answerProducts("sales") },
    { test: (q) => /discount/.test(q), run: answerDiscount },
    { test: (q) => /(loss|losing|unprofit|negative profit)/.test(q), run: answerLosses },
    { test: (q) => /(sales|revenue).*(vs\.?|versus|and).*(profit)|(profit).*(vs\.?|versus).*(sales)|correlation|scatter|relationship/.test(q), run: answerSalesVsProfit },
    { test: (q) => /margin/.test(q), run: answerMargin },
    { test: (q) => /(average|avg).*(order|value)|order value|aov/.test(q), run: () => answerCounts("aov") },
    { test: (q) => /(how many|number of|total|count).*orders?|orders?.*(total|count|many)/.test(q), run: () => answerCounts("orders") },
    { test: (q) => /(quantity|items? sold|units? sold)/.test(q), run: () => answerCounts("quantity") },
    { test: (q) => /(unique|how many|number of|total).*customers?/.test(q), run: answerCustomerCount },
    { test: (q) => /(summary|summarize|overview|performance|how.*business|business.*doing|kpi|snapshot)/.test(q), run: answerSummary },
    { test: (q) => /(total|overall).*(sales|revenue)|(sales|revenue).*(total|overall)|^(what is|what's|whats|show|give|tell).*(sales|revenue)/.test(q), run: answerTotalSales },
    { test: (q) => /(total|overall).*profit|^(what is|what's|whats|show|give|tell).*profit|^profit\??$/.test(q), run: answerTotalProfit },
    { test: (q) => /^sales\??$|^revenue\??$|^profit\??$/.test(q), run: (q) => (/profit/.test(q) ? answerTotalProfit() : answerTotalSales()) },
  ];

  function answerQuestion(question) {
    const q = question.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
    for (const rule of RULES) {
      if (rule.test(q)) return rule.run(q);
    }
    return answerFallback();
  }

  /* ---------- chat UI ---------- */
  const chatLog = document.getElementById("chatLog");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");

  function addMessage(role, content, chartSpec) {
    const wrap = document.createElement("div");
    wrap.className = "msg " + role;

    const avatar = document.createElement("span");
    avatar.className = "msg-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "You" : "M";

    const body = document.createElement("div");
    body.className = "msg-body";
    if (role === "user") {
      const p = document.createElement("p");
      p.textContent = content;
      body.appendChild(p);
    } else {
      body.innerHTML = content;
      if (chartSpec) {
        const box = document.createElement("div");
        box.className = "msg-chart";
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-label", "Answer chart");
        canvas.setAttribute("role", "img");
        box.appendChild(canvas);
        body.appendChild(box);
        makeChart(canvas, chartSpec);
      }
    }

    wrap.appendChild(avatar);
    wrap.appendChild(body);
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    return wrap;
  }

  function ask(question) {
    const text = String(question || "").trim();
    if (!text || busy) return;
    busy = true;
    if (chatSend) chatSend.disabled = true;
    if (chatInput) chatInput.value = "";

    addMessage("user", text);

    const typing = document.createElement("div");
    typing.className = "msg ai typing";
    typing.innerHTML = '<span class="msg-avatar" aria-hidden="true">M</span><div class="msg-body"><p>Checking the data…</p></div>';
    chatLog.appendChild(typing);
    chatLog.scrollTop = chatLog.scrollHeight;

    window.setTimeout(() => {
      const result = answerQuestion(text);
      typing.remove();
      addMessage("ai", result.html, result.chart);
      addHistory(text, stripHtml(result.html));
      busy = false;
      if (chatSend) chatSend.disabled = false;
      if (chatInput) chatInput.focus();
    }, 320);
  }

  if (chatForm) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      ask(chatInput ? chatInput.value : "");
    });
  }
  const suggest = document.getElementById("chatSuggest");
  if (suggest) {
    suggest.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (btn) ask(btn.textContent);
    });
  }

  /* ---------- history ---------- */
  const HISTORY_KEY = "metricmind_chat_history";

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (error) {
      return historyFallback.slice();
    }
  }
  function saveHistory(items) {
    const clean = items.slice(0, 50);
    historyFallback = clean;
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(clean));
    } catch (error) {
      /* storage is blocked — keep the list in memory for this visit */
    }
  }
  function renderHistoryBadge() {
    const count = loadHistory().length;
    const badge = document.getElementById("historyCount");
    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle("zero", count === 0);
    }
  }
  function addHistory(question, answer) {
    const items = loadHistory();
    items.unshift({ id: Date.now(), question, answer: String(answer).slice(0, 500), timestamp: new Date().toISOString() });
    saveHistory(items);
    renderHistoryBadge();
    if (currentView === "history") renderHistory();
  }
  function renderHistory() {
    const host = document.getElementById("historyList");
    if (!host) return;
    const items = loadHistory();
    renderHistoryBadge();
    setText("historyCountText", items.length === 1 ? "1 saved question" : items.length + " saved questions");
    if (!items.length) {
      host.innerHTML =
        '<div class="history-empty"><strong>No questions yet</strong><span>Ask a question in the workspace and it will appear here.</span><a href="#ask">Open Ask AI →</a></div>';
      return;
    }
    host.innerHTML = items
      .map((it, i) => {
        const date = new Date(it.timestamp);
        const when = isNaN(date.getTime()) ? "" : date.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
        return (
          '<article class="history-item"><div class="history-main"><div class="history-meta"><span class="history-no">' +
          String(i + 1).padStart(2, "0") + "</span><time>" + escapeHtml(when) + "</time></div><h3>" + escapeHtml(it.question) +
          "</h3><p>" + escapeHtml(it.answer) + '</p></div><button type="button" class="btn btn-line btn-sm" data-reask="' +
          encodeURIComponent(it.question) + '">Ask again</button></article>'
        );
      })
      .join("");
  }

  const historyList = document.getElementById("historyList");
  if (historyList) {
    historyList.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-reask]");
      if (!btn) return;
      const question = decodeURIComponent(btn.dataset.reask);
      go("ask");
      window.setTimeout(() => ask(question), 90);
    });
  }
  const clearHistoryBtn = document.getElementById("btnClearHistory");
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", () => {
      saveHistory([]);
      renderHistoryBadge();
      renderHistory();
      toast("History cleared.");
    });
  }

  /* ---------- reports: PDF, CSV and print ---------- */
  function buildReportPdf() {
    const jsPDFCtor = window.jspdf && window.jspdf.jsPDF;
    if (!jsPDFCtor) throw new Error("The PDF library did not load. Check your internet connection and try again.");
    const doc = new jsPDFCtor({ unit: "pt", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const M = 48;
    const W = pageW - M * 2;
    const bottom = pageH - 58;
    const COL = {
      ink: [16, 24, 40],
      body: [59, 70, 87],
      muted: [102, 112, 133],
      faint: [152, 162, 179],
      line: [226, 220, 207],
      paper: [246, 243, 236],
      green: [14, 122, 95],
      terracotta: [194, 84, 45],
      mint: [159, 227, 194],
      sand: [242, 201, 179],
    };
    let y = M;

    const color = (c) => doc.setTextColor(c[0], c[1], c[2]);
    const pdfText = (value) =>
      stripHtml(String(value == null ? "" : value))
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, "-")
        .replace(/\u2026/g, "...")
        .replace(/\u00A0/g, " ")
        .replace(/[^\x20-\xFF]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    function newPage() {
      doc.addPage();
      y = M;
    }
    function ensure(height) {
      if (y + height > bottom) newPage();
    }
    function rule(widthPt, c) {
      doc.setDrawColor(c[0], c[1], c[2]);
      doc.setLineWidth(widthPt);
      doc.line(M, y, M + W, y);
    }
    function write(text, opts) {
      opts = opts || {};
      const size = opts.size || 9;
      const lineHeight = opts.lineHeight || size * 1.4;
      const x = opts.x != null ? opts.x : M;
      const maxWidth = opts.maxWidth || W;
      doc.setFont(opts.font || "helvetica", opts.style || "normal");
      doc.setFontSize(size);
      color(opts.color || COL.body);
      const lines = doc.splitTextToSize(pdfText(text), maxWidth);
      if (opts.align === "right") doc.text(lines, x, y + size, { align: "right" });
      else doc.text(lines, x, y + size);
      y += lines.length * lineHeight;
      return lines.length;
    }
    function sectionHeading(title) {
      if (y + 54 > bottom) newPage();
      y += 14;
      rule(1, COL.ink);
      y += 10;
      write(title, { font: "times", size: 20, color: COL.ink, lineHeight: 24 });
      y += 6;
    }
    function table(title, columns, rows) {
      if (y + 96 > bottom) newPage();
      sectionHeading(title);
      const header = () => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.8);
        color(COL.muted);
        let x = M;
        columns.forEach((c) => {
          const label = c.label.toUpperCase();
          if (c.align === "right") doc.text(label, x + c.width - 6, y + 8, { align: "right" });
          else doc.text(label, x, y + 8);
          x += c.width;
        });
        y += 13;
        rule(0.8, COL.ink);
        y += 5;
      };
      header();
      rows.forEach((r) => {
        if (y + 17 > bottom) {
          newPage();
          header();
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.6);
        color(COL.ink);
        let x = M;
        columns.forEach((c) => {
          const value = pdfText(c.value(r));
          const lines = doc.splitTextToSize(value, c.width - 12);
          let line = lines[0] || "";
          if (lines.length > 1) line = line.replace(/[\s.,;:-]+$/, "") + "...";
          if (c.align === "right") doc.text(line, x + c.width - 6, y + 9, { align: "right" });
          else doc.text(line, x, y + 9);
          x += c.width;
        });
        y += 16;
        doc.setDrawColor(COL.line[0], COL.line[1], COL.line[2]);
        doc.setLineWidth(0.5);
        doc.line(M, y - 4, M + W, y - 4);
      });
      y += 4;
    }

    // Title block
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    color(COL.green);
    doc.text("METRICMIND  /  REPORT", M, M + 8);
    y = M + 22;
    write("MetricMind report", { font: "times", size: 34, color: COL.ink, lineHeight: 38 });
    y += 2;
    write(importedSource + "  ·  " + fmtInt(S.order_lines) + " order lines  ·  generated " + today, {
      size: 8.6,
      color: COL.muted,
    });
    y += 12;

    // KPI band
    const kpis = [
      ["Total sales", fmtMoney(S.total_sales), COL.paper],
      ["Total profit", fmtMoney(S.total_profit), COL.mint],
      ["Profit margin", fmtPct(S.profit_margin), COL.sand],
      ["Orders", fmtInt(S.total_orders), COL.paper],
      ["Items sold", fmtInt(S.total_quantity), COL.paper],
    ];
    const bandH = 76;
    doc.setFillColor(COL.ink[0], COL.ink[1], COL.ink[2]);
    doc.roundedRect(M, y, W, bandH, 10, 10, "F");
    const colW = W / 5;
    kpis.forEach((k, i) => {
      const cx = M + i * colW + 14;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.4);
      color(COL.faint);
      doc.text(k[0].toUpperCase(), cx, y + 22);
      doc.setFont("times", "normal");
      let size = 15;
      doc.setFontSize(size);
      while (doc.getTextWidth(k[1]) > colW - 26 && size > 8) {
        size -= 0.5;
        doc.setFontSize(size);
      }
      doc.setTextColor(k[2][0], k[2][1], k[2][2]);
      doc.text(k[1], cx, y + 50);
    });
    y += bandH + 4;

    // Findings
    sectionHeading("Findings");
    getFindings().forEach((it, i) => {
      const title = pdfText(it.title);
      const body = pdfText(it.body);
      doc.setFont("times", "normal");
      doc.setFontSize(15);
      const titleLines = doc.splitTextToSize(title, W);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      const bodyLines = doc.splitTextToSize(body, W);
      const needed = 26 + titleLines.length * 18 + 3 + bodyLines.length * 12.6 + 14;
      if (y + needed > bottom) newPage();
      rule(0.5, COL.line);
      y += 9;
      doc.setFont("times", "normal");
      doc.setFontSize(13);
      color(COL.terracotta);
      doc.text(String(i + 1).padStart(2, "0"), M, y + 10);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.2);
      color(COL.muted);
      doc.text(pdfText(it.kicker).toUpperCase(), M + 24, y + 10);
      y += 22;
      write(title, { font: "times", size: 15, color: COL.ink, lineHeight: 18 });
      y += 2;
      write(body, { font: "helvetica", size: 9, color: COL.body, lineHeight: 12.6 });
      y += 12;
    });

    // Main charts from the Analytics view
    const gap = 16;
    const half = (W - gap) / 2;
    function chartRow(blocks) {
      const heights = blocks.map((b) => 17 + (b.note ? 11 : 0) + b.cssH * (b.widthPt / b.cssW) + 14);
      const rowH = Math.max.apply(null, heights);
      if (y + rowH > bottom) newPage();
      let x = M;
      blocks.forEach((b) => {
        const topY = y;
        doc.setFont("times", "normal");
        doc.setFontSize(12.5);
        color(COL.ink);
        doc.text(pdfText(b.title), x, topY + 11);
        let imgTop = topY + 17;
        if (b.note) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.6);
          color(COL.muted);
          doc.text(pdfText(b.note), x, topY + 22);
          imgTop += 11;
        }
        const hPt = b.cssH * (b.widthPt / b.cssW);
        const img = renderChartImage(b.name, b.cssW, b.cssH);
        if (img) {
          doc.addImage(img.data, "JPEG", x, imgTop, b.widthPt, hPt);
        } else {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(8);
          color(COL.muted);
          doc.text("This chart could not be drawn in the PDF.", x, imgTop + 24);
        }
        x += b.widthPt + gap;
      });
      y += rowH;
    }

    const firstRowH = 17 + 190 * (half / 260) + 14;
    if (y + 54 + firstRowH > bottom) newPage();
    sectionHeading("Charts");
    const monthsNote = D.monthly.length
      ? D.monthly.length + " months, " + D.monthly[0].label + " to " + D.monthly[D.monthly.length - 1].label
      : "";
    chartRow([
      { title: "Sales by region", name: "regionSales", widthPt: half, cssW: 260, cssH: 190 },
      { title: "Sales by category", name: "categorySales", widthPt: half, cssW: 260, cssH: 190 },
    ]);
    chartRow([{ title: "Monthly sales and profit", name: "monthly", note: monthsNote, widthPt: W, cssW: 500, cssH: 210 }]);
    chartRow([
      { title: "Profit by category", name: "categoryProfit", widthPt: half, cssW: 260, cssH: 190 },
      { title: "Sales by segment", name: "segment", widthPt: half, cssW: 260, cssH: 190 },
    ]);
    chartRow([
      { title: "Profit by discount band", name: "discount", note: "Bands above 20% lose money", widthPt: W, cssW: 500, cssH: 180 },
    ]);

    // Tables
    table(
      "Sales by region",
      [
        { label: "Region", width: W * 0.3, value: (r) => r.name },
        { label: "Sales", width: W * 0.2, align: "right", value: (r) => fmtMoney(r.sales) },
        { label: "Profit", width: W * 0.2, align: "right", value: (r) => fmtMoney(r.profit) },
        { label: "Orders", width: W * 0.14, align: "right", value: (r) => fmtInt(r.orders) },
        { label: "Margin", width: W * 0.16, align: "right", value: (r) => r.margin + "%" },
      ],
      top(D.regions, "sales")
    );
    table(
      "Profit by category",
      [
        { label: "Category", width: W * 0.28, value: (r) => r.name },
        { label: "Sales", width: W * 0.19, align: "right", value: (r) => fmtMoney(r.sales) },
        { label: "Profit", width: W * 0.19, align: "right", value: (r) => fmtMoney(r.profit) },
        { label: "Margin", width: W * 0.17, align: "right", value: (r) => r.margin + "%" },
        { label: "Avg discount", width: W * 0.17, align: "right", value: (r) => r.avg_discount + "%" },
      ],
      top(D.categories, "profit")
    );
    table(
      "Top 5 customers by sales",
      [
        { label: "Customer", width: W * 0.36, value: (r) => r.name },
        { label: "Customer ID", width: W * 0.16, value: (r) => r.id },
        { label: "Sales", width: W * 0.18, align: "right", value: (r) => fmtMoney(r.sales) },
        { label: "Profit", width: W * 0.18, align: "right", value: (r) => fmtMoney(r.profit) },
        { label: "Orders", width: W * 0.12, align: "right", value: (r) => fmtInt(r.orders) },
      ],
      D.top_customers.slice(0, 5)
    );

    // Footer on every page
    const totalPages = doc.internal.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setDrawColor(COL.line[0], COL.line[1], COL.line[2]);
      doc.setLineWidth(0.5);
      doc.line(M, pageH - 46, M + W, pageH - 46);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.4);
      color(COL.muted);
      doc.text("Generated by MetricMind - AI-Powered Semantic Business Intelligence (browser demo)", M, pageH - 30);
      doc.text("Page " + p + " of " + totalPages, M + W, pageH - 30, { align: "right" });
    }
    return doc;
  }

  function buildReportCsv() {
    const lines = [];
    lines.push(csvLine(["MetricMind report", importedSource, fmtInt(S.order_lines) + " order lines"]));
    lines.push("");
    lines.push(csvLine(["Key metric", "Value"]));
    lines.push(csvLine(["Total sales", round2(S.total_sales)]));
    lines.push(csvLine(["Total profit", round2(S.total_profit)]));
    lines.push(csvLine(["Profit margin (%)", S.profit_margin]));
    lines.push(csvLine(["Orders", S.total_orders]));
    lines.push(csvLine(["Items sold", S.total_quantity]));
    lines.push(csvLine(["Customers", S.customers]));
    lines.push(csvLine(["Products", S.products]));
    lines.push(csvLine(["Average order value", S.avg_order_value]));
    lines.push(csvLine(["Average discount (%)", S.avg_discount]));
    lines.push("");
    lines.push(csvLine(["No", "Finding", "Headline", "Detail"]));
    getFindings().forEach((it, i) => {
      lines.push(csvLine([String(i + 1).padStart(2, "0"), it.kicker, stripHtml(it.title), stripHtml(it.body)]));
    });
    lines.push("");
    lines.push(csvLine(["Sales by region"]));
    lines.push(csvLine(["Region", "Sales", "Profit", "Orders", "Quantity", "Margin %"]));
    top(D.regions, "sales").forEach((r) => lines.push(csvLine([r.name, round2(r.sales), round2(r.profit), r.orders, r.quantity, r.margin])));
    lines.push("");
    lines.push(csvLine(["Profit by category"]));
    lines.push(csvLine(["Category", "Sales", "Profit", "Orders", "Margin %", "Avg discount %"]));
    top(D.categories, "profit").forEach((r) => lines.push(csvLine([r.name, round2(r.sales), round2(r.profit), r.orders, r.margin, r.avg_discount])));
    lines.push("");
    lines.push(csvLine(["Top 10 customers by sales"]));
    lines.push(csvLine(["Customer", "Customer ID", "Sales", "Profit", "Orders"]));
    D.top_customers.forEach((r) => lines.push(csvLine([r.name, r.id, round2(r.sales), round2(r.profit), r.orders])));
    lines.push("");
    lines.push(csvLine(["Top 10 products by sales"]));
    lines.push(csvLine(["Product", "Category", "Sales", "Profit", "Quantity"]));
    D.top_products.forEach((r) => lines.push(csvLine([r.name, r.category, round2(r.sales), round2(r.profit), r.quantity])));
    lines.push("");
    lines.push(csvLine(["Monthly sales and profit"]));
    lines.push(csvLine(["Month", "Sales", "Profit", "Orders"]));
    D.monthly.forEach((m) => lines.push(csvLine([m.label, round2(m.sales), round2(m.profit), m.orders])));
    return lines.join("\r\n");
  }

  const downloadReportBtn = document.getElementById("btnDownloadReport");
  if (downloadReportBtn) {
    downloadReportBtn.addEventListener("click", () => {
      try {
        const doc = buildReportPdf();
        downloadBlob(doc.output("blob"), "metricmind-report.pdf", "application/pdf");
        toast("Report downloaded as metricmind-report.pdf.");
      } catch (error) {
        toast("The PDF could not be created. " + (error && error.message ? error.message : "Check your internet connection and try again."));
      }
    });
  }
  const downloadReportCsvBtn = document.getElementById("btnDownloadReportCsv");
  if (downloadReportCsvBtn) {
    downloadReportCsvBtn.addEventListener("click", () => {
      downloadBlob(buildReportCsv(), "metricmind-report-data.csv", "text/csv;charset=utf-8");
      toast("Report data downloaded as metricmind-report-data.csv.");
    });
  }
  const printReportBtn = document.getElementById("btnPrintReport");
  if (printReportBtn) {
    printReportBtn.addEventListener("click", () => window.print());
  }

  /* ---------- dataset: import and export ---------- */
  function parseCsvText(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    const src = String(text).replace(/^\uFEFF/, "");
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (inQuotes) {
        if (ch === '"') {
          if (src[i + 1] === '"') {
            field += '"';
            i++;
          } else inQuotes = false;
        } else field += ch;
      } else if (ch === '"') inQuotes = true;
      else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && src[i + 1] === "\n") i++;
        row.push(field);
        field = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else field += ch;
    }
    if (field.length || row.length) {
      row.push(field);
      if (row.length > 1 || row[0] !== "") rows.push(row);
    }
    return rows;
  }
  function normalizeKey(key) {
    return String(key || "")
      .replace(/^\uFEFF/, "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }
  function parseDateValue(value) {
    if (value == null) return null;
    if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
    const s = String(value).trim();
    if (!s) return null;
    let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
    if (m) {
      const a = Number(m[1]);
      const b = Number(m[2]);
      const y = Number(m[3]);
      // The dataset stores dates as month/day/year. Values above 12 must be day-first.
      return a > 12 ? new Date(y, b - 1, a) : new Date(y, a - 1, b);
    }
    const d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  }
  function parseNumber(value) {
    if (value == null) return 0;
    const s = String(value).trim().replace(/[$,\s]/g, "");
    if (!s) return 0;
    const n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function parseDiscount(value) {
    if (value == null) return 0;
    const s = String(value).trim();
    if (!s) return 0;
    let n;
    if (s.endsWith("%")) n = parseFloat(s.slice(0, -1)) / 100;
    else n = parseFloat(s.replace(/[$,%\s]/g, ""));
    if (isNaN(n)) return 0;
    if (n > 1) n = n / 100;
    return Math.max(0, Math.min(1, n));
  }

  function buildFromRows(rows) {
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const pad = (n) => String(n).padStart(2, "0");
    const orderSet = new Set();
    const customerSet = new Set();
    const productSet = new Set();
    let totalSales = 0;
    let totalProfit = 0;
    let totalQty = 0;
    let lossLines = 0;
    let lossTotal = 0;
    let discountSum = 0;
    let minDate = null;
    let maxDate = null;

    const groupKeys = ["region", "category", "sub_category", "segment", "ship_mode", "state", "city"];
    const groups = {};
    groupKeys.forEach((k) => (groups[k] = new Map()));
    const catDisc = new Map();
    const monthMap = new Map();
    const custMap = new Map();
    const prodMap = new Map();

    const bands = [[0, 0], [0.0001, 0.1], [0.1001, 0.2], [0.2001, 0.3], [0.3001, 0.4], [0.4001, 0.5], [0.5001, 1.0]];
    const bandLabels = ["0%", "1–10%", "11–20%", "21–30%", "31–40%", "41–50%", "51%+"];
    const bandAgg = bands.map(() => ({ sales: 0, profit: 0, lines: 0 }));

    rows.forEach((r, idx) => {
      const sales = r.sales;
      const profit = r.profit;
      const qty = r.quantity;
      const disc = r.discount;
      const date = r.order_date;
      const orderKey = r.order_id || "order-" + idx;

      totalSales += sales;
      totalProfit += profit;
      totalQty += qty;
      discountSum += disc;
      orderSet.add(orderKey);
      customerSet.add(r.customer_id || r.customer_name || "Unknown");
      productSet.add(r.product_id || r.product_name || "Unknown");
      if (profit < 0) {
        lossLines += 1;
        lossTotal += profit;
      }
      if (date) {
        if (!minDate || date < minDate) minDate = date;
        if (!maxDate || date > maxDate) maxDate = date;
      }

      groupKeys.forEach((key) => {
        const name = r[key] || "Unknown";
        let g = groups[key].get(name);
        if (!g) {
          g = { name, sales: 0, profit: 0, orders: new Set(), quantity: 0 };
          groups[key].set(name, g);
        }
        g.sales += sales;
        g.profit += profit;
        g.quantity += qty;
        g.orders.add(orderKey);
      });

      const catName = r.category || "Unknown";
      const cd = catDisc.get(catName) || { sum: 0, count: 0 };
      cd.sum += disc;
      cd.count += 1;
      catDisc.set(catName, cd);

      const cKey = (r.customer_id || "") + "||" + (r.customer_name || "Unknown");
      let cust = custMap.get(cKey);
      if (!cust) {
        cust = { id: r.customer_id || "—", name: r.customer_name || "Unknown", sales: 0, profit: 0, orders: new Set() };
        custMap.set(cKey, cust);
      }
      cust.sales += sales;
      cust.profit += profit;
      cust.orders.add(orderKey);

      const pKey = r.product_name || "Unknown";
      let prod = prodMap.get(pKey);
      if (!prod) {
        prod = { name: pKey, category: catName, sales: 0, profit: 0, quantity: 0 };
        prodMap.set(pKey, prod);
      }
      prod.sales += sales;
      prod.profit += profit;
      prod.quantity += qty;

      if (date) {
        const mKey = date.getFullYear() + "-" + pad(date.getMonth() + 1);
        let month = monthMap.get(mKey);
        if (!month) {
          month = { month: mKey, label: MONTHS[date.getMonth()] + " " + date.getFullYear(), sales: 0, profit: 0, orders: new Set() };
          monthMap.set(mKey, month);
        }
        month.sales += sales;
        month.profit += profit;
        month.orders.add(orderKey);
      }

      let bandIndex = bands.findIndex(([lo, hi]) => disc >= lo && disc <= hi);
      if (bandIndex < 0) bandIndex = bands.length - 1;
      bandAgg[bandIndex].sales += sales;
      bandAgg[bandIndex].profit += profit;
      bandAgg[bandIndex].lines += 1;
    });

    const groupRows = (name) =>
      Array.from(groups[name].values())
        .map((g) => ({
          name: g.name,
          sales: round2(g.sales),
          profit: round2(g.profit),
          orders: g.orders.size,
          quantity: Math.round(g.quantity),
          margin: g.sales ? round2((g.profit / g.sales) * 100) : 0,
        }))
        .sort((a, b) => b.sales - a.sales);

    const categories = groupRows("category").map((c) => {
      const cd = catDisc.get(c.name);
      return Object.assign({}, c, { avg_discount: cd && cd.count ? round1((cd.sum / cd.count) * 100) : 0 });
    });

    const monthly = Array.from(monthMap.values())
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((m) => ({ month: m.month, label: m.label, sales: round2(m.sales), profit: round2(m.profit), orders: m.orders.size }));

    const customers = Array.from(custMap.values()).map((c) => ({
      id: c.id,
      name: c.name,
      sales: round2(c.sales),
      profit: round2(c.profit),
      orders: c.orders.size,
    }));
    const bySales = [...customers].sort((a, b) => b.sales - a.sales);
    const byProfit = [...customers].sort((a, b) => b.profit - a.profit);

    const products = Array.from(prodMap.values())
      .map((p) => ({ name: p.name, category: p.category, sales: round2(p.sales), profit: round2(p.profit), quantity: Math.round(p.quantity) }))
      .sort((a, b) => b.sales - a.sales);

    const step = Math.max(1, Math.floor(rows.length / 400));
    const scatter = rows
      .filter((_, i) => i % step === 0)
      .slice(0, 400)
      .map((r) => ({ sales: round2(r.sales), profit: round2(r.profit) }));

    const dateLabel = (d) => (d ? MONTHS[d.getMonth()] + " " + d.getFullYear() : "—");
    const count = rows.length || 1;

    return {
      generated: new Date().toISOString().slice(0, 10),
      summary: {
        total_sales: round2(totalSales),
        total_profit: round2(totalProfit),
        profit_margin: totalSales ? round2((totalProfit / totalSales) * 100) : 0,
        total_orders: orderSet.size,
        total_quantity: Math.round(totalQty),
        order_lines: rows.length,
        customers: customerSet.size,
        products: productSet.size,
        avg_order_value: orderSet.size ? round2(totalSales / orderSet.size) : 0,
        date_start: dateLabel(minDate),
        date_end: dateLabel(maxDate),
        loss_lines: lossLines,
        loss_total: round2(lossTotal),
        avg_discount: round2((discountSum / count) * 100),
      },
      regions: groupRows("region"),
      categories,
      sub_categories: groupRows("sub_category"),
      segments: groupRows("segment"),
      ship_modes: groupRows("ship_mode"),
      states: groupRows("state").slice(0, 15),
      cities: groupRows("city").slice(0, 15),
      monthly,
      top_customers: bySales.slice(0, 10),
      top_customers_profit: byProfit.slice(0, 5),
      top_products: products.slice(0, 10),
      discount_bands: bandAgg
        .map((b, i) => ({ band: bandLabels[i], sales: round2(b.sales), profit: round2(b.profit), lines: b.lines }))
        .filter((b) => b.lines > 0),
      scatter,
    };
  }

  function datasetFromCsv(text) {
    const table = parseCsvText(text);
    if (table.length < 2) throw new Error("The CSV is empty. Use a file with a header row and at least one data row.");
    const header = table[0].map(normalizeKey);
    const index = {};
    header.forEach((h, i) => {
      if (h && index[h] == null) index[h] = i;
    });
    const missing = ["order_date", "sales", "profit"].filter((k) => index[k] == null);
    if (missing.length) {
      throw new Error("The CSV needs these columns: order_date, sales and profit. Missing: " + missing.join(", ") + ".");
    }
    const cell = (row, key) => (index[key] == null ? "" : String(row[index[key]] == null ? "" : row[index[key]]).trim());
    const rows = [];
    let skipped = 0;
    for (let i = 1; i < table.length; i++) {
      const raw = table[i];
      if (!raw || raw.every((v) => String(v).trim() === "")) continue;
      const date = parseDateValue(cell(raw, "order_date"));
      if (!date) {
        skipped += 1;
        continue;
      }
      const quantityRaw = cell(raw, "quantity");
      rows.push({
        order_id: cell(raw, "order_id") || "order-" + i,
        order_date: date,
        ship_mode: cell(raw, "ship_mode") || "Unknown",
        customer_id: cell(raw, "customer_id") || "",
        customer_name: cell(raw, "customer_name") || "",
        segment: cell(raw, "segment") || "Unknown",
        city: cell(raw, "city") || "Unknown",
        state: cell(raw, "state") || "Unknown",
        region: cell(raw, "region") || "Unknown",
        product_id: cell(raw, "product_id") || "",
        category: cell(raw, "category") || "Unknown",
        sub_category: cell(raw, "sub_category") || "Unknown",
        product_name: cell(raw, "product_name") || "",
        sales: parseNumber(cell(raw, "sales")),
        profit: parseNumber(cell(raw, "profit")),
        quantity: quantityRaw === "" ? 1 : parseNumber(quantityRaw),
        discount: parseDiscount(cell(raw, "discount")),
      });
    }
    if (!rows.length) throw new Error("No usable rows found. Check that order_date holds dates and sales and profit hold numbers.");
    return { data: buildFromRows(rows), rows: rows.length, skipped };
  }

  function applyDataset(newData, source, csvText) {
    D = newData;
    S = D.summary;
    importedSource = source;
    importedCsvText = csvText || null;
    renderSummary();
    renderFindings();
    renderReportMeta();
    setupCharts();
    updateDatasetStatus();
    renderHistoryBadge();
  }

  function updateDatasetStatus(okMessage, isError) {
    const status = document.getElementById("importStatus");
    if (status) {
      status.classList.toggle("ok", !!okMessage && !isError);
      status.classList.toggle("error", !!isError);
      if (okMessage) status.textContent = okMessage;
    }
    const resetBtn = document.getElementById("btnResetDataset");
    if (resetBtn) resetBtn.hidden = !importedCsvText;
  }

  function resetImportStatus() {
    const status = document.getElementById("importStatus");
    if (status) {
      status.classList.remove("ok", "error");
      status.textContent = "No file imported. Using the original Global Superstore dataset.";
    }
    const resetBtn = document.getElementById("btnResetDataset");
    if (resetBtn) resetBtn.hidden = true;
  }

  function importCsvText(text, fileName) {
    const parsed = datasetFromCsv(text);
    const name = fileName || "imported.csv";
    applyDataset(parsed.data, name, text);
    const note = parsed.skipped ? " " + fmtInt(parsed.skipped) + " rows were skipped because the date was missing or invalid." : "";
    updateDatasetStatus(
      "Imported " + fmtInt(parsed.rows) + " rows from " + name + ". Dashboard, charts, report and answers now use this data." + note,
      false
    );
    toast("Imported " + fmtInt(parsed.rows) + " rows from " + name + ".");
    return { rows: parsed.rows, skipped: parsed.skipped, summary: S };
  }

  const importFile = document.getElementById("importFile");
  const dropZone = importFile ? importFile.closest(".drop-zone") : null;
  const statusEl = document.getElementById("importStatus");

  function handleImportFile(file) {
    if (!file) return;
    if (!/\.csv$/i.test(file.name) && file.type !== "text/csv") {
      updateDatasetStatus("Please choose a .csv file.", true);
      return;
    }
    if (statusEl) {
      statusEl.classList.remove("ok", "error");
      statusEl.textContent = "Reading " + file.name + "…";
    }
    file
      .text()
      .then((text) => {
        try {
          importCsvText(text, file.name);
        } catch (error) {
          updateDatasetStatus(error.message || "The file could not be imported.", true);
          toast("Import failed. " + (error.message || "Check the CSV columns."));
        }
      })
      .catch(() => {
        updateDatasetStatus("The file could not be read.", true);
      });
  }

  if (importFile) {
    importFile.addEventListener("change", () => {
      const file = importFile.files && importFile.files[0];
      handleImportFile(file);
      importFile.value = "";
    });
  }
  if (dropZone) {
    ["dragenter", "dragover"].forEach((evt) =>
      dropZone.addEventListener(evt, (event) => {
        event.preventDefault();
        dropZone.classList.add("dragover");
      })
    );
    ["dragleave", "dragend"].forEach((evt) =>
      dropZone.addEventListener(evt, () => dropZone.classList.remove("dragover"))
    );
    dropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      dropZone.classList.remove("dragover");
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      handleImportFile(file);
    });
  }

  const resetBtn = document.getElementById("btnResetDataset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      applyDataset(ORIGINAL_DATA, ORIGINAL_SOURCE, null);
      resetImportStatus();
      toast("Using the original Global Superstore dataset again.");
    });
  }

  const exportCsvBtn = document.getElementById("btnExportCsv");
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      if (importedCsvText) {
        downloadBlob(importedCsvText, "metricmind_dataset.csv", "text/csv;charset=utf-8");
        toast("Dataset exported as metricmind_dataset.csv.");
      } else {
        const a = document.createElement("a");
        a.href = "dataset.csv";
        a.download = "clean_global_superstore.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast("Downloading clean_global_superstore.csv (9,994 rows).");
      }
    });
  }

  const exportSummaryBtn = document.getElementById("btnExportSummary");
  if (exportSummaryBtn) {
    exportSummaryBtn.addEventListener("click", () => {
      const payload = {
        generated: new Date().toISOString(),
        source: importedSource,
        summary: S,
        regions: D.regions,
        categories: D.categories,
        segments: D.segments,
        ship_modes: D.ship_modes,
        monthly: D.monthly,
        top_customers: D.top_customers,
        top_products: D.top_products,
        discount_bands: D.discount_bands,
      };
      downloadBlob(JSON.stringify(payload, null, 2), "metricmind_summary.json", "application/json;charset=utf-8");
      toast("Summary exported as metricmind_summary.json.");
    });
  }

  /* ---------- boot ---------- */
  renderSummary();
  renderFindings();
  renderReportMeta();
  updateDatasetStatus();
  renderHistoryBadge();
  setupCharts();
  showView(location.hash ? location.hash.slice(1) : "dashboard");

  // Small public hook used by tests and power users.
  window.MetricMind = {
    get summary() {
      return S;
    },
    get source() {
      return importedSource;
    },
    importCsvText,
    reset: () => {
      applyDataset(ORIGINAL_DATA, ORIGINAL_SOURCE, null);
      resetImportStatus();
    },
    buildReportPdf,
    buildReportCsv,
    showView,
  };
})();
