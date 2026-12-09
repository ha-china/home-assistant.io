---
type: view
title: 面板视图
sidebar_label: Panel
description: "面板视图会在屏幕的整个宽度上显示单张卡片。"
related:
  - docs: /dashboards/masonry/
    title: 瀑布流视图
  - docs: /dashboards/sidebar/
    title: 侧边栏视图
---

面板视图必须恰好包含一张卡片。这张卡片会以全宽渲染。

<p class='img'>
<img src='/home-assistant/images/dashboards/panel_view.png' alt='面板视图的截图'>
面板视图的截图。
</p>

此视图不支持徽章。

此视图适合使用诸如[地图](/home-assistant/dashboards/map/)、[水平堆叠](/home-assistant/dashboards/horizontal-stack/)、[垂直堆叠](/home-assistant/dashboards/vertical-stack/)、[图片元素](/home-assistant/dashboards/picture-elements/)或[图片概览](/home-assistant/dashboards/picture-glance/)等卡片时使用。

{% configuration %}
type:
  required: true
  description: "`panel`"
  type: string
{% endconfiguration %}
