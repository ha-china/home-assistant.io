---
title: "循环与条件"
description: "在模板中使用 if、for 和 set 进行判断并重复执行工作。"
related:
  - docs: /template-functions/namespace/
    title: "`namespace` 函数"
  - docs: /template-functions/range/
    title: "`range` 函数"
  - docs: /template-functions/iif/
    title: "`iif` 函数"
  - docs: /docs/templating/patterns/
    title: 常见模板模式
  - docs: /docs/templating/syntax/
    title: 模板语法
---

到目前为止，我们看到的模板都很简单直接：读取一个值、显示它，或者做一点小计算。但一旦你的模板需要做出判断（“外面冷吗？”）或者遍历一组东西（“显示所有打开的灯”），你就需要更多的工具。

这就是本页要讲的内容。我们将介绍两个相互配合、能让模板功能强大得多的概念：

- **条件（condition）** 是一个只有“是”或“否”两种答案的问题，它决定接下来发生什么。“前门开着吗？”“温度低于零度吗？”
- **循环（loop）** 是对列表中的每一项都执行一次相同操作的方法。“对于房子里的每一盏灯，显示它的名称和状态。”

两者都位于 `{% ... %}` 标记之内，因为它们执行逻辑，但本身不会向输出添加任何内容。如果你曾经写过购物清单（“如果没有牛奶了，就把它加到清单里”）或者照着菜谱做菜（“对每个洋葱，切成细末”），这两种概念都会让你感到熟悉。

## 使用 if 的条件语句

`if` 语句只有在其条件为真时才会运行其中的文本。当条件为假时，这些文本会被跳过。

{% example %}
template: |
  {% if is_state('sun.sun', 'above_horizon') %}
    The sun is up.
  {% else %}
    The sun is down.
  {% endif %}
output: "The sun is up."
{% endexample %}

把它读出来：“如果太阳在地平线之上，显示 'The sun is up'。否则，显示 'The sun is down'。”这正是这个模板所做的事情。

每个 `if` 都必须用 `{% endif %}` 关闭。`{% else %}` 部分是可选的，但通常很有用。

### 使用 elif 实现多条路径

当结果不止两种时，可以使用 `{% elif %}`（“else if”）把多个条件串联起来。Home Assistant 会按顺序检查它们，并运行第一个为真的分支。

{% example %}
template: |
  {% set temp = states('sensor.outdoor_temperature') | float(0) %}
  {% if temp < 0 %}
    Freezing.
  {% elif temp < 15 %}
    Cold.
  {% elif temp < 25 %}
    Comfortable.
  {% else %}
    Warm.
  {% endif %}
output: "Comfortable."
{% endexample %}

你可以根据需要添加任意多个 `elif` 分支。

### 用于单行代码的内联 if

如果你只需要在两个值之间做选择，可以把 `if` 写在一行上。在 `{{ ... }}` 内部，这通常比写一整个 `if/else` 块更方便。

{% example %}
template: |
  {% set temp = 22 %}
  It is {{ 'warm' if temp > 20 else 'cool' }}.
output: "It is warm."
{% endexample %}

从左到右读：“warm，如果温度超过 20，否则 cool”。就像自然的英语一样。

## 使用 for 的循环语句

`for` 循环会对列表中的每一项重复执行它里面的内容。紧跟在 `for` 后面的单词是你自己起的名字；每次循环运行时，它都保存着当前这一项。

{% example %}
template: |
  {% for light in states.light %}
    {{ light.name }}: {{ light.state }}
  {% endfor %}
output: |
  Kitchen: on
  Living Room: off
  Bedroom: off
{% endexample %}

用通俗的话说：“对于灯列表中的每一盏灯，显示它的名称和状态”。名称 `light` 只是一个标签；你可以把它叫做 `x`、`item` 或 `thingy`，它照样能工作。

每个 `for` 都必须用 `{% endfor %}` 关闭。

### 在 for 中使用 if 进行过滤

你可以在 `for` 循环末尾加上 `if`，让它跳过不满足条件的项：

{% example %}
template: |
  Lights that are on:
  {% for light in states.light if light.state == 'on' %}
    - {{ light.name }}
  {% endfor %}
output: |
  Lights that are on:
    - Kitchen
    - Hallway
{% endexample %}

这可以读作：“对于灯列表中的每一盏灯，如果它的状态是 'on'，就显示一个带名称的列表项”。不匹配的项会被跳过。

### 了解当前进度：loop 变量

在循环内部，模板会提供一个名为 `loop` 的特殊变量，告诉你当前进行到哪里了。以下是你最常用到的字段：

