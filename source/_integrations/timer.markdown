---
description: 关于如何将计时器集成到 Home Assistant 的说明。
ha_release: 0.57
ha_domain: timer
---

**Timer**（计时器）{% term integration %} 让您可以在 Home Assistant 中创建和管理倒计时计时器。

您可以在自动化和脚本中使用计时器，例如让浴室排气扇运行 20 分钟、在洗衣快完成时提醒自己，或在人体感应停止后关闭灯光。

{% note %}
如果配置了 `restore` 选项，计时器会在 Home Assistant 启动和重启时恢复到正确的状态和时间。

但是，如果计时器在 Home Assistant 未运行时到期，使用 `timer.finished` 事件的自动化在启动时**不会**触发。
{% endnote %}

## 配置

创建计时器的首选方式是通过用户界面。前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，选择 **创建辅助元素**，然后选择 **Timer**。

如果您从 {% term "`configuration.yaml`" %} 中移除了 `default_config:`，请先添加 `timer:`，然后再从 UI 创建计时器。

您也可以在 YAML 中定义计时器。要添加计时器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
timer:
  laundry:
    duration: "00:01:00"
```

{% configuration %}
"[alias]":
  description: 计时器的别名。允许多个条目。
  required: true
  type: map
  keys:
    name:
      description: 计时器的友好名称。
      required: false
      type: string
    duration:
      description: Home Assistant 启动时的初始时长，以秒或 `00:00:00` 表示。
      required: false
      type: [integer, time]
      default: 0
    icon:
      description: 为状态卡片设置自定义图标。
      required: false
      type: icon
    restore:
      description: 为 true 时，在 Home Assistant 启动或重启后恢复活动中和已暂停的计时器。
      required: false
      type: boolean
      default: false
{% endconfiguration %}

## 配置选项

从 UI 创建或编辑计时器时，可以使用以下选项。

{% configuration_basic %}
Name:
  description: 计时器的友好名称。
Duration:
  description: 计时器的起始时长。
Icon:
  description: 可选的计时器显示图标。
Restore:
  description: 在 Home Assistant 启动或重启后恢复活动中和已暂停的计时器。
{% endconfiguration_basic %}

从 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中选择一个图标，并加上 `mdi:` 前缀。

## 支持的功能

**Timer** 集成提供计时器实体（entity），您可以在仪表盘、脚本和自动化中使用它们。

当您需要一个可以启动、暂停、更改、取消、完成、显示在仪表盘上或在多个自动化中重复使用的倒计时时，请使用计时器。与自动化的 `for` 选项不同，计时器是一个独立的实体，因此您可以查看它、管理它，并在多个地方使用同一个倒计时。如果您只需要等待另一个触发器或条件保持为真一段时间，使用该自动化的 `for` 选项通常更简单。

- **计时器实体**
  - **描述**：表示一个可以启动、暂停、更改、取消或完成的倒计时。
  - **状态**：`idle`、`active` 和 `paused`。
  - **备注**：计时器在完成、被取消或尚未启动时返回 `idle` 状态。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 在仪表盘上显示计时器的完成时间

默认情况下，计时器的[平铺卡片](/home-assistant/dashboards/tile/)或[徽章](/home-assistant/dashboards/badges/)显示剩余时间。
若要同时显示计时器的完成时间：

1. 启动计时器。
   - 只有在计时器处于活动状态时，**Finishes at** 才会出现在 **State content** 列表中。
2. 编辑您的仪表盘，并打开该计时器的平铺卡片或徽章。
3. 在 **State content** 下，添加 **Finishes at**。
4. 可选：要更改完成时间的显示方式，请选择一种 **Time format**。
   - 默认使用 **Date and time**。若只显示时间（更适合小卡片），请选择 **Time**。
   - 要使文本更短或更长，请选择一种 **Time format style**。
5. 选择 **保存**。

在 YAML 中，使用[平铺卡片](/home-assistant/dashboards/tile/#time_format)或[徽章](/home-assistant/dashboards/badges/#time_format)的 `time_format` 选项，例如 `time_format: time`。

## 计时器自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：计时器完成后关闭浴室排气扇

使用计时器让排气扇在淋浴后运行固定的时间。

- **触发器**：Timer finished
  - **目标**：浴室排气扇计时器
  - **触发条件**：每次
- **动作**：关闭排气扇

{% details "浴室排气扇计时器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off bathroom fan when the timer finishes"
  triggers:
    - trigger: timer.finished
      target:
        entity_id: timer.bathroom_fan
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

### 自动化：仅剩五分钟时发送提醒

在计时器即将完成时收到提醒，例如洗衣或烹饪时间快结束时。

- **触发器**：Timer remaining time reached
  - **目标**：洗衣计时器
  - **剩余时间**：`00:05:00`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "洗衣计时器提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when five minutes remain on the laundry timer"
  triggers:
    - trigger: timer.remaining_time_reached
      target:
        entity_id: timer.laundry
      options:
        remaining: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry timer has five minutes left."
{% endexample %}

{% enddetails %}

## 已知限制

- 如果计时器在 Home Assistant 未运行时完成，使用 **Timer finished** 触发器的自动化在启动后不会运行。

## 移除集成

要移除从 UI 创建的计时器，请前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，选择该计时器并将其删除。

如果您在 YAML 中配置了计时器，请将其从 {% term "`configuration.yaml`" %} 文件中移除，然后重新加载或重启 Home Assistant。
