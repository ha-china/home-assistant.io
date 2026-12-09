---
title: "调试模板"
description: "使用模板编辑器和一些好习惯来查找并修复模板中的错误。"
related:
  - docs: /docs/templating/errors/
    title: 错误信息与修复方法
  - docs: /docs/templating/types/
    title: 类型与转换
  - docs: /template-functions/typeof/
    title: "`typeof` 函数"
  - docs: /template-functions/has_value/
    title: "`has_value` 函数"
  - docs: /template-functions/default/
    title: "`default` 过滤器"
  - docs: /docs/templating/yaml/
    title: YAML 中的模板
  - url: https://community.home-assistant.io/
    title: Home Assistant 社区论坛
---

每个模板作者都曾盯着一个不肯正常工作的模板，怀疑自己是不是疯了。你没有。模板本来就很难对付，即使是经验丰富的人也会一遍又一遍地犯同样的错误。本页将介绍一些工具和习惯，帮你把“为什么不能正常工作？”变成“啊，原来问题在这里”。

## 模板编辑器

Home Assistant 内置了一个模板编辑器，可以在你输入时实时显示模板的结果。从 {% my tools_template title="**设置** > **工具** > **模板**" %} 打开它。

编辑器是你拥有的最快反馈循环。它可以：

- 实时显示模板的输出。
- 在结果上方以消息形式显示错误和警告。
- 显示结果的类型，例如 **结果类型：字符串** 或 **结果类型：布尔值**。
- 显示模板何时更新，例如，当它监听的实体发生变化时。
- 可以访问你的所有实体，因此你可以用真实数据来测试模板。

