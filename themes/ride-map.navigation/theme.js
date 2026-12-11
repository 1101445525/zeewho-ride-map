// 地图、路线、转向指引及信号灯由 ZEEWHO 的原生导航视图绘制。
ZeewhoTheme.register({
  onInit(env, state) {
    state.env = env;
  },

  onRender(ctx, data, state) {
    const screen = data.screen || state.env;
    const inset = screen.insets || state.env.insets;
    const width = screen.width - inset.left - inset.right;
    const height = screen.height - inset.top - inset.bottom;
    const unit = Math.min(width / 860, height / 480);
    const margin = 18 * unit;
    const ink = "#102D2B";
    const muted = "#4E6764";
    const green = "#006C55";
    const paper = "#F5F8F5";
    const speed = data.speed.source !== "none" && Number.isFinite(data.speed.kmh)
      ? String(Math.round(data.speed.kmh)) : "--";

    function label(text, x, y, size, color, weight, maxWidth) {
      ctx.drawText(text, x, y, {
        size: size * unit, color, weight, maxWidth, baseline: "middle", monoDigits: true
      });
    }

    ctx.clear(paper);
    ctx.save();
    ctx.translate(inset.left, inset.top);
    if (data.nav && data.nav.active) {
      ctx.drawNavViewport(0, 0, width, height, {
        style: "seamless", accentColor: "#219C78", bgColor: "#28413F", radius: 0
      });
      // 原生地图在顶边显示转向条，车速卡靠左放在它下方。
      const top = Math.min(height * 0.27, Math.max(62, 66 * unit));
      ctx.fillRect(margin, top, 105 * unit, 84 * unit, "#FFFFFF", 12 * unit);
      label(speed, margin + 12 * unit, top + 31 * unit, 43, ink, "bold", 83 * unit);
      label("km/h", margin + 13 * unit, top + 65 * unit, 16, muted, "semibold", 82 * unit);
    } else {
      const x = margin * 2;
      label("当前车速", x, height * 0.13, 24, green, "semibold", width - 2 * x);
      label(speed, x, height * 0.36, 105, ink, "heavy", width * 0.58);
      label("km/h", x, height * 0.55, 25, muted, "semibold", width * 0.45);
      const column = (width - 2 * x) / 3;
      ctx.drawLine(x, height * 0.66, width - x, height * 0.66, "#BED0C9", 2 * unit);
      const metrics = [
        ["本次里程", data.trip.distanceKm, 1, " km"],
        ["剩余电量", data.battery.soc, 0, "%"],
        ["预计续航", data.trip.rangeKm, 0, " km"]
      ];
      metrics.forEach(function (metric, i) {
        const left = x + i * column;
        const value = Number.isFinite(metric[1]) ? metric[1].toFixed(metric[2]) + metric[3] : "--";
        label(metric[0], left, height * 0.76, 18, muted, "medium", column - margin);
        label(value, left, height * 0.88, 32, ink, "bold", column - margin);
      });
    }
    ctx.restore();
  }
});
