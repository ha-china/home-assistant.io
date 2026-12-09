---
title: "恢复电池运行"
action: teslemetry.resume_battery_operation
domain: teslemetry
description: "提前结束电池电力调度，并让 Powerwall 恢复正常运行。"
related_actions:
  - teslemetry.dispatch_battery_power
---

**Teslemetry: Resume battery operation**（恢复电池运行）动作会在[电池电力调度](/home-assistant/actions/teslemetry.dispatch_battery_power/)的持续时间结束之前将其结束，并让 Powerwall 恢复正常运行。如果能源站点已[配对用于本地控制](/home-assistant/integrations/teslemetry/#local-powerwall-control)，则会首先通过本地网络直接发送到您的 Powerwall，当无法连接到您的 Powerwall 时再通过 Teslemetry 发送。否则，将通过 Teslemetry 发送。

当调度的原因消失时（例如需求响应事件提前结束），可以使用它立即将控制权交还给您的 Powerwall。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复电池运行：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Resume battery operation**。
6. 选择要控制的 **Energy site**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Energy site:
  description: 要控制的能源站点。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.resume_battery_operation`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.resume_battery_operation
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要控制的能源站点的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 调度结束并不需要此动作。当持续时间结束时，Powerwall 会自行恢复正常运行。
- 在没有活动调度时调用它不会有任何效果。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
