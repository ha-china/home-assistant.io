---
title: "自动化和脚本中的时长"
description: "在自动化和脚本中可用于时长的格式，例如触发器和条件的“至少持续”选项，以及可以使用模板的位置。"
related:
  - docs: /docs/automation/trigger/
    title: 自动化触发器
  - docs: /docs/automation/condition/
    title: 自动化条件
  - docs: /building-blocks/delay/
    title: 延迟
---

自动化和脚本中的多个选项需要设置时长。例如，触发器和条件的**至少持续**选项、**延迟**动作，以及等待动作的超时时间。它们都接受相同格式的时长。

## 在 UI 中输入时长

在 UI 中，您可以按时、分、秒输入时长。对于**延迟**动作和等待动作的超时时间，还可以输入毫秒。

**状态改变**、**数值状态越过阈值**和**模板**触发器还允许您为**至少持续**使用{% term template %}。在**至少持续**下，选择**模板**而不是**时长**，然后输入模板。详情请参阅[时长中的模板](#templates-in-durations)。

## YAML 中的时长格式

在 YAML 中，时长接受以下格式：

- 秒数，例如 `300` 表示 5 分钟。
- `HH:MM:SS` 格式的时间，例如 `"00:01:30"` 表示 1 分 30 秒。
- `HH:MM` 格式的时间，例如 `"01:30"` 表示 1 小时 30 分钟。这是小时和分钟，而不是分钟和秒。
- 包含 `days`、`hours`、`minutes`、`seconds` 和 `milliseconds` 中一个或多个的映射。例如：

  ```yaml
  for:
    minutes: 5
    seconds: 30
  ```

[设备触发器](/home-assistant/triggers/device/)和设备条件只接受映射格式。

大多数触发器和条件，例如[门被打开](/home-assistant/triggers/door.opened/)，要求 `for` 位于 `options:` 之下。每个触发器和条件页面都会在其 YAML 示例中显示 `for` 的位置。

## 时长中的模板

以下选项也接受模板：

- **状态改变**、**数值状态越过阈值**和**模板**触发器上的**至少持续**。
- **状态**条件上的**至少持续**。
- [延迟](/home-assistant/building-blocks/delay/)动作，以及[等待模板](/home-assistant/building-blocks/wait_template/)和[等待触发器](/home-assistant/building-blocks/wait_for_trigger/)动作的超时时间。

模板可以返回上述任何格式，包括秒数。在映射中，您还可以为每个值使用模板。此示例将等待 `input_number.delay_in_seconds` 所设置的秒数：

```yaml
for: "{{ states('input_number.delay_in_seconds') | int }}"
```

其他触发器和条件，例如**门被打开**或**温度越过阈值**，目前不支持在**至少持续**中使用模板。

## 只能在 YAML 中编辑的时长

某些时长可以正常工作，但 UI 无法显示它们。对于这些情况，自动化编辑器会切换到 YAML：

- 在**状态改变**触发器和**状态**条件上，包含 `milliseconds` 的映射，或包含模板作为值的映射。
- 在**延迟**动作上，任何模板。
