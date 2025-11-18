const rightPanel = document.querySelector(".right-panel");

const widgets = {
  "recent-orders": document.querySelector(".left-panel"),
  trend: document.querySelector(".right-panel .trend-chart"),
  accuracy: document.querySelector(".right-panel .accuracy-gauge"),
  "top-trans": document.querySelector(".right-panel .top-transactions"),
};

export function updateDashboard(status) {
  Object.values(widgets).forEach((item) => {
    item.style.display = "none";
  });

  const checkedItems = Object.fromEntries(
    Object.entries(status).filter(([key, value]) => value)
  );
  const selectedKeys = Object.keys(checkedItems);

  selectedKeys.forEach((key) => {
    if (selectedKeys.includes("recent-orders") && selectedKeys.length === 1) {
      rightPanel.style.display = "none";
    } else {
      rightPanel.style.display = "flex";
      rightPanel.style.opacity = "1";
    }
    if (widgets[key]) widgets[key].style.display = "block";
  });

  const showRecentOrders = selectedKeys.includes("recent-orders");
  const showTrend = selectedKeys.includes("trend");
  const showAccuracy = selectedKeys.includes("accuracy");
  const showTopTrans = selectedKeys.includes("top-trans");

  const topTransTable = document.querySelector(".right-panel .top-trans-table");
  const chartContainers = document.querySelectorAll(".chart-container");

  rightPanel.style.width = "";
  rightPanel.style.gap = "";
  widgets["trend"].style.width = "";
  widgets["accuracy"].style.width = "";
  widgets["top-trans"].style.width = "";
  widgets["top-trans"].style.height = "";
  chartContainers.forEach((c) => {
    c.style.height = "";
    c.style.margin = "";
    c.style.width = "";
  });
  topTransTable.style.height = "";

  if (selectedKeys.length > 3) {
    Object.values(widgets).forEach((item) => {
      item.style.display = "block";
    });
    rightPanel.style.display = "flex";
    return;
  }

  if (selectedKeys.length === 1) {
    if (showTopTrans) {
      topTransTable.style.height = "auto";
    }
    if (showRecentOrders) {
      rightPanel.style.width = "0px";
    } else if (showTrend) {
      widgets["trend"].style.width = "100%";
      chartContainers[0].style.height = "55vh";
    } else if (showAccuracy) {
      widgets["accuracy"].style.width = "50%";
      chartContainers[1].style.height = "55vh";
    } else if (showTopTrans) {
      widgets["top-trans"].style.width = "100%";
    }
  } else if (selectedKeys.length === 2) {
    if (showTopTrans) {
      topTransTable.style.height = "auto";
    }
    if (showTrend && showAccuracy) {
      widgets["trend"].style.width = "50%";
      widgets["accuracy"].style.width = "48%";
      chartContainers[0].style.height = "55vh";
      chartContainers[1].style.height = "55vh";
      rightPanel.style.gap = "2%";
    } else {
      widgets["trend"].style.width = "50%";
      widgets["accuracy"].style.width = "48%";
      chartContainers.forEach((chart) => {
        chart.style.width = "100%";
        chart.style.height = "55vh";
        rightPanel.style.gap = "2%";
      });
      widgets["top-trans"].style.width = "48%";
    }
    if (showRecentOrders && showTrend) {
      widgets["trend"].style.width = "100%";
    } else if (showRecentOrders && showAccuracy) {
      widgets["accuracy"].style.width = "100%";
    }
  } else if (selectedKeys.length === 3 && showRecentOrders) {
    if (!showAccuracy || !showTrend) {
      widgets["trend"].style.width = "100%";
      widgets["accuracy"].style.width = "100%";
      chartContainers.forEach((chart) => {
        chart.style.width = "100%";
      });
    }
  }

  if (!showRecentOrders) {
    rightPanel.style.width = "100%";
  }
}