有关编辑器显示的所有内容，请参阅[模板编辑器标签页](/home-assistant/docs/tools/dev-tools/#template-editor-tab)。

## 在模板中查找问题

如果自动化或脚本中的模板行为异常，请先查看该次运行的追踪信息。它会显示哪一步出了问题以及错误信息。有关打开追踪信息的步骤，请参阅[查看自动化的追踪信息](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

要修复自动化、脚本或模板实体中的模板，请使用模板编辑器：

1. 从你的自动化、脚本或模板实体中复制模板。
2. 前往 {% my tools_template title="**设置** > **工具** > **模板**" %}，并将模板粘贴到**模板编辑器**中。
   - 如果模板使用了 `trigger` 或 `this`，请在顶部用 `{% set %}` 定义它们。有关步骤，请参阅[测试模板](/home-assistant/docs/tools/dev-tools/#testing-a-template)。
3. 在**结果**下方检查输出。
   - 如果在结果上方或代替结果显示了消息，请参阅[模板错误故障排除](/home-assistant/docs/templating/errors/)。
   - 检查**结果类型**。Home Assistant 会将模板的最终结果转换为它看起来像的类型，因此一个看起来是数字的传感器状态可能会显示为数字，即使它的值在模板内部是文本。要检查模板内部的值，请参阅[检查值实际上是什么](#check-what-a-value-actually-is)。
   - 在结果下方，检查模板监听的内容。如果你期望的实体及其域（domain）都没有列出，那么当该实体变化时模板不会更新。如果编辑器显示模板监听所有状态变化事件，那么任何实体变化时它都会更新。详情请参阅[我的模板何时运行？](#when-does-my-template-run)。
4. 修改模板，直到结果符合你的预期。如果模板很长，先把它拆开。有关步骤，请参阅[缩小问题范围](#narrow-down-the-problem)。
5. 如果你用 `{% set %}` 定义了 `trigger` 或 `this`，请删除这些行。然后复制模板，并粘贴回你的自动化、脚本或模板实体中。

## 缩小问题范围

当一个长模板不能正常工作时，诀窍就是把它拆开。从你能得到的最小片段开始，一次只添加一个东西。一旦结果出错，你就确切地知道是哪个部分出了问题。这听起来很慢，但通常比盯着整个模板、指望问题自己跳出来要快。

{% example %}
template: |
  {# Start here #}
  {{ states('sensor.outdoor_temperature') }}
output: "22.5"
{% endexample %}

{% example %}
template: |
  {# Add the conversion #}
  {{ states('sensor.outdoor_temperature') | float(0) }}
output: "22.5"
{% endexample %}

{% example %}
template: |
  {# Add the rounding #}
  {{ states('sensor.outdoor_temperature') | float(0) | round(1) }}
output: "22.5"
{% endexample %}

{% example %}
template: |
  {# Add the full sentence #}
  It is {{ states('sensor.outdoor_temperature')
           | float(0) | round(1) }}°C outside.
output: "It is 22.5°C outside."
{% endexample %}

## 检查值实际上是什么

当模板给出错误结果时，先显示原始值，看看你处理的是什么。

{% example %}
template: |
  {{ states('sensor.outdoor_temperature') }}
output: "22.5"
{% endexample %}

在编辑器中，这个结果显示为数字，因为 Home Assistant 会将模板的最终结果转换为它看起来像的类型。但在模板内部，这个值是文本。实体状态始终是文本，即使它们看起来像数字。使用 [`typeof`](/home-assistant/template-functions/typeof/) 来查看模板内部的类型：

{% example %}
template: |
  {{ states('sensor.outdoor_temperature') | typeof }}
output: "str"
{% endexample %}

`str` 是“字符串（string）”的缩写，模板用它来指代文本。如果你在期望数字的地方看到了 `str`，这就是提示你需要用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。输出中的 `int` 和 `float` 表示该值已经是整数或小数。

## 检查属性

当你不确定一个实体有哪些属性时，可以用 [`tojson`](/home-assistant/template-functions/tojson/) 显示全部属性：

{% example %}
template: |
  {{ state_attr('media_player.living_room', 'source_list') | tojson }}
output: '["Spotify", "Bluetooth", "TV", "Radio"]'
{% endexample %}

或者列出每个属性：

{% example %}
template: |
  {% for key, value in states.media_player.living_room.attributes.items() %}
    {{ key }}: {{ value }}
  {% endfor %}
output: |
  friendly_name: Living room
  volume_level: 0.35
  source: Spotify
  source_list: ['Spotify', 'Bluetooth', 'TV', 'Radio']
{% endexample %}

## 我的模板何时运行？

一个常见的困惑来源是“为什么我的模板不更新？”，或者相反：“为什么它运行得这么频繁？”。Home Assistant 根据模板_内部_的内容来决定何时重新计算模板。

**实体状态。** 当你的模板读取一个状态，比如 `states('sensor.temperature')`，Home Assistant 会监视该实体。每当实体的状态变化时，模板就会重新运行。

**时间函数。** 使用 `now()`、`utcnow()`、`today_at`、`relative_time`、`time_since` 或 `time_until` 的模板会在每分钟开始时重新运行。详情请参阅[获取当前时间](/home-assistant/docs/templating/dates-and-times/#getting-the-current-time)。

**其他变量。** 依赖于 `this`、`trigger` 或其他上下文变量的模板只在上下文变化时重新运行（新的触发器触发、实体更新）。

如果你编写的模板不读取任何状态，也不使用这些时间函数，它会在启动时运行_一次_，之后不再运行。这对于常量值来说没问题，但当你希望模板对某些变化做出反应时，这是一个常见的陷阱。

<a id="why-does-it-work-in-tools-but-not-in-my-automation"></a>

## 为什么我的模板在工具中表现不同？

**模板编辑器**会立即显示模板的结果。它会在你输入时以及模板所使用的状态变化时更新结果。这使它非常适合测试，但编辑器运行模板的方式与自动化或模板实体并不相同。模板可能在编辑器中正常工作而在自动化中不行，反之亦然。

{% details "Template with `this` or `trigger` shows an error or an empty result in the editor" %}

### 症状 1

你的模板使用了 `this` 或 `trigger`，例如 `{{ trigger.to_state.state }}`。在**模板编辑器**中，它显示错误，或者显示警告和空结果。

#### 原因

编辑器没有 `this` 和 `trigger` 变量。Home Assistant 只在模板于某些地方运行时才提供它们，例如自动化或模板实体中。

#### 解决方法

1. 在**模板编辑器**中，在模板顶部用 `{% set %}` 自己定义这些变量，使用你期望的值。有关示例，请参阅[测试传入数据的模板](/home-assistant/docs/templating/where-to-use/#testing-an-incoming-data-template)。
2. 检查结果。
   - 结果：编辑器显示模板在这些值下给出的结果。

{% enddetails %}

{% details "Template trigger does not react" %}

### 症状 2

在**模板编辑器**中，模板的结果为 true，但带有模板触发器的自动化却没有启动。

#### 原因

模板触发器只在模板的结果从 false 变为 true 时才做出反应。编辑器只显示当前结果。如果你加载自动化时结果已经是 true，触发器在结果再次变为 false 之前不会做出反应。

#### 解决方法

1. 确保模板的结果为 false，例如，通过改变模板所检查的状态。
2. 制造使结果变为 true 的变化。
   - 结果：触发器做出反应，自动化启动。

{% enddetails %}

## 常见错误

- **传感器给出的是文本而不是数字。** 使用 `| float(0)` 或 `| int(0)`。
- **实体是 `unknown` 或 `unavailable`。** 先用 `if has_value(...)` 检查，或者给 `float` 和 `int` 提供一个回退值，例如 `| float(0)`。
- **循环内变量的更改丢失了。** 使用 [`namespace`](/home-assistant/template-functions/namespace/)。
- **YAML 拒绝加载你的模板。** 检查引号。参见 [YAML 中的模板](/home-assistant/docs/templating/yaml/)。
- **模板在输出中显示为字面文本。** 该字段不支持模板，或者模板位于 `{% raw %}` / `{% endraw %}` 块内。
- **模板在错误的时间计算。** 触发器和条件是在变化时检查的，而不是持续检查。依赖于 `now()` 的模板条件只有在其他东西触发时才会重新检查。
- **将文本与数字进行比较。** `'6' < '10'` 是 `False`，因为文本是按字母顺序而不是按数值比较的。先在两边用 `| float(0)` 或 `| int(0)` 进行转换。

## 常见的 Python 错误

模板使用 [Jinja2](https://jinja.palletsprojects.com/)，这是一个构建在 Python 之上的模板引擎，但它的语法与 Python 并不相同。一些在 Python 中可行的东西在模板中不起作用：

- **没有 `print()`。** 使用 `{{ expression }}` 来显示值。没有 print 语句。
- **没有 `import`。** 你不能导入模块。你可用的函数是[模板函数参考](/home-assistant/template-functions/)中的函数加上标准的 Jinja 过滤器。
- **`{{ }}` 内没有用于赋值的 `=`。** 使用 `{% set name = value %}` 来创建变量。在 `{{ }}` 内，`=` 不存在。
- **测试名称是小写的。** 在 Python 中，你写 `is None`。在模板中，`is` 用于运行一个测试，而测试名称是小写的，所以要写 `is none`。`is None` 会给出错误 `No test named 'None'`。作为值，`None`、`True` 和 `False` 大小写均可，例如 `none` 或 `None`。
- **没有 f-strings。** Python 的 `f"hello {name}"` 不是模板语法。使用 `"hello " ~ name`（`~` 用于连接文本）或直接使用 `{{ name }}`。
- **没有 `while` 循环。** 模板只支持 `for` 循环。
- **列表和字典方法有限。** 只读方法如 `.items()`、`.values()`、`.keys()`、`.get()`、`.split()`、`.lower()` 和 `.upper()` 可以正常使用。会原地修改值的方法，如 `.append()`、`.pop()` 或 `.update()`，会被视为不安全而阻止使用。要在循环迭代中逐步构建列表，请改用 [`namespace`](/home-assistant/template-functions/namespace/)。有关被阻止的方法及其替代方案，请参阅[修改列表的方法](/home-assistant/docs/templating/python-methods/#methods-that-change-a-list)。

## 后续步骤

- 想查找特定的错误信息？参见[错误信息与修复方法](/home-assistant/docs/templating/errors/)。
- 需要一个可用的示例来对比？浏览[常见模板模式](/home-assistant/docs/templating/patterns/)。
- 想温习基础知识？回顾[模板语法](/home-assistant/docs/templating/syntax/)。

## 仍然卡住了？

Home Assistant 社区乐于提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和期望结果，或者在[我们的 subreddit](https://reddit.com/r/homeassistant) 上分享。提问时，请包含以下四项内容，通常几分钟内就会得到答案：

- 你正在使用的模板（从编辑器中复制，在那里你可以看到它针对什么运行）。
- 你期望的结果是什么。
- 实际的结果或错误是什么。
- 涉及的实体 ID（来自 {% my tools_states title="**设置** > **工具** > **状态**" %}）。

{% tip %}
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时，解释或修复模板。
{% endtip %}
