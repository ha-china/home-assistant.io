---
title: "传感器防区旁路"
action: elkm1.sensor_zone_bypass
domain: elkm1
description: "旁路单个 Elk-M1 防区。"
related_actions:
  - elkm1.alarm_clear_bypass
  - elkm1.sensor_zone_trigger
---

**Elk-M1 Control: Sensor zone bypass** 动作会旁路单个 Elk-M1 防区。系统布防后，被旁路的防区将被忽略。

当您希望自动化临时排除某个防区时，此功能非常有用，例如您想保持敞开的某个特定门或窗。

{% include actions/targets.md domain="sensor" %}

{% include actions/ui_header.md %}

要从自动化或脚本中旁路防区：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Sensor zone bypass**。
6. 选择要旁路的 Elk-M1 防区，然后输入 **密码**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 用于授权旁路该防区的报警密码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.sensor_zone_bypass`。基本示例如下：

{% example %}
action: |
  action: elkm1.sensor_zone_bypass
  target:
    entity_id: sensor.elkm1_zone_1
  data:
    code: "1234"
{% endexample %}

这将旁路所选的防区。

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于授权旁路该防区的报警密码。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- Elk-M1 无法清除单个防区的旁路。要恢复监控，请使用 [Alarm clear bypass](/home-assistant/actions/elkm1.alarm_clear_bypass/) 动作，它会一次性清除该区域内所有被旁路的防区。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
