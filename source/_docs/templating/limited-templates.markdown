---
title: "受限模板"
description: "了解什么是受限模板、哪些字段使用它们、它们能使用和不能使用什么，以及它们可以使用哪些变量。"
related:
  - docs: /docs/templating/where-to-use/
    title: 在哪里使用模板
  - docs: /docs/automation/trigger/#trigger-variables
    title: 触发器变量
  - docs: /docs/templating/errors/
    title: 模板错误故障排除
  - docs: /template-functions/
    title: 模板函数
---

受限模板（limited template）是一种只能使用模板通常功能的一部分的模板。受限模板无法读取你家的状态或当前时间。

## 何时使用受限模板

你无法选择去编写受限模板。当你把模板放在用于设置自动化的字段中时，就会使用受限模板，例如自动化监听的 MQTT 主题、自动化触发的时间，或者触发器是否开启。

自动化编辑器不会标记哪些字段只接受受限模板。每个触发器的文档会说明哪些选项是受限的，[使用受限模板的字段](#fields-that-use-limited-templates)列出了所有这些字段。如果受限模板使用了不可用的函数，Home Assistant 会记录一个错误。至于还会发生什么，取决于具体的字段，请参阅[如何察觉受限模板错误](#how-you-notice-a-limited-template-error)。

大多数受限模板出现在蓝图中。蓝图可以使用受限模板根据你的输入构建设置值，例如包含你所选设备名称的 MQTT 主题。

要让自动化依赖于你家的当前状态，请不要使用受限模板。请改用[条件](/home-assistant/docs/automation/condition/)。

## 为什么有些字段只接受受限模板

Home Assistant 需要在任何事情发生之前获得设置字段的值。因此，Home Assistant 在自动化设置时只计算一次大多数受限模板，并保留结果，直到自动化的触发器被重新设置，例如，当你重新加载自动化或关闭再打开自动化时。

如果受限模板能够读取你的家，那么它只会看到自动化设置那一刻你家的状态。自动化不会跟随之后的变化，而 Home Assistant 也不会警告你。这就是为什么受限模板不能读取你家的状态或当前时间。

## 受限模板可以使用什么

受限模板支持模板的大部分功能。你可以使用：

- 数学运算，例如 `+`、`round` 和 `max`
- 文本和列表过滤器，例如 `replace`、`lower` 和 `join`
- `if` 语句和 `for` 循环
- 预先已知的值，例如蓝图输入和[触发器变量](/home-assistant/docs/automation/trigger/#trigger-variables)
- 大多数其他[模板函数](/home-assistant/template-functions/)

## 受限模板不能使用什么

受限模板不能使用读取你家状态或当前时间的函数，以及其他一些函数。以下函数在受限模板中不可用：

- 读取实体状态的函数，例如 `states`、`is_state`、`state_attr`、`has_value` 和 `expand`
- 日期和时间函数，例如 `now`、`utcnow`、`today_at`、`relative_time`、`time_since`、`time_until` 和 `timedelta_string`
- 一些区域、楼层、标签、设备和实体函数，例如 `area_name`、`device_attr`、`floor_name`、`label_name` 和 `entity_name`
- 位置函数 `distance` 和 `closest`
- 哈希和编码函数 `md5`、`sha1`、`sha256`、`sha512`、`base64_encode` 和 `base64_decode`

每个[模板函数](/home-assistant/template-functions/)页面都会显示该函数在受限模板中是否可用。

## 使用受限模板的字段

只有少数几个字段使用受限模板。其他接受模板的字段支持所有模板功能。以下字段使用受限模板：

- 在自动化中，[`trigger_variables`](/home-assistant/docs/automation/trigger/#trigger-variables) 部分，以及触发器的 `enabled` 选项
- 在自动化和脚本中，条件的 `enabled` 选项，但作为独立步骤的条件除外
- 以下触发器选项：
  - [事件触发器](/home-assistant/triggers/event/)：`event_type`、`event_data` 和 `context`
  - [MQTT 触发器](/home-assistant/triggers/mqtt/)：`topic`
  - [时间触发器](/home-assistant/triggers/time/)：`at`

## 受限模板中的变量

受限模板可以使用哪些变量取决于包含该受限模板的字段。

### 在触发器选项、`trigger_variables` 和触发器的 `enabled` 选项中

触发器选项、`trigger_variables` 以及触发器的 `enabled` 选项中的受限模板可以使用：

- 来自 `trigger_variables` 的值
- [`this`](/home-assistant/docs/automation/trigger-data/#state-of-the-automation)

`trigger` 变量不可用，因为还没有任何东西触发。

Home Assistant 还会在自动化每次运行时重新计算 `trigger_variables`，用于自动化的条件和动作。因此，一个会变化的值（例如使用 `random` 的值）可能与触发器使用的值不同。

### 在“等待触发器”步骤的触发器中

Home Assistant 在每次等待开始时计算**等待触发器**步骤触发器中的受限模板。**等待触发器**步骤触发器中的受限模板可以使用：

- 在等待之前定义的所有变量，包括 `trigger`

### 在条件的 `enabled` 选项中

条件的 `enabled` 选项中的受限模板不能使用任何变量。请使用以下之一来代替变量：

- 固定值
- 蓝图输入

## 如何察觉受限模板错误

如果受限模板使用了不可用的函数，Home Assistant 会记录一个错误。要查找该错误，请前往 {% my logs title="**Settings** > **System** > **Logs**" %}。还会发生什么取决于包含该受限模板的字段：

- 在触发器选项或触发器的 `enabled` 选项中，触发器不会作出反应。自动化仍然显示为已开启。
- 在 `trigger_variables` 中，所有触发器都不会作出反应。自动化仍然显示为已开启。
- 在**并且满足**中条件的 `enabled` 选项中，自动化无法加载。
- 在其他步骤（例如**如果-那么**或**选择**）中条件的 `enabled` 选项中，运行会在该步骤停止。
- 在**等待触发器**步骤中，受限模板失败的触发器不会被设置。该步骤仍会等待其余的触发器或超时。如果没有任何触发器可以被设置，等待会立即结束，运行继续进行到下一步。

关于如何修复该错误，请参阅[受限模板不支持使用 'states'](/home-assistant/docs/templating/errors/#templateerror-use-of-states-is-not-supported-in-limited-templates)。
