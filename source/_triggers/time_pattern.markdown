---
title: "时间模式"
trigger: time_pattern
domain: homeassistant
description: "按定义的时间间隔周期性触发。"
related_triggers:
  - time
  - homeassistant
---

当你希望自动化按重复的时间表运行时，**时间模式**（Time pattern）触发器非常有用。当固定时间不够用时可以使用它，例如每 5 分钟一次、每小时整点一次，或每天每小时的第 15 分钟一次。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择要添加的触发器类型。
5. 选择 **时间模式**。
6. 输入 **小时**、**分钟** 或 **秒** 的值。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Hours:
  description: 可选的小时模式。
Minutes:
  description: 可选的分钟模式。
Seconds:
  description: 可选的秒模式。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: time_pattern`。一个基本示例如下：

{% example %}
trigger: |
  trigger: time_pattern
  minutes: "/5"
{% endexample %}

这将每 5 分钟运行一次。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `time_pattern`。
  required: true
  type: string
hours:
  description: 可选的小时模式。
  required: false
  type: string
minutes:
  description: 可选的分钟模式。
  required: false
  type: string
seconds:
  description: 可选的秒模式。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 使用 `*` 匹配任意值。
- 使用 `/n` 匹配能被 `n` 整除的值，例如 `/5` 表示每 5 分钟。
- 支持前导零。例如，`"05"` 和 `5` 都匹配第 5 分钟。
- 如果设置了 `hours` 而未设置 `minutes`，Home Assistant 将使用第 `0` 分钟。如果设置了 `minutes` 而未设置 `seconds`，Home Assistant 将使用第 `0` 秒。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请设置 `minutes: "/1"`，这样自动化将每分钟运行一次。

{% include triggers/more_examples.md %}

### 自动化：每 15 分钟刷新一个实体

如果你需要定期刷新，此自动化会每 15 分钟更新一个实体。

- **触发器**：时间模式
  - **分钟**：`/15`
- **动作**：更新实体

{% details "每 15 分钟刷新实体的 YAML 示例" %}

{% example %}
automation: |
  alias: "Refresh the weather entity every 15 minutes"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: weather.home
{% endexample %}

{% enddetails %}

### 自动化：每小时第 15 分钟发送提醒

如果你需要在白天重复提醒，此自动化会在每小时第 15 分钟发送一条消息。

- **触发器**：时间模式
  - **分钟**：`15`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "每小时提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send an hourly reminder at 15 minutes past"
  triggers:
    - trigger: time_pattern
      minutes: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "This is your hourly reminder."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
