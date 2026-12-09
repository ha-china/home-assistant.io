---
title: "模板简介"
description: "了解什么是模板、什么时候需要模板，以及它们为什么在 Home Assistant 中很有用。"
related:
  - docs: /docs/templating/where-to-use/
    title: 在哪里使用模板
  - docs: /docs/templating/syntax/
    title: 模板语法
  - docs: /template-functions/
    title: 模板函数参考
---

当你想要一条内容为“客厅现在是 22°C”而不是固定文字的通知，或者一个只在打开的门超过三扇时才触发的自动化（automation）时，你就需要编写模板。

模板是一小段代码，Home Assistant 会在每次需要某个值时运行它。你不用写死一段文字或一个固定数字，而是编写指令，说明这个值应该如何根据你家中当前的数据计算得出。

Home Assistant 的模板功能由 [Jinja2](https://jinja.palletsprojects.com/) 驱动，这是 Python 世界中广泛使用的模板引擎。这意味着你可以在网上搜索 Jinja2 的示例，其中大部分内容在 Home Assistant 中同样适用。我们还在其之上添加了许多自己的函数，用于读取状态、查找实体（entity）、操作区域（area）等智能家居特有的任务。

因为模板是代码，所以这是 Home Assistant 中偏技术的一个角落。可以把它看作一种轻量级的编程。你需要编写一些小的计算，学习如何同时处理文本和数字，有时还会遇到令人费解的错误信息。别担心，遇到这种情况时，[调试模板](/home-assistant/docs/templating/debugging/)页面会帮到你。

## 你可能并不需要模板

Home Assistant 的设计目标是通过其界面来使用。你可以配置 {% term devices %}、构建 {% term automations %}、创建仪表盘，并管理整个智能家居，而完全无需查看配置文件或编写任何代码。{% term automation %} 编辑器足够强大，几乎可以应对所有现实场景，并且每次发布都在不断改进。

所以，在你在这页上投入任何时间之前：使用 Home Assistant _并不_需要模板。如果可视化编辑器能满足你的需求，那就大功告成了。可以心安理得地跳过本节。

模板适用于你想超越界面本身能力的情况。你可能会在以下场景用到它：

- 你希望通知内容是动态的，比如“客厅是 22°C，地下室是 14°C”，使用传感器的实时数值。
- 你需要一个依赖于跨多个实体计算的条件，例如“只有在打开的门超过三扇时才运行”。
- 你正在创建[模板实体](/home-assistant/integrations/template/)，即一个由其他实体计算得出数值的 {% term sensor %}。
- 你正在处理来自 REST API、MQTT 主题或命令行输出的原始数据，需要将其重塑为 Home Assistant 可以使用的形式。

如果这些听起来确实是你遇到的问题，请继续阅读。如果不是，请收藏本页，需要时再回来。

## 一个示例

假设你想让手机在你到家时告诉你温度。普通通知只能说出一种内容：

```text
It is warm outside.
```

使用模板，你可以包含来自室外传感器的实际温度：

{% example %}
template: |
  It is {{ states('sensor.outdoor_temperature') }}°C outside.
{% endexample %}

每次发送通知时，Home Assistant 都会把 `{{` 和 `}}` 之间的部分替换为当前值。你可能会得到：

{% example %}
output: "It is 22.5°C outside."
{% endexample %}

当天晚些时候，天气变凉时，同一个模板会生成：

{% example %}
output: "It is 14.8°C outside."
{% endexample %}

## 模板能做什么

掌握了基础知识后，模板可以帮你：

- **读取家中数据**。获取任意 {% term entity %} 的状态、其属性，或有关 {% term devices %}、{% term areas %} 和 {% term floors %} 的信息。
- **做出决策**。有人在家时显示一条消息，没人在家时显示另一条。只有在多个条件同时满足时才触发自动化。
- **进行计算**。对多个传感器的数值求平均、转换单位、统计有多少盏灯开着，或按你想要的方式格式化数字。
- **组织文本**。将原始数值转换为友好的句子、列表或类似表格的摘要，用于通知和仪表盘。
- **处理传入数据**。解析来自 Web API 的 JSON、清理杂乱的传感器读数，或只提取你需要的部分。

## 模板的写法

每个模板都是普通文本与特殊标记内的小段代码的组合：

- `{{ ... }}` 计算某个值并将结果插入输出中。
- `{% ... %}` 运行 [`if` 和 `for`](/home-assistant/docs/templating/loops-and-conditions/) 等逻辑，但不会添加到输出中。
- `{# ... #}` 是给你自己看的备注，不会出现在任何地方。

[模板语法](/home-assistant/docs/templating/syntax/)页面详细解释了这些标记。

## 亲自尝试

Home Assistant 内置了一个**模板编辑器**，可以在你输入时实时显示模板的结果。这是进行实验最快的方式。

从 {% my tools_template title="**Settings** > **Tools** > **Template**" %} 打开它。试着粘贴以下内容：

{% example %}
template: |
  It is {{ now().strftime("%A") }}, and the time is {{
    now().strftime("%H:%M") }}.
output: "It is Saturday, and the time is 14:32."
{% endexample %}

你应该会看到一句包含当前星期几和时间的话。修改引号内的内容来尝试不同的格式，并观察结果随着你的输入实时更新。

## 下一步

选择对你最有用的主题继续：

- 好奇模板会出现在哪里？阅读[在哪里使用模板](/home-assistant/docs/templating/where-to-use/)。
- 想了解基本构建模块？从[模板语法](/home-assistant/docs/templating/syntax/)开始。
- 寻找现成的示例？前往[常见模板模式](/home-assistant/docs/templating/patterns/)。
- 遇到问题？[调试模板](/home-assistant/docs/templating/debugging/)页面可以帮到你。
