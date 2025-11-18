const lineChartContainer = document.querySelector("#line-chart");

let gaugeChart = Highcharts.chart("gauge-chart", {
  chart: {
    type: "gauge",
    plotBackgroundColor: null,
    plotBackgroundImage: null,
    plotBorderWidth: 0,
    plotShadow: false,
  },

  title: {
    text: "",
  },

  accessibility: {
    enabled: false,
  },

  pane: {
    startAngle: -90,
    endAngle: 89.9,
    background: null,
    center: ["50%", "80%"],
    size: "90%",
  },
  credits: {
    enabled: false,
  },

  yAxis: {
    min: 0,
    max: 100,
    tickPixelInterval: 72,
    tickPosition: "inside",
    tickColor: "white",
    tickLength: 72,
    tickWidth: 1,
    minorTickInterval: null,
    labels: {
      distance: 20,
      style: {
        fontSize: "12px",
      },
    },
    lineWidth: 0,
    plotBands: [
      { from: 0, to: 5, color: "#DF5353", thickness: 6 },
      { from: 5, to: 10, color: "#E45A49", thickness: 7 },
      { from: 10, to: 15, color: "#E9633F", thickness: 8 },
      { from: 15, to: 20, color: "#EE6C35", thickness: 9 },
      { from: 20, to: 25, color: "#F3752B", thickness: 10 },
      { from: 25, to: 30, color: "#F68728", thickness: 11 },
      { from: 30, to: 35, color: "#F89B25", thickness: 12 },
      { from: 35, to: 40, color: "#FBAF22", thickness: 13 },
      { from: 40, to: 45, color: "#FDC31F", thickness: 14 },
      { from: 45, to: 50, color: "#FFD61C", thickness: 15 },
      { from: 50, to: 55, color: "#FFE53B", thickness: 16 },
      { from: 55, to: 60, color: "#F4E94C", thickness: 17 },
      { from: 60, to: 65, color: "#E4EB59", thickness: 18 },
      { from: 65, to: 70, color: "#D1EC5F", thickness: 19 },
      { from: 70, to: 75, color: "#BEEB5F", thickness: 20 },
      { from: 75, to: 80, color: "#A7E05B", thickness: 21 },
      { from: 80, to: 85, color: "#7FD152", thickness: 22 },
      { from: 85, to: 90, color: "#55BF3B", thickness: 23 },
      { from: 90, to: 95, color: "#3DB233", thickness: 24 },
      { from: 95, to: 100, color: "#2EAD2E", thickness: 25 },
    ],
  },

  series: [
    {
      name: "Accuracy",
      data: [78.6],
      dataLabels: {
        format: "{y}",
        borderWidth: 0,
        style: {
          fontSize: "12px",
        },
      },
      dial: {
        radius: "80%",
        backgroundColor: "black",
        baseWidth: 8,
        baseLength: "0%",
        rearLength: "0%",
      },
      pivot: {
        backgroundColor: "gray",
        radius: 4,
      },
    },
  ],
});

let gaugeChartModal;

let modalChartDataX = [50, 150, 220, 300, 180, 210];
let modalChartDataY = [30, 120, 200, 280, 160, 190];
let modalCategories = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];

function showGaugeChart() {
  gaugeChartModal = Highcharts.chart("accuracy-chart-modal", {
    chart: {
      type: "gauge",
      plotBackgroundColor: null,
      plotBackgroundImage: null,
      plotBorderWidth: 0,
      plotShadow: false,
    },

    title: {
      text: "",
    },

    accessibility: {
      enabled: false,
    },

    pane: {
      startAngle: -90,
      endAngle: 89.9,
      background: null,
      center: ["50%", "75%"],
      size: "100%",
    },

    credits: {
      enabled: false,
    },

    yAxis: {
      min: 0,
      max: 100,
      tickPixelInterval: 72,
      tickPosition: "inside",
      tickColor: "white",
      tickLength: 72,
      tickWidth: 0,
      minorTickInterval: null,
      labels: {
        distance: 20,
        style: {
          fontSize: "12px",
        },
      },
      lineWidth: 0,
      plotBands: [
        { from: 0, to: 5, color: "#DF5353", thickness: 6 },
        { from: 5, to: 10, color: "#E45A49", thickness: 7 },
        { from: 10, to: 15, color: "#E9633F", thickness: 8 },
        { from: 15, to: 20, color: "#EE6C35", thickness: 9 },
        { from: 20, to: 25, color: "#F3752B", thickness: 10 },
        { from: 25, to: 30, color: "#F68728", thickness: 11 },
        { from: 30, to: 35, color: "#F89B25", thickness: 12 },
        { from: 35, to: 40, color: "#FBAF22", thickness: 13 },
        { from: 40, to: 45, color: "#FDC31F", thickness: 14 },
        { from: 45, to: 50, color: "#FFD61C", thickness: 15 },
        { from: 50, to: 55, color: "#FFE53B", thickness: 16 },
        { from: 55, to: 60, color: "#F4E94C", thickness: 17 },
        { from: 60, to: 65, color: "#E4EB59", thickness: 18 },
        { from: 65, to: 70, color: "#D1EC5F", thickness: 19 },
        { from: 70, to: 75, color: "#BEEB5F", thickness: 20 },
        { from: 75, to: 80, color: "#A7E05B", thickness: 21 },
        { from: 80, to: 85, color: "#7FD152", thickness: 22 },
        { from: 85, to: 90, color: "#55BF3B", thickness: 23 },
        { from: 90, to: 95, color: "#3DB233", thickness: 24 },
        { from: 95, to: 100, color: "#2EAD2E", thickness: 25 },
      ],
    },

    series: [
      {
        name: "Accuracy",
        data: [78.6],
        dataLabels: {
          format: "{y}",
          borderWidth: 0,
          style: {
            fontSize: "12px",
          },
        },
        dial: {
          radius: "80%",
          backgroundColor: "black",
          baseWidth: 8,
          baseLength: "0%",
          rearLength: "0%",
        },
        pivot: {
          backgroundColor: "gray",
          radius: 4,
        },
      },
    ],
  });
}

