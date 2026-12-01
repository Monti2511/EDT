// Start-up. Loaded last, after every other script.
new ResizeObserver(() => renderChart()).observe($('chart'));
applyStatic();
drawDetail();
renderChart();
drawList();
drawTree();
