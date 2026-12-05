---
title: "强制布防"
action: homematicip_cloud.arm_anyway
domain: homematicip_cloud
description: "即使传感器报告有问题，也会对 Homematic IP 警报系统进行布防。"
related_actions:
  - alarm_control_panel.alarm_arm_away
  - alarm_control_panel.alarm_arm_home
---

**HomematicIP Cloud: Arm anyway** 动作会对因窗户打开或设备无法连接而拒绝布防的 Homematic IP 警报系统进行布防。阻止布防的传感器将保持不受监控。

该动作只会跳过上次拒绝布防时列出的传感器。如果还有其他传感器也在阻止布防，则不会进行布防，并在错误信息中列出这些传感器。再次运行该动作即可越过它们完成布防。

{% include actions/ui_header.md %}

要从自动化或脚本中对警报系统强制布防：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 在 **按目标** 下，选择 Homematic IP 接入点的警报控制面板。
6. 从该目标显示的动作中，选择 **HomematicIP Cloud: Arm anyway**。
7. 选择 **模式**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Mode:
  description: "对内部和外部区域布防（**Away**），或仅对外部区域布防（**Home**）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `homematicip_cloud.arm_anyway`。一个基本示例如下所示：

{% example %}
action: |
  action: homematicip_cloud.arm_anyway
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    mode: away
{% endexample %}

这会对警报系统的两个区域进行布防，并让上次尝试布防时阻止布防的传感器保持不受监控。

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    Arm the internal and external zone (`away`) or only the external one
    (`home`).
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
