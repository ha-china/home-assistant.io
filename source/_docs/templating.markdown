---
title: "模板"
description: "了解如何使用模板让 Home Assistant 适应你的需求。"
---

模板是一小段代码，你可以在 Home Assistant 需要为你推断某些事情的任何地方使用它。与其输入固定的消息或值，不如编写一条小指令，它会读取你的数据并生成正确的结果。

例如，与其使用一条总是显示“有人在家”的通知，模板可以根据实际情况显示“Frenck 在家”或“没人在家，他们去健身房了”。

## 快速示例

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_device
  data:
    message: >
      {% if is_state('device_tracker.frenck', 'home') %}
        Frenck is home.
      {% else %}
        Frenck is at {{ states('device_tracker.frenck') }}.
      {% endif %}
output: "Frenck is at gym."
{% endexample %}

`{%`、`%}` 之间以及 `{{`、`}}` 之间的文本就是模板。当动作运行时，Home Assistant 会将其替换为正确的消息。

## 学习指南

如果你是 Home Assistant 模板的新手，请从这里开始。以下页面将逐步引导你了解相关概念。

<div class="grid">
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/introduction/"><h3 class="no_toc">{% icon "mdi:rocket-launch" %} 简介</h3><p>什么是模板，以及为什么要使用模板。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/where-to-use/"><h3 class="no_toc">{% icon "mdi:map-marker-radius" %} 在哪里使用模板</h3><p>Home Assistant 中会用到模板的地方。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/syntax/"><h3 class="no_toc">{% icon "mdi:code-braces" %} 模板语法</h3><p>用通俗易懂的语言解释每个模板的构建模块。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/loops-and-conditions/"><h3 class="no_toc">{% icon "mdi:sync" %} 循环和条件</h3><p>使用 <code>if</code>、<code>for</code> 等进行决策和重复工作。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/yaml/"><h3 class="no_toc">{% icon "mdi:file-code-outline" %} YAML 中的模板</h3><p>引号、多行字符串以及其他 YAML 的注意事项。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/states/"><h3 class="no_toc">{% icon "mdi:toggle-switch" %} 使用状态</h3><p>读取状态、属性和实体信息。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/types/"><h3 class="no_toc">{% icon "mdi:swap-horizontal" %} 类型和转换</h3><p>理解数据类型以及如何在它们之间进行转换。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/dates-and-times/"><h3 class="no_toc">{% icon "mdi:clock-outline" %} 日期和时间</h3><p>对日期和时间进行格式化、比较和计算。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/python-methods/"><h3 class="no_toc">{% icon "mdi:language-python" %} Python 方法</h3><p>模板中可用的 Python 方法速查表。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/patterns/"><h3 class="no_toc">{% icon "mdi:book-open-page-variant" %} 常见模式</h3><p>针对你实际想做的事情的实用方案。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/debugging/"><h3 class="no_toc">{% icon "mdi:bug-outline" %} 调试模板</h3><p>使用模板编辑器修复错误。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/errors/"><h3 class="no_toc">{% icon "mdi:alert-circle-outline" %} 模板错误排查</h3><p>每个错误的含义以及如何修复。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/custom-templates/"><h3 class="no_toc">{% icon "mdi:puzzle-outline" %} 自定义模板和宏</h3><p>在整个配置中共享模板。</p></a></div></div>
</div>

## 教程

两个分步教程，展示模板的实际应用。

<div class="grid">
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/tutorial-battery-alerts/"><h3 class="no_toc">{% icon "mdi:battery-alert" %} 低电量提醒</h3><p>构建一个每日通知，列出电量较低的设备。</p></a></div></div>
  <div class="grid__item six-twelfths lap-one-whole palm-one-whole"><div class="card"><a href="/home-assistant/docs/templating/tutorial-average-temperature/"><h3 class="no_toc">{% icon "mdi:thermometer" %} 家中平均温度</h3><p>创建一个模板传感器，计算所有温度传感器的平均值。</p></a></div></div>
</div>

## 参考

Home Assistant 提供了数百个用于处理数据的模板函数、过滤器和测试。每个都有独立的页面，包含说明和示例。

- [模板函数参考](/home-assistant/template-functions/)。按类别浏览所有函数、过滤器和测试。