const vw = (val) => {
  return lineChartContainer.getBoundingClientRect().width * (val / 100);
};

const lineChart = Highcharts.chart("line-chart", {
  chart: {
    type: "area",
    backgroundColor: "transparent",
    animation: true,
    spacingTop: 20,
  },

  title: { text: null },
  subtitle: { text: null },

  xAxis: {
    categories: modalCategories,
    tickLength: 0,
    lineWidth: 0,
    labels: {
      style: { color: "#555", fontWeight: "500", fontSize: "11px" },
    },
  },

  yAxis: {
    title: { text: null },
    labels: { style: { color: "#777", fontSize: "12px" } },
  },

  tooltip: {
    backgroundColor: "#fff",
    borderColor: "#ccc",
    borderRadius: 8,
    shadow: false,
    style: { color: "#333" },
  },

  legend: {
    align: "center",
    verticalAlign: "top",
    layout: "vertical",
    y: -30,
    x: vw(32),
    symbolRadius: 0,
    itemStyle: { fontWeight: "500", color: "#2c2c2cff", fontSize: "10px" },
  },

  plotOptions: {
    areaspline: {
      fillOpacity: 0.2,
      marker: {
        enabled: true,
        radius: 3,
        symbol: "circle",
      },
      lineWidth: 2,
    },
  },

  accessibility: {
    enabled: false,
  },

  series: [
    {
      name: "Total",
      color: "#7049ffff",
      data: modalChartDataX,
      lineColor: "#7049ffff",
      marker: {
        fillColor: "#7049ffff",
        radius: 2,
      },
      lineWidth: 1,
      color: {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
          [0, "#037dcfe1"],
          [1, "white"],
        ],
      },
    },
    {
      name: "Approved",
      color: "#2196f3",
      marker: {
        fillColor: "#2196f3",
        radius: 3,
      },
      fillColor: {
        linearGradient: [0, 0, 0, 300],
        stops: [
          [0, Highcharts.color("#2196f3").setOpacity(0.3).get("rgba")],
          [1, Highcharts.color("#2196f3").setOpacity(0).get("rgba")],
        ],
      },
      data: modalChartDataY,
    },
  ],

  credits: { enabled: false },
});

window.addEventListener("resize", () => {
  lineChart.update(
    {
      legend: {
        x: vw(32),
      },
    },
    false
  );
  lineChart.redraw();
});

let trendModal;

let trendChartConfig = {
  chart: {
    type: "area",
    backgroundColor: "transparent",
    animation: true,
  },

  title: { text: null },
  subtitle: { text: null },

  xAxis: {
    categories: modalCategories,
    tickLength: 0,
    lineWidth: 0,
    labels: {
      style: { color: "#555", fontWeight: "500" },
    },
  },

  yAxis: {
    title: { text: null },
    labels: { style: { color: "#777" } },
  },

  tooltip: {
    backgroundColor: "#fff",
    borderColor: "#ccc",
    borderRadius: 8,
    shadow: false,
    style: { color: "#333" },
  },

  legend: {
    align: "right",
    verticalAlign: "top",
    layout: "horizontal",
    symbolRadius: 0,
    itemStyle: { fontWeight: "500", color: "#000" },
  },

  plotOptions: {
    areaspline: {
      fillOpacity: 0.2,
      marker: {
        enabled: true,
        radius: 3,
        symbol: "circle",
      },
      lineWidth: 2,
    },
  },

  accessibility: {
    enabled: false,
  },

  series: [
    {
      name: "Total",
      color: "#7049ffff",
      data: modalChartDataX,
      lineColor: "#7049ffff",
      lineWidth: 1,
      color: {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
          [0, "#037dcfe1"],
          [1, "white"],
        ],
      },
    },
    {
      name: "Approved",
      color: "#2196f3",
      fillColor: {
        linearGradient: [0, 0, 0, 300],
        stops: [
          [0, Highcharts.color("#2196f3").setOpacity(0.3).get("rgba")],
          [1, Highcharts.color("#2196f3").setOpacity(0).get("rgba")],
        ],
      },
      data: modalChartDataY,
    },
  ],

  credits: { enabled: false },
};

