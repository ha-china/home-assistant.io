---
title: "模板中可用的 Python 方法"
description: "模板中可用的常见 Python 字符串、列表和字典方法参考。"
related:
  - docs: /template-functions/
    title: 模板函数参考
  - docs: /template-functions/upper/
    title: "`upper` 过滤器"
  - docs: /template-functions/replace/
    title: "`replace` 过滤器"
  - docs: /template-functions/join/
    title: "`join` 过滤器"
  - docs: /docs/templating/dates-and-times/
    title: 处理日期和时间
---

模板构建在 Python 之上，许多标准 Python 方法都可以使用。调用方式与在 Python 中相同：在值后面加一个点，然后是方法名和括号。这些方法没有列在[模板函数参考](/home-assistant/template-functions/)中，因为它们来自 Python 本身，但它们能解决很多常见任务。

本页是 Home Assistant 模板中最常用方法的速查表。拿不准时，打开 {% my tools_template title="template editor" %} 试一试即可。

## 字符串方法

Home Assistant 存储为文本的一切都支持这些方法。由于实体的状态始终是文本（除非你进行转换），这些方法可以直接作用于 `states()` 的结果。

### split

在分隔符每次出现的位置将一段文本拆分为列表。

{% example %}
template: |
  {{ "light.living_room".split(".") }}
output: "['light', 'living_room']"
{% endexample %}

适用于将实体 ID 拆分为域和名称、拆分逗号分隔的字符串，或从句子中提取单词。

### replace

将一段文本替换为另一段文本。

{% example %}
template: '{{ "light.living_room".replace("_", " ") }}'
output: "light.living room"
{% endexample %}

### lower, upper, title, capitalize

改变一段文本的大小写。

{% example %}
template: |
  Lower:      {{ "Living Room".lower() }}
  Upper:      {{ "Living Room".upper() }}
  Title:      {{ "living room".title() }}
  Capitalize: {{ "living room".capitalize() }}
output: |
  Lower:      living room
  Upper:      LIVING ROOM
  Title:      Living Room
  Capitalize: Living room
{% endexample %}

### strip

移除一段文本开头和结尾的空白字符。

{% example %}
template: "'{{ '  hello world  '.strip() }}'"
output: "'hello world'"
{% endexample %}

### startswith, endswith

检查一段文本是否以另一段文本开头或结尾。

{% example %}
template: |
  {{ "sensor.outdoor_temperature".startswith("sensor.") }}
  {{ "image.jpg".endswith(".jpg") }}
output: |
  True
  True
{% endexample %}

这些方法非常适合按域过滤实体 ID。

### find, index, count

`find` 返回一段文本的位置，未找到时返回 `-1`。`index` 功能相同，但未找到时会抛出错误。`count` 统计它出现的次数。

{% example %}
template: |
  {{ "sensor.outdoor_temperature".find("outdoor") }}
  {{ "hello world hello".count("hello") }}
output: |
  7
  2
{% endexample %}

### join

使用分隔符将列表连接为一段文本。

{% example %}
template: "{{ ', '.join(['apples', 'oranges', 'pears']) }}"
output: "apples, oranges, pears"
{% endexample %}

注意顺序：你在分隔符上调用 `.join()`，把列表作为参数传入。还有一个可读性更好的 [`join` 过滤器](/home-assistant/template-functions/join/)：`['apples', 'oranges', 'pears'] | join(', ')`。

### format

使用占位符将值插入一段文本中。

{% example %}
template: '{{ "Temperature: {} {}".format(22.5, "°C") }}'
output: "Temperature: 22.5 °C"
{% endexample %}

## 列表方法

列表出现在属性中，例如媒体播放器的 `source_list`，也出现在 [`map`](/home-assistant/template-functions/map/) 等过滤器在 `| list` 之后的返回结果中。

### index, count

`.index()` 查找第一个匹配项的位置。位置从 `0` 开始。`.count()` 统计匹配项的数量。

{% example %}
template: |
  {% set rooms = ['kitchen', 'bedroom', 'kitchen'] %}
  Position: {{ rooms.index('bedroom') }}
  Count: {{ rooms.count('kitchen') }}
output: |
  Position: 1
  Count: 2
{% endexample %}

### 会修改列表的方法

模板在沙箱中运行，不允许模板原地修改列表。诸如 `.append()`、`.extend()`、`.insert()`、`.remove()`、`.pop()`、`.sort()`、`.reverse()` 和 `.clear()` 之类的方法会报错 `access to attribute 'append' of 'list' object is unsafe`，其中包含方法名。对于修改字典的方法（如 `.update()`、`.pop()` 和 `.setdefault()`）以及修改集合的方法（如 `.add()`）也是如此。