- `loop.first`：第一次循环时为 `True`，否则为 `False`。
- `loop.last`：最后一次循环时为 `True`。
- `loop.index`：当前位置，从 1 开始。
- `loop.index0`：当前位置，从 0 开始（如果你有编程经验会很顺手）。
- `loop.length`：列表项的总数。

当你想把列表格式化得整齐一些时，“最后一项”的判断就很有用：

{% example %}
template: |
  {% for person in states.person %}
    {{ loop.index }}. {{ person.name }}{% if not loop.last %},{% endif %}
  {% endfor %}
output: |
  1. Frenck,
  2. Paulus,
  3. Zack
{% endexample %}

逗号会加在除最后一项之外的每一项后面。

## 使用 set 的变量

模板可能会变得很长，而把同样的内容写两遍会让它更难阅读。`set` 允许你给一个值起个名字，以便重复使用。

{% example %}
template: |
  {% set temp = states('sensor.outdoor_temperature') | float(0) %}
  {% set unit = state_attr('sensor.outdoor_temperature',
                            'unit_of_measurement') %}
  It is {{ temp | round(1) }} {{ unit }} outside.
output: "It is 22.5 °C outside."
{% endexample %}

现在 `temp` 和 `unit` 可以在模板的任何地方使用。如果传感器的名称变了，你只需要更新一处。

### 一个常见的坑：变量与循环

这里有一个几乎每个人都会至少踩一次的坑。在循环内部修改的变量，在循环结束后不会保留下来。

{% example %}
template: |
  {% set count = 0 %}
  {% for light in states.light if light.state == 'on' %}
    {% set count = count + 1 %}
  {% endfor %}
  {{ count }}
output: "0"
{% endexample %}

你可能以为 `count` 最后会是 3（或者有多少盏灯开着就是多少），但事实并非如此。循环内部的 `set count = count + 1` 每次都会创建一个全新的 `count`，它只存在于那一次循环迭代中。外层的 `count` 从未改变。

解决办法是使用 [`namespace`](/home-assistant/template-functions/namespace/)。可以把命名空间想象成一个存放值的小盒子。对盒子内部内容的修改会保留下来，因为你更新的是盒子本身，而不是替换它。

{% example %}
template: |
  {% set ns = namespace(count=0) %}
  {% for light in states.light if light.state == 'on' %}
    {% set ns.count = ns.count + 1 %}
  {% endfor %}
  {{ ns.count }}
output: "3"
{% endexample %}

第一次看到会觉得奇怪，但很快就会习惯。每当需要在循环内部计数或累积结果时，就使用 [`namespace`](/home-assistant/template-functions/namespace/)。

## 提前跳出循环

有时你希望循环在到达列表末尾之前就停止。Home Assistant 为此提供了两个额外的语句：

- `{% break %}` 立即停止循环。
- `{% continue %}` 跳过当前项，直接处理下一项。

{% example %}
template: |
  {# Show the first three lights that are on #}
  {% set ns = namespace(shown=0) %}
  {% for light in states.light %}
    {% if light.state != 'on' %}
      {% continue %}
    {% endif %}
    {% if ns.shown >= 3 %}
      {% break %}
    {% endif %}
    {{ light.name }}
    {% set ns.shown = ns.shown + 1 %}
  {% endfor %}
output: |
  Kitchen
  Hallway
  Desk
{% endexample %}

这个例子会跳过关闭的灯（使用 `continue`），并在显示三盏之后完全停止（使用 `break`）。

## do 语句

你可能会在其他 Jinja 文档中看到 `{% do %}`。它运行一个表达式但不输出任何内容，在原生 Jinja 中，它常用于像 `{% do items.append(value) %}` 这样修改列表的操作。

Home Assistant 的模板环境是沙箱化的。出于安全考虑，像 `.append()`、`.pop()` 和 `.update()` 这类修改（mutation）方法是被禁止的，因此在 Home Assistant 模板中很少需要用到 `{% do %}`。要在循环迭代之间累积列表或计数器，请改用带 `{% set %}` 的 [`namespace`](/home-assistant/template-functions/namespace/)。

## 下一步

- 有关可在 `if` 条件中使用的过滤器和测试的完整列表，请参阅[模板函数参考](/home-assistant/template-functions/)。
- 常见的计数和聚合模式请查看[常见模板模式](/home-assistant/docs/templating/patterns/)页面。
- 在 YAML 中使用这些语句时，请随时参考 [YAML 中的模板](/home-assistant/docs/templating/yaml/)页面以了解引号规则。
