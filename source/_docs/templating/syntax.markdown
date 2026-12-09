---
title: "模板语法"
description: "模板的构成要素，用通俗的语言解释。"
related:
  - docs: /docs/templating/loops-and-conditions/
    title: 循环与条件
  - docs: /docs/templating/types/
    title: 类型与转换
  - docs: /docs/templating/yaml/
    title: YAML 中的模板
  - docs: /template-functions/
    title: 模板函数参考
  - docs: /template-functions/float/
    title: "`float` 过滤器"
  - docs: /template-functions/default/
    title: "`default` 过滤器"
---

模板由一些随处可见的基本构件组成。见过几次之后，你就能一眼认出它们，模板也就不再像天书了。本页将逐一介绍这些构件。

不要试图一次记住所有内容。先通读一遍，在[模板编辑器](/home-assistant/docs/templating/debugging/#the-template-editor)中实验时保持本页打开，需要复习时再回来。说实话，大多数人就是这样学会的。

## 代码写在标记之内

当 Home Assistant 读取模板时，普通文本会原样返回给你。但当它看到某些标记时，就知道标记之间的文本是需要计算的代码。这些标记被称为**分隔符**（delimiter，一个花哨的说法，就是“标示某物从哪里开始、到哪里结束的东西”）。

模板有三种分隔符。你大多数时候会用到第一种：

- `{{ ... }}` 表示“计算这个并把结果显示给我”。
- `{% ... %}` 表示“执行这段逻辑，但不要直接向输出添加任何内容”。
- `{# ... #}` 表示“这是给我自己看的备注，忽略它”。

下面是三者协同工作的例子：

{% example %}
template: |
  {# Say hello to whoever is home #}
  Hello, {{ states('person.frenck') }}.
  {% if is_state('sun.sun', 'below_horizon') %}
  It is dark outside.
  {% endif %}
output: |
  Hello, home.
  It is dark outside.
{% endexample %}

注意发生了什么：

- 注释（`{# ... #}`）从输出中被移除了。
- `{{ states('person.frenck') }}` 被替换为该 person 实体的当前状态。
- `{% if ... %}` 决定是否包含“It is dark outside.”这一行。

这就是全部诀窍。本页其余内容都是关于这些标记内可以放什么的细节。

## 表达式：任何能产生值的东西

当你写 `{{ ... }}` 时，里面的内容被称为**表达式**（expression）。表达式就是“能被转换为一个值的东西”。这个值可以是数字、一段文本、一个列表，或其他任何东西。

以下都是有效的表达式：

- 文本：`'hello'` 或 `"hello"`（两种引号都可以）。
- 数字：`42`、`3.14`。
- 真与假：`true`、`false`。
- 什么都没有：`none`。
- 一个列表：`[1, 2, 3]` 或 `['kitchen', 'bedroom']`。
- 一个计算：`10 + 5`。
- 一次函数调用：`states('sensor.temperature')` 或 `now()`。
- 你之前定义的变量（详见[循环与条件](/home-assistant/docs/templating/loops-and-conditions/)）。

当一个值内部还有组成部分时（比如带有属性的状态），可以用点号或方括号来访问它们：

{% example %}
template: |
  Temperature: {{ states.sensor.outdoor.state }}
  Friendly name: {{ states.sensor.outdoor.attributes.friendly_name }}
  Same thing: {{ states.sensor.outdoor.attributes['friendly_name'] }}
output: |
  Temperature: 22.5
  Friendly name: Outdoor temperature
  Same thing: Outdoor temperature
{% endexample %}

点号看起来更简洁。当名称中含有空格或其他点号无法处理的字符时，就需要方括号。最常见的情形是实体 ID（entity ID）以数字开头，比如 `device_tracker.2008_gmc`。写 `states.device_tracker.2008_gmc` 会失败，因为名称不能以数字开头，所以应改用 `states.device_tracker['2008_gmc']`。

## 运算符：对值进行操作

**运算符**（operator）是组合或比较值的符号。你在学校的算术课上学过它们，它们在这里的用法完全相同。

### 数学运算

{% example %}
template: |
  Addition:         {{ 10 + 5 }}
  Subtraction:      {{ 10 - 5 }}
  Multiplication:   {{ 10 * 5 }}
  Division:         {{ 10 / 3 }}
  Integer division: {{ 10 // 3 }}
  Remainder:        {{ 10 % 3 }}
  Power:            {{ 10 ** 2 }}
output: |
  Addition:         15
  Subtraction:      5
  Multiplication:   50
  Division:         3.3333333333333335
  Integer division: 3
  Remainder:        1
  Power:            100
{% endexample %}

后三种不太常用。`//` 是舍弃小数部分的除法（所以 `10 // 3` 是 `3`，而不是 `3.33`）。`%` 给出除法之后的余数。`**` 计算一个数的幂。

### 比较

比较运算符询问“这个值与那个值是什么关系？”。它们总是以 `True` 或 `False` 回答。

{% example %}
template: |
  Equal:              {{ 10 == 10 }}
  Not equal:          {{ 10 != 5 }}
  Greater than:       {{ 10 > 5 }}
  Less than or equal: {{ 5 <= 5 }}
output: |
  Equal:              True
  Not equal:          True
  Greater than:       True
  Less than or equal: True
{% endexample %}

注意 `==` 中的双等号。单个 `=` 用于赋值（给一个值起名字），而 `==` 是“这两个相同吗？”的提问。

### 逻辑

逻辑运算符把多个真/假答案组合成一个。`and` 要求两者都为真。`or` 要求至少一个为真。`not` 会翻转答案。`in` 检查某个东西是否在一个列表或一段文本之内。

{% example %}
template: |
  Both true:    {{ true and false }}
  Either true:  {{ true or false }}
  Flipped:      {{ not false }}
  Contains:     {{ 'bedroom' in 'bedroom light' }}
output: |
  Both true:    False
  Either true:  True
  Flipped:      True
  Contains:     True
{% endexample %}

## 过滤器：改变一个值

**过滤器**（filter）接收一个值并将其转换为新的东西。过滤器使用 `|` 符号（称为管道符）。管道指向过滤器，就像把值递交给它。

你可以从左到右大声读出一条过滤器链：“取 `hello`，把它变成大写”或“取这些数字，排序，然后用逗号连接”。

{% example %}
template: |
  Upper case: {{ 'hello' | upper }}
  Rounded:    {{ 3.14159 | round(2) }}
  Chained:    {{ [3, 1, 2] | sort | join(', ') }}
output: |
  Upper case: HELLO
  Rounded:    3.14
  Chained:    1, 2, 3
{% endexample %}

Home Assistant 有几十个过滤器，用于类型转换、文本格式化、数字计算以及处理列表。[模板函数参考](/home-assistant/template-functions/)列出了所有过滤器，每个都附有示例。

### 许多过滤器同时也是函数

Home Assistant 的很多模板函数既可以作为过滤器（配合 `|`）使用，也可以作为普通函数调用。以下两种写法完全等价：

{% example %}
template: |
  As a function: {{ float(states('sensor.outdoor_temperature')) }}
  As a filter:   {{ states('sensor.outdoor_temperature') | float }}
output: |
  As a function: 22.5
  As a filter:   22.5
{% endexample %}

当你把多个步骤串联起来时，过滤器形式读起来更自然。当你需要显式的回退值时，函数形式可能更清晰：`float(value, 0)` 与 `value | float(0)`。在每种情况下选用你觉得更易读的写法即可。每个函数的参考页面都会注明它支持哪些形式。

### 注意：过滤器先于数学运算执行

这里有一个几乎人人都会踩一次的坑。`|` 符号的结合优先级高于 `+`、`-`、`*`、`/` 以及所有其他数学运算符。这意味着下面这个模板并不会像看起来那样工作：

{% example %}
template: |
  {{ 10 / 3 | round(2) }}
output: "3.3333333333333335"
{% endexample %}

你可能把它读作“十除以三，四舍五入到两位小数”，结果应该是 `3.33`。但由于过滤器优先执行，它实际上按“十除以（四舍五入到两位小数的三）”来运行，即 `10 / 3.0 = 3.3333333333333335`。

当过滤器显著改变值时，这个坑的影响最大。拿不准时，加上括号，让你想要的顺序一目了然：

{% example %}
template: |
  With parentheses:    {{ (10 / 3) | round(2) }}
  Without parentheses: {{ 10 / 3 | round(2) }}
output: |
  With parentheses:    3.33
  Without parentheses: 3.3333333333333335
{% endexample %}

在“无括号”版本中，`3 | round(2)` 先执行（对 `3` 四舍五入还是 `3`），然后 `10 / 3` 照常相除。四舍五入没有起任何作用。括号强制 `10 / 3` 先执行，然后再四舍五入。

每当模板看起来没问题却给出意外结果时，就要怀疑运算符优先级，并考虑使用括号。

## 测试：对值提问

**测试**（test）是对一个值提出的“是或否”问题。测试用 `is` 这个词书写，读起来很自然。

{% example %}
template: |
  Is a number:  {{ 42 is number }}
  Is text:      {{ 'hello' is string }}
  Is even:      {{ 6 is even }}
  Is in a list: {{ 3 is in [1, 2, 3] }}
output: |
  Is a number:  True
  Is text:      True
  Is even:      True
  Is in a list: True
{% endexample %}

要问相反的问题，写 `is not`：

{% example %}
template: |
  {{ 42 is not number }}
output: "False"
{% endexample %}

测试在 [`if` 语句](/home-assistant/docs/templating/loops-and-conditions/#conditions-with-if)中最有用，在那里你需要根据值的类型做出不同的反应。

## 空白：修剪多余的空格

模板会保留你写的每一个空格和换行。这包括 `{% if %}` 和 `{% set %}` 标签周围的换行。对于通知来说这通常没问题，但当你需要干净的输出（比如传感器的值）时，这些多余的空格就成了问题。

### 问题所在

{% example %}
template: |
  {% set temp = 22 %}
  {% if temp > 20 %}
  Warm
  {% else %}
  Cool
  {% endif %}
  outside.
output: |
  Warm

  outside.
{% endexample %}

输出中“Warm”和“outside.”之间有一个空行。每个 `{% %}` 标签占据一行，即使标签本身不产生任何可见内容，那一行的换行符也会留在输出中。Home Assistant 会移除每个结果开头和结尾的空白，所以只有中间的空行保留了下来。

### 修剪的作用

在标签标记内加一个 `-`，会移除该侧的所有空白（空格、制表符和换行符），直到下一个非空白字符。

- `{% ... %}` 不修剪任何内容（默认）。
- `{%- ... %}` 修剪左侧：标签之前的所有内容。
- `{% ... -%}` 修剪右侧：标签之后的所有内容。
- `{%- ... -%}` 两侧都修剪。

表达式同样适用：`{{- ... }}`、`{{ ... -}}`、`{{- ... -}}`。

### 修剪一侧

修剪右侧（`-%}`）会移除标签之后的换行符。这是最常见的形式，因为空行来自每个标签后面的换行符：

{% example %}
template: |
  {% set temp = 22 -%}
  {% if temp > 20 -%}
  Warm
  {% else -%}
  Cool
  {% endif -%}
  outside.
output: |
  Warm
  outside.
{% endexample %}

每个标签上的 `-%}` 会吃掉它后面的换行符，于是标签和它后面的内容就落在同一行上。“Warm”和“outside.”各占一行，这就是干净的输出。

修剪左侧（`{%-`）会移除标签之前的空白。这会把标签拉向它前面的内容：

{% example %}
template: |
  The door is
  {%- if true %} open{% endif %}.
output: "The door is open."
{% endexample %}

`if` 标签上的 `{%-` 吃掉了它前面的换行符和空格，所以“is”和“open”无缝连接。如果没有 `-`，“is”和“open”之间就会有一个换行。

### 两侧都修剪

当每个标签都两侧修剪时，输出会变得尽可能紧凑：

{% example %}
template: |
  {%- set temp = 22 -%}
  {%- if temp > 20 -%}
  Warm
  {%- else -%}
  Cool
  {%- endif -%}
output: "Warm"
{% endexample %}

所有内容都折叠到一行。每个标签上的 `{%- ... -%}` 移除了周围的所有空白。

### 混合使用修剪与不修剪

你不必对每个标签都修剪。根据期望的输出效果来选择：

{% example %}
template: |
  {%- set temp = 22 -%}
  {%- set humidity = 65 -%}
  Temperature: {{ temp }}°C
  Humidity: {{ humidity }}%
output: |
  Temperature: 22°C
  Humidity: 65%
{% endexample %}

`{%- set ... -%}` 标签被完全修剪（它们是设置，不是输出）。`{{ }}` 表达式没有被修剪，因为我们希望每个读数各占一行。

### 表达式也能修剪

`-` 在 `{{ }}` 中的用法相同：

{% example %}
template: |
  Status:
  {{- ' OK' if true else ' Error' }}
output: "Status: OK"
{% endexample %}

`{{-` 吃掉了“Status:”与表达式之间的换行符，所以结果是一行。“OK”之前的空格在字符串内部，所以它保留了下来。

### 何时修剪

- **通知与消息**：通常无需修剪。多余的空行无害，还能提高可读性。
- **传感器值**：要积极修剪。模板传感器的状态应该是像 `22.5` 这样的干净值，而不是带有额外空白的 `  22.5\n`。
- **在单行上构建值**：对每个 `set`、`if` 和 `endif` 标签两侧都修剪。
- **多行输出**：修剪 `set` 和逻辑标签，但保持输出表达式不修剪，让每个结果各占一行。

## 综合运用

大多数实际模板会混合使用这些构件。下面是一个你可能在自动化中看到的例子：

{% example %}
template: |
  {% set temp = states('sensor.outdoor_temperature') | float(0) %}
  It is {{ temp | round(1) }}°C outside,
  which is {{ 'warm' if temp > 20 else 'cool' }}.
output: "It is 22.5°C outside, which is warm."
{% endexample %}

让我们逐段解读：

1. **`{% set temp = ... | float(0) %}`** 读取室外温度，将其转换为数字（以 `0` 作为传感器离线时的回退值），并把结果存储在名为 `temp` 的变量中。
2. **`{{ temp | round(1) }}`** 显示该数字四舍五入到一位小数的结果。
3. **`{{ 'warm' if temp > 20 else 'cool' }}`** 在两个词之间选择。如果 `temp` 大于 20，选择“warm”；否则选择“cool”。

如果觉得信息量很大，接下来请阅读[循环与条件](/home-assistant/docs/templating/loops-and-conditions/)页面。它详细解释了 `set`、`if` 和 `for`。

## 后续步骤

- 了解[循环与条件](/home-assistant/docs/templating/loops-and-conditions/)，让你的模板更智能。
- 要在自动化或脚本中编写模板？请阅读 [YAML 中的模板](/home-assistant/docs/templating/yaml/)了解引号规则。
- 浏览[模板函数参考](/home-assistant/template-functions/)查看过滤器、测试和函数的完整列表。
- 在[模板编辑器](/home-assistant/docs/templating/debugging/#the-template-editor)中尝试本页的每个示例。动手实验是学习最快的方式。