作为替代，请创建一个新列表：

- 要添加元素，用 `+` 连接两个列表，例如 `rooms + ['garage']`。
- 要排序列表，使用 [`sort`](/home-assistant/template-functions/sort/) 过滤器。要反转列表，使用 [`reverse`](/home-assistant/template-functions/reverse/) 过滤器，后面跟上 `| list`，例如 `rooms | reverse | list`。
- 要移除元素，使用 [`reject`](/home-assistant/template-functions/reject/) 过滤器，例如 `rooms | reject('eq', 'garage') | list`。
- 要在循环中逐步构建列表，使用 [`namespace`](/home-assistant/template-functions/namespace/)。

## 字典方法

字典出现在实体属性、JSON 响应和动作（action）响应中。

### items

遍历字典的键值对。

{% example %}
template: |
  {% for key, value in {"a": 1, "b": 2}.items() %}
    {{ key }} = {{ value }}
  {% endfor %}
output: |
  a = 1
  b = 2
{% endexample %}

### keys, values

只获取键或只获取值。

{% example %}
template: |
  {% set data = {"temp": 22.5, "humidity": 54} %}
  Keys: {{ data.keys() | list }}
  Values: {{ data.values() | list }}
output: |
  Keys: ['temp', 'humidity']
  Values: [22.5, 54]
{% endexample %}

### get

按键获取值，键不存在时使用回退值。使用方括号查找时，缺失的键会返回未定义（undefined）值。它显示为空文本，并在日志中产生警告，且与它进行数学运算会失败。

{% example %}
template: |
  {% set data = {"name": "Frenck"} %}
  Name: {{ data.get("name", "unknown") }}
  Age: {{ data.get("age", "unknown") }}
output: |
  Name: Frenck
  Age: unknown
{% endexample %}

### 当键名与字典方法冲突时

如果字典中有一个键与字典方法同名（如 `values`、`keys`、`items` 或 `get`），点号表示法返回的是方法而不是值。这在解析 API 响应时很常见。

{% example %}
template: |
  {% set response = {"status": "ok", "values": [1, 2, 3]} %}
  {{ response['values'] }}
output: "[1, 2, 3]"
{% endexample %}

当键名可能与方法冲突时，请使用方括号表示法（`response['values']`）。它总是优先访问字典的值。

## 日期时间方法

当你拥有一个日期时间（例如来自 `now()`）时，可以访问它的各个部分或对其进行格式化。

### 访问各个部分

{% example %}
template: |
  Hour:    {{ now().hour }}
  Minute:  {{ now().minute }}
  Weekday: {{ now().weekday() }}
  Day:     {{ now().day }}
output: |
  Hour:    14
  Minute:  30
  Weekday: 5
  Day:     4
{% endexample %}

`weekday()` 返回周一为 `0` 到周日为 `6`。如果你更喜欢周一为 `1` 到周日为 `7`，请使用 `isoweekday()`。

### 使用 strftime 格式化

`strftime` 使用格式代码对日期时间进行格式化。[处理日期和时间](/home-assistant/docs/templating/dates-and-times/)页面有详细介绍，这里是简短版本：

{% example %}
template: |
  {{ now().strftime('%A, %B %-d, %Y') }}
output: "Saturday, April 4, 2026"
{% endexample %}

### 使用 strptime 解析

`strftime` 的逆操作。使用格式字符串将一段文本解析为日期时间。参见 [`strptime`](/home-assistant/template-functions/strptime/)。

## 数字方法

数字有一些实用的方法。

### is_integer

检查一个浮点数是否没有小数部分。

{% example %}
template: |
  {{ (10.0).is_integer() }}
  {{ (10.5).is_integer() }}
output: |
  True
  False
{% endexample %}

## 何时使用方法与过滤器

对于许多任务，两者都可行。选择可读性更好的那个：

- **方法**（用点号）来自 Python。`"text".upper()`、`data.get("key")`。
- **过滤器**（用管道符）来自模板引擎和 Home Assistant。`"text" | upper`、`data | default("key")`。

当你有多个转换时，过滤器链起来更自然。对于单个转换，或当方法返回不寻常的结果时，方法可能更清晰。[模板函数参考](/home-assistant/template-functions/)列出了 Home Assistant 提供的所有过滤器。

## 后续步骤

- 如果你在寻找某个特定的转换，请先查看[模板函数参考](/home-assistant/template-functions/)。
- 有关模板调试，请参阅[调试模板](/home-assistant/docs/templating/debugging/)。
- 特别是有关日期和时间格式化的内容，请阅读[处理日期和时间](/home-assistant/docs/templating/dates-and-times/)。
