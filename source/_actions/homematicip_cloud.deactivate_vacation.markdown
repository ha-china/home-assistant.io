---
title: "停用度假模式"
action: homematicip_cloud.deactivate_vacation
domain: homematicip_cloud
description: "立即停用度假模式。"
related_actions:
  - homematicip_cloud.activate_vacation
  - homematicip_cloud.deactivate_eco_mode
  - homematicip_cloud.activate_eco_mode_with_duration
---

**HomematicIP Cloud：停用度假模式** 动作会立即关闭 Homematic IP 接入点上的度假模式，而不管之前设置的结束时间。

{% include actions/ui_header.md %}

要从自动化或脚本中停用度假模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud：停用度假模式**。
6. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Access point ID:
  description: Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个接入点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homematicip_cloud.deactivate_vacation`。一个基本示例如下所示：

{% example %}
action: |
  action: homematicip_cloud.deactivate_vacation
{% endexample %}

这会立即停用度假模式。

### YAML 中的选项

{% options_yaml %}
accesspoint_id:
  description: >
    Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个
    接入点，可以省略此项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
