---
title: "类型与类型转换"
description: "了解模板中的数据类型以及如何在它们之间进行转换。"
related:
  - docs: /template-functions/float/
    title: "`float` 过滤器"
  - docs: /template-functions/int/
    title: "`int` 过滤器"
  - docs: /template-functions/list/
    title: "`list` 过滤器"
  - docs: /template-functions/typeof/
    title: "`typeof` 函数"
  - docs: /docs/templating/debugging/
    title: 调试模板
---

模板会处理多种类型的值：文本、数字、列表以及其他一些类型。每一种都称为一个**类型**，了解你手上的值是什么类型很重要，因为大多数操作只适用于特定类型。在文本上做数学运算，或者对可迭代对象（iterable）进行计数，在转换之前都会给你带来意想不到的结果。

本页将介绍你会遇到的各种类型、它们之间如何交互，以及何时需要在它们之间进行转换。

## 你会遇到的各种类型

- **文本**（`str` 或 `string`）：一段文本，用单引号或双引号书写。Home Assistant 中每个实体的状态都以文本形式存储。
- **整数**（`int` 或 `integer`）：不带小数点的整数。例如：`0`、`42`、`-7`。
- **浮点数**（`float`）：带小数点的数字。例如：`3.14`、`-0.5`、`22.0`。
- **布尔值**（`bool` 或 `boolean`）：`True` 或 `False`。用于回答是或否的问题。
- **None**（`NoneType` 或 `None`）：值的缺失。当某个东西不存在时返回。
- **列表**（List）：一组有序的值，用方括号书写。例如：`[1, 2, 3]` 或 `['kitchen', 'bedroom']`。也称为数组（array）或序列（sequence）。
- **字典**（`dict`）：一组键/值对，用花括号书写。例如：`{'temp': 22, 'humidity': 54}`。也称为映射（map 或 mapping）。
- **可迭代对象**（Iterable）：可以**一次性**遍历的值序列。也称为生成器（generator）。像 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/) 和 [`selectattr`](/home-assistant/template-functions/selectattr/) 这样的过滤器会返回可迭代对象。在将其转换为列表之前，你无法对它们计数、索引或使用两次。详细内容见[下文](#iterables-look-like-lists-but-are-not)。
- **日期时间**（Datetime）：带有日期、时间和时区的某一时刻。由 `now()` 和状态上的 `last_changed` 属性返回。

## 为什么类型很重要

大多数函数和运算符只适用于特定类型。以下是一些例子：

- 数学运算符（`+`、`-`、`*`、`/`）需要**数字**。对文本使用它们会失败。
- `| count` 或 `| length` 需要**列表**或类似的可计数对象。它不能用于可迭代对象。
- 使用 `<`、`>` 对数字进行比较是正确的，但对文本则是按字母顺序比较（`'6' > '10'` 为 `True`，因为 `'6'` 排在 `'1'` 之后）。
- `in` 运算符可用于列表、文本和字典，但对每种类型的行为都不同。

当模板产生意外结果时，通常首先要检查的就是所涉及值的类型。

## 每个状态都是文本

这是 Home Assistant 模板中最重要的类型事实：**每个实体状态都以文本形式存储**。即使传感器看起来报告的是数字，`states('sensor.temperature')` 返回的也是文本 `'22.5'`，而不是数字 `22.5`。

{% example %}
template: "{{ states('sensor.temperature') | typeof }}"
output: "str"
{% endexample %}

这就是为什么你在模板示例中到处都能看到 `| float(0)` 或 `| int(0)`。在进行数学运算、数值比较或求平均值之前，你必须先把它们转换为数字。

{% example %}
template: |
  {# This looks like math but is text concatenation #}
  {{ states('sensor.a') + states('sensor.b') }}
output: "22.518.5"
{% endexample %}

{% example %}
template: |
  {# This does real math #}
  {{ states('sensor.a') | float(0) + states('sensor.b') | float(0) }}
output: "41.0"
{% endexample %}

## 在类型之间转换

每种类型都有一个对应的过滤器（和函数）来将值转换为该类型：

- [`| float(default)`](/home-assistant/template-functions/float/)：转换为小数。如果值无法转换，则使用默认值。
- [`| int(default)`](/home-assistant/template-functions/int/)：转换为整数。小数部分会被舍弃。
- [`| string`](/home-assistant/template-functions/string/)：将任何内容转换为文本。
- [`| bool(default)`](/home-assistant/template-functions/bool/)：转换为 `True` 或 `False`。
- [`| list`](/home-assistant/template-functions/list/)：将可迭代对象具体化为列表。

[`float`](/home-assistant/template-functions/float/)、[`int`](/home-assistant/template-functions/int/) 和 [`bool`](/home-assistant/template-functions/bool/) 的 `default` 参数是转换失败时使用的后备值（例如，报告 `unavailable` 的传感器）。

{% example %}
template: |
  {{ "3.14" | float(0) }}
  {{ "seven" | float(0) }}
  {{ "42" | int(0) }}
  {{ 3.7 | int }}
  {{ 1 | string }}
  {{ "yes" | bool }}
output: |
  3.14
  0.0
  42
  3
  1
  True
{% endexample %}

**经验法则：**每当你读取一个状态并需要对其进行数学运算时，请加上 `| float(0)` 或 `| int(0)` 并提供合理的后备值。

## 可迭代对象看起来像列表，但不是列表

有些过滤器返回的是可迭代对象而不是列表。可迭代对象是一种惰性序列。当你遍历它时，它会一次给你一个值，但它不是列表。你无法对它计数、索引或使用两次。

Home Assistant 中返回可迭代对象的过滤器有：

- [`map`](/home-assistant/template-functions/map/)
- [`select`](/home-assistant/template-functions/select/)
- [`reject`](/home-assistant/template-functions/reject/)
- [`selectattr`](/home-assistant/template-functions/selectattr/)
- [`rejectattr`](/home-assistant/template-functions/rejectattr/)

如果你尝试直接对可迭代对象计数，会得到一个错误：

{% example %}
template: |
  {# This fails #}
  {{ states.light | selectattr('state', 'eq', 'on') | count }}
output: "Error: object of type 'generator' has no len()"
{% endexample %}

解决方法是先加上 `| list`，将可迭代对象转换为列表：

{% example %}
template: |
  {# This works #}
  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}
output: "3"
{% endexample %}

你会在 Home Assistant 模板中到处看到过滤器链末尾的 `| list`。它不是可有可无的装饰，而是让结果可计数、可排序、可复用的关键步骤。一个好习惯：如果你要将 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 或 [`rejectattr`](/home-assistant/template-functions/rejectattr/) 的结果输入到任何需要列表的地方，请加上 `| list`。

## 从列表和字典中获取元素

集合提供了多种方式来访问其中的元素。

### 从列表中获取

使用 [`first`](/home-assistant/template-functions/first/) 和 [`last`](/home-assistant/template-functions/last/) 过滤器获取首尾元素，或使用带索引的方括号访问特定位置。索引从 `0` 开始，负数从末尾开始计数。

{% example %}
template: |
  {% set rooms = ['kitchen', 'bedroom', 'garage'] %}
  First:    {{ rooms | first }}
  Last:     {{ rooms | last }}
  Index 0:  {{ rooms[0] }}
  Index 1:  {{ rooms[1] }}
  Index -1: {{ rooms[-1] }}
output: |
  First:    kitchen
  Last:     garage
  Index 0:  kitchen
  Index 1:  bedroom
  Index -1: garage
{% endexample %}

### 从字典中获取

字典支持两种读取值的方式：方括号表示法（`data['key']`）和点表示法（`data.key`）。两者通常都可以使用。

{% example %}
template: |
  {% set data = {'temp': 22.5, 'humidity': 54} %}
  Bracket: {{ data['temp'] }}
  Dot:     {{ data.temp }}
output: |
  Bracket: 22.5
  Dot:     22.5
{% endexample %}

**当键名可能与字典方法冲突时，请使用方括号表示法。**如果某个键名为 `values`、`keys`、`items`、`get` 或任何其他内置字典方法，点表示法会返回该方法而不是你的值。这在处理 API 响应时很常见。

{% example %}
template: |
  {% set response = {'status': 'ok', 'values': [1, 2, 3]} %}
  {{ response['values'] }}
output: "[1, 2, 3]"
{% endexample %}

拿不准时，就使用方括号表示法。它总是优先查找字典中的值。

## 检查你拥有的是什么类型

当你不确定某个值是什么类型时，可以使用 [`typeof`](/home-assistant/template-functions/typeof/) 来检查它：

{% example %}
template: |
  {{ 42 | typeof }}
  {{ 3.14 | typeof }}
  {{ "hello" | typeof }}
  {{ [1, 2, 3] | typeof }}
  {{ {"a": 1} | typeof }}
  {{ None | typeof }}
output: |
  int
  float
  str
  list
  dict
  NoneType
{% endexample %}

你得到的名称是 Python 类型名称：`str` 表示文本，`int` 表示整数，`float` 表示小数，`bool` 表示布尔值，`list`、`dict`、`NoneType` 表示 `None`。

## 使用测试来测试类型

测试（test）让你可以在 [`if` 条件](/home-assistant/docs/templating/loops-and-conditions/#conditions-with-if)中检查类型，而无需调用 [`typeof`](/home-assistant/template-functions/typeof/)：

{% example %}
template: |
  {{ 42 is number }}
  {{ "hello" is string }}
  {{ [1, 2, 3] is iterable }}
  {{ {"a": 1} is mapping }}
  {{ None is none }}
  {{ [1, 2, 3] is list }}
  {{ "hello" is iterable }}
  {{ "hello" is list }}
output: |
  True
  True
  True
  True
  True
  True
  True
  False
{% endexample %}

`iterable` 测试对任何可以遍历的内容都为真，包括文本、列表和字典。要检查是否为列表，请使用 `list` 测试。要检查是否为集合（set）或元组（tuple），请使用 `set` 或 `tuple` 测试。

有用的类型测试：`number`、[`string`](/home-assistant/template-functions/string/)、`boolean`、`integer`、[`float`](/home-assistant/template-functions/float/)、`list`、`set`、`tuple`、[`iterable`](/home-assistant/template-functions/iterable/)、[`mapping`](/home-assistant/template-functions/mapping/)、[`none`](/home-assistant/template-functions/none/)、[`defined`](/home-assistant/template-functions/defined/)。完整列表请参阅参考文档中的[比较](/home-assistant/template-functions/#comparison)类别。

## 我的模板返回什么类型？

在模板内部，每个值都有自己的类型。然而，模板的最终结果最初是文本。在大多数情况下，在 Home Assistant 使用结果之前，它会去除开头和结尾的空格和换行符，并将结果转换为它看起来像的类型：

- 整数（如 `42`）会变成整数。带小数点的数字（如 `22.5`）会变成浮点数。
- `True` 和 `False` 会变成布尔值，`None` 会变成 `None`。
- 列表、字典、集合或元组（如 `[1, 2, 3]` 或 `{'temp': 22}`）会变成相应的类型。
- 其他所有内容都保持为文本。

有些结果看起来像数字或布尔值，但保持为文本：

- 带前导零的数字，例如像 `01234` 这样的邮政编码
- 科学计数法表示的数字，例如 `1e5`
- 小写的 `true`、`false` 和 `none`

数字之间带逗号的文本（如 `22, 54`）不会保持为文本。它会变成一个元组，例如 `(22, 54)`。

这就是为什么返回传感器状态的模板可以显示为数字，即使该状态在模板内部是文本。在模板编辑器中，**结果类型**（Result type）会显示此转换后的类型。要检查模板内部某个值的类型，请使用 [`typeof`](#checking-what-type-you-have)。

## 常见的类型错误

- **在没有 `| float(0)` 的情况下对传感器状态进行数学运算**。请务必先转换。
- **将文本与数字进行比较**。`states('sensor.temp') < 20` 是在将文本与数字进行比较。请务必先使用 `| float(0)`。
- **对文本使用 `<` 或 `>`**。文本是按字母顺序比较的，对于数字来说这很少是你想要的结果。
- **在 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`selectattr`](/home-assistant/template-functions/selectattr/)、[`rejectattr`](/home-assistant/template-functions/rejectattr/) 之后忘记 `| list`**。结果是可迭代对象而不是列表，因此 `| count` 和 `| length` 会失败。
- **期望 `None` 或 `unknown` 是数字**。两者都会破坏数学运算。请使用后备值。

## 后续步骤

- 有关实际调试，请参阅[调试模板](/home-assistant/docs/templating/debugging/)。
- 有关处理状态的更多信息，请参阅[处理状态](/home-assistant/docs/templating/states/)。
- 有关使用这些转换的示例，请参阅[常见模板模式](/home-assistant/docs/templating/patterns/)。
