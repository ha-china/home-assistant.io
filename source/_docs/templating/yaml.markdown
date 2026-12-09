---
title: "YAML 中的模板"
description: "YAML 中的引号规则、多行字符串以及模板的转义。"
related:
  - docs: /docs/templating/syntax/
    title: 模板语法
  - docs: /docs/templating/debugging/
    title: 调试模板
  - docs: /docs/configuration/yaml/
    title: YAML 配置
---

大多数时候，模板都存放在 YAML 文件中。YAML 对引号和多行文本有自己的规则，而这些规则与模板的交互方式会让每个人都至少踩一次坑。本页介绍这些陷阱以及避开它们的模式。

当 YAML 让你吃亏时，不要难过。它会让每个人都吃亏。每当 Home Assistant 拒绝加载你的配置，而错误信息又让人摸不着头脑时，就回到本页来看看。

## 引号规则

单行模板_必须_用引号包裹。单引号（`'`）或双引号（`"`）都可以。

{% example %}
automation: |
  # 正确：模板已加引号
  value_template: "{{ states('sensor.temp') | float > 20 }}"
output: "True (when the sensor reports a value above 20)"
{% endexample %}

如果不加引号，YAML 会尝试将 `{{` 解析为流式映射（flow-style mapping）的开始并失败。这种情况下得到的错误信息可能令人困惑，所以如果有东西拒绝加载，请先检查你的引号。

单引号和双引号的效果相同，除了反斜杠（`\`）。在双引号内，YAML 会将反斜杠读取为转义序列的开始，例如 `\n` 表示换行。而一个不构成已知转义序列的反斜杠，比如正则表达式中的 `\d`，会导致你的配置无法加载。在单引号内，反斜杠是普通字符。如果你的模板中包含反斜杠，请用单引号包裹它并在模板内部使用双引号，或者使用[多行模板](#multi-line-templates)。

## 模板内部的引号

如果模板本身包含引号，请用另一种引号来包裹它，以避免冲突。

{% example %}
automation: |
  # 模板包含单引号，所以用双引号包裹
  value_template: "{{ is_state('light.kitchen', 'on') }}"

  # 模板包含双引号，所以用单引号包裹
  value_template: '{{ states["sensor.temp"] }}'
output: "Both templates evaluate correctly without quote conflicts"
{% endexample %}

如果你需要在同一个模板中同时使用两种引号，请改用多行字符串（见下文）。

## 多行模板

当模板超过一行时，加引号会变得很痛苦。YAML 提供了两种无需引号即可跨多行书写文本的样式：`>` 样式和 `|` 样式。请根据你希望输出呈现的样子来选择。

**`>` 样式（折叠，folded）** 会将你的各行重新合并为一行，行与行之间用一个空格分隔。当你的模板实际上是一段长代码，只是为了让页面显示美观而拆分成多行时，请使用这种样式。

{% example %}
automation: |
  value_template: >
    {{
      states('sensor.temp') | float(0) > 20
      and states('sensor.humidity') | float(0) < 60
    }}
output: "True (when both conditions are true)"
{% endexample %}

**`|` 样式（字面，literal）** 会完全保留你书写的每一个换行符。当你的模板输出需要保留换行符时，比如多行的通知消息，请使用这种样式。

{% example %}
automation: |
  message: |
    Today's summary:
    Temperature: {{ states('sensor.temp') }}°C
    Humidity: {{ states('sensor.humidity') }}%
output: |
  Today's summary:
  Temperature: 22.5°C
  Humidity: 54%
{% endexample %}

### `>-` 和 `|-` 变体

末尾的 `-` 会去除 YAML 文本末尾的换行符。你会经常看到它在 `value_template` 中使用。对于模板的结果来说，这没有任何影响：Home Assistant 无论如何都会去除每个结果开头和结尾的空白字符。

{% example %}
automation: |
  value_template: >-
    {% if states('sensor.outdoor_temp') | float(0) < 0 %}
      freezing
    {% else %}
      not freezing
    {% endif %}
output: "not freezing"
{% endexample %}

## 多行块内部的缩进

在 `|` 或 `>` 块内部，YAML 会根据第一个非空行来确定缩进。之后的每一行都必须至少缩进到同样的程度。如果你混用了不同的缩进，YAML 会在缩进较少的那一行截断该块，其余部分会被 YAML 视为一个新的键。

{% example %}
automation: |
  # 错误：第二行的缩进比第一行少
  message: |
          Status Report
    Temperature: 22
{% endexample %}

{% example %}
automation: |
  # 正确：所有行共享相同的基础缩进
  message: |
    Status Report
    Temperature: 22
output: |
  Status Report
  Temperature: 22
{% endexample %}

如果你需要在特定行上使用更多缩进（例如居中的文本），请通过模板本身来实现，而不是使用额外的 YAML 缩进。

## 常见错误

- **单行模板未加引号**。YAML 会对 `{{` 报错。请加上引号。
- **以引号开头却忘记闭合**。这是长模板中常见的失误。拿不准时，请改用 `>-` 多行块。
- **在需要保留换行符时使用了 `>`**。输出会变成一整行。请改用 `|`。
- **在 `|` 或 `>` 块内部缩进不一致**。YAML 会在缩进最少的地方截断该块。

当模板无法正常工作时，[调试模板](/home-assistant/docs/templating/debugging/)页面会逐步讲解如何缩小问题范围。

## 后续步骤

- 关于这门语言本身的核心内容，请参阅[模板语法](/home-assistant/docs/templating/syntax/)。
- 当模板行为异常时，[调试模板](/home-assistant/docs/templating/debugging/)页面会逐步讲解排查过程。
- 关于可以直接改编的现成示例，请参阅[常见模板模式](/home-assistant/docs/templating/patterns/)。

{% include template_functions/stuck.md %}
