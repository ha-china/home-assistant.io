---
type: view
title: 瀑布流视图
sidebar_label: 瀑布流
description: "默认的面板布局使用瀑布流算法。"
related:
  - docs: /dashboards/panel/
    title: 面板视图
  - docs: /dashboards/sidebar/
    title: 侧边栏视图
---

瀑布流视图根据卡片大小将卡片按列排序。

<p class='img'>
<img src='/home-assistant/images/getting-started/lovelace.png' alt='瀑布流视图的截图'>
瀑布流视图的截图。
</p>

瀑布流根据大小将卡片按列排序，并将下一张卡片放在仪表盘上最小的卡片下方。

<p class='img'>
<img src='/home-assistant/images/dashboards/masonry.png' alt='展示瀑布流如何根据大小排列卡片的图片。'>
瀑布流根据大小排列卡片。
</p>

要对卡片进行分组，您必须使用[水平堆叠](/home-assistant/dashboards/horizontal-stack/)、[垂直堆叠](/home-assistant/dashboards/vertical-stack/)或[网格](/home-assistant/dashboards/grid/)卡片。

{% configuration %}
type:
  required: false
  description: "`masonry`"
  type: string
{% endconfiguration %}
