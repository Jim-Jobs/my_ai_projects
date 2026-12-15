(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();
  var c1 = style.getPropertyValue('--c1').trim();
  var c2 = style.getPropertyValue('--c2').trim();
  var c3 = style.getPropertyValue('--c3').trim();
  var c4 = style.getPropertyValue('--c4').trim();
  var c5 = style.getPropertyValue('--c5').trim();
  var fontBody = style.getPropertyValue('--font-body').trim();

  // Mermaid 初始化（配合主题色）
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: true,
      securityLevel: 'loose',
      theme: 'base',
      themeVariables: {
        fontFamily: fontBody,
        primaryColor: bg2,
        primaryBorderColor: rule,
        primaryTextColor: ink,
        lineColor: rule,
        fontSize: '14px',
        clusterBkg: bg2
      }
    });
  }

  // --- 雷达图：五大领域工程挑战画像（经验参考值） ---
  var radarEl = document.getElementById('chart-radar');
  if (radarEl && window.echarts) {
    var radar = echarts.init(radarEl, null, { renderer: 'svg' });
    var indicators = [
      { name: '稳定性风险', max: 10 },
      { name: '成本敏感度', max: 10 },
      { name: '数据/标注依赖', max: 10 },
      { name: '评测难度', max: 10 },
      { name: '安全合规', max: 10 },
      { name: '工程复杂度', max: 10 }
    ];
    radar.setOption({
      animation: false,
      color: [c1, c2, c3, c4, c5],
      tooltip: {
        trigger: 'item',
        appendToBody: true,
        confine: true
      },
      legend: {
        bottom: 0,
        type: 'scroll',
        textStyle: { color: muted },
        itemWidth: 14,
        itemHeight: 8
      },
      radar: {
        indicator: indicators,
        radius: '62%',
        center: ['50%', '52%'],
        axisName: { color: ink, fontSize: 12 },
        splitArea: { areaStyle: { color: ['rgba(0,0,0,0.01)', 'rgba(0,0,0,0.03)'] } },
        splitLine: { lineStyle: { color: rule } },
        axisLine: { lineStyle: { color: rule } }
      },
      series: [
        {
          type: 'radar',
          symbolSize: 4,
          lineStyle: { width: 2 },
          areaStyle: { opacity: 0.08 },
          data: [
            { value: [8, 8, 6, 7, 7, 9], name: 'Dify / 编排平台' },
            { value: [7, 7, 9, 9, 5, 8], name: 'RAG' },
            { value: [6, 6, 8, 7, 4, 6], name: '意图识别' },
            { value: [5, 5, 8, 8, 6, 7], name: '信息抽取' },
            { value: [7, 9, 8, 8, 8, 8], name: '多模态大模型' }
          ]
        }
      ]
    });
    window.addEventListener('resize', function () { radar.resize(); });
  }
})();