function showTrendModal() {
  if (trendModal && trendModal.chartWidth) {
    trendModal.destroy();
  }
  trendModal = Highcharts.chart("trend-chart-modal", trendChartConfig);
}
const trendFullScr = document.querySelector(".trend-chart .fullscr-btn");

trendFullScr.addEventListener("click", () => {
  showTrendModal();
});

const modalClose = document.querySelector(".modal-close");

modalClose.addEventListener("click", () => {
  if (trendModal) trendModal.destroy();
  if (gaugeChartModal) gaugeChartModal.destroy();
});

const accuracyFullScr = document.querySelector(".accuracy-gauge .fullscr-btn");

accuracyFullScr.addEventListener("click", () => {
  showGaugeChart();
});

const months = [
  { 0: "Jan" },
  { 1: "Feb" },
  { 2: "Mar" },
  { 3: "Apr" },
  { 4: "May" },
  { 5: "Jun" },
  { 6: "Jul" },
  { 7: "Aug" },
  { 8: "Sep" },
  { 9: "Oct" },
  { 10: "Nov" },
  { 11: "Dec" },
];

function monthRange(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(months[i]);
  }
  return result;
}

function getMonthlyCounts(data) {
  const counts = new Array(12).fill(0);
  data.forEach((item) => {
    if (!item.approvedDate) return;
    const date = new Date(item.approvedDate);
    const month = date.getMonth();
    counts[month]++;
  });
  return counts;
}

export function updateChartsOnDateFilter(filteredData, startDate, endDate) {
  const startMonth = startDate.getMonth();
  const endMonth = endDate.getMonth();
  console.log(startMonth,endMonth)
  const monthCategories = monthRange(startMonth, endMonth);
  const monthRangeLabels = monthCategories.map((obj) => Object.values(obj)[0]);
  const monthlyCounts = getMonthlyCounts(filteredData).slice(
    startMonth,
    endMonth + 1
  );
  console.log(monthlyCounts);
  lineChart.series[0].setData(monthlyCounts);
  trendChartConfig.series[0].data = monthlyCounts;
  filteredData = filteredData.filter((item) => {
    if (item.status.toLowerCase() === "approved") return item;
  });
  const monthlyCounts2 = getMonthlyCounts(filteredData).slice(
    startMonth,
    endMonth + 1
  );
  lineChart.series[1].setData(monthlyCounts2);
  lineChart.xAxis[0].setCategories(monthRangeLabels);
  trendChartConfig.xAxis.categories = monthRangeLabels;
  trendChartConfig.series[1].data = monthlyCounts2;
  modalCategories = monthRangeLabels;
  modalChartDataX = monthlyCounts;
  modalChartDataY = monthlyCounts2;
}

export function parseDate(dateStr) {
  const [month, day, year] = dateStr.split("-");
  let date = new Date(Number(year), Number(month) - 1, Number(day));
  date.setHours(0, 0, 0, 0);
  return date;
}

export function chartFilter(data, activeTab, startDate, endDate) {
  let total;
  const startMonth = startDate.getMonth();
  const endMonth = endDate.getMonth();
  if (activeTab.toLowerCase() === "all") {
    const monthlyCounts = getMonthlyCounts(data).slice(
      startMonth,
      endMonth + 1
    );
    lineChart.series[1].setData(monthlyCounts);
    lineChart.series[1].update({
      name: "All",
    });
    total = data.length;
    trendChartConfig.series[1].data = monthlyCounts;
    trendChartConfig.series[1].name = "All";
    document.querySelector(".chart-label .quotes-count").innerText = `${total}`;
    document.querySelector(
      ".right-panel .chart-label .quotes-count"
    ).innerText = `${total}`;
    return;
  }
  data = data.filter((item) => {
    if (item.status.toLowerCase() === activeTab.toLowerCase()) return item;
  });
  const monthlyCounts = getMonthlyCounts(data).slice(startMonth, endMonth + 1);
  lineChart.series[1].setData(monthlyCounts);
  lineChart.series[1].update({
    name: activeTab,
  });
  trendChartConfig.series[1].data = monthlyCounts;
  trendChartConfig.series[1].name = activeTab;
  total = data.length;

  document.querySelector(".chart-label .quotes-count").innerText = `${total}`;
  document.querySelector(
    ".right-panel .chart-label .quotes-count"
  ).innerText = `${total}`;
}
