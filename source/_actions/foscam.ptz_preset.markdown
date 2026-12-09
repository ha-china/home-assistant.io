---
title: "PTZ 预置位"
action: foscam.ptz_preset
domain: foscam
description: "将 Foscam 摄像头移动到已保存的预置位。"
related_actions:
  - foscam.ptz
---

使用此动作可从自动化或脚本中将 Foscam 摄像头移动到已保存的预置位。此动作适用于支持平移、倾斜和变焦（PTZ）预置位的摄像头。

{% include actions/ui_header.md %}

要从自动化或脚本中将摄像头移动到预置位：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标**（参见 [目标](#targets)）下，选择你要移动的 Foscam 摄像头。
6. 从该目标显示的动作中，在 **Foscam** 下选择 **PTZ 预置位**。
7. 设置要移动到的 **预置位名称**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
预置位名称:
  description: 要移动到的预置位名称。预置位可在官方 Foscam 应用中创建。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `foscam.ptz_preset`。一个基本示例如下所示：

{% example %}
action: |
  action: foscam.ptz_preset
  target:
    entity_id: camera.bedroom
  data:
    preset_name: "TopMost"
{% endexample %}

这会将摄像头移动到 `TopMost` 预置位。

### YAML 中的选项

{% options_yaml %}
preset_name:
  description: 要移动到的预置位名称。预置位可在官方 Foscam 应用中创建。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 须知

- 此动作仅适用于支持平移、倾斜和变焦（PTZ）预置位的 Foscam 摄像头。
- 使用此动作前，请先在官方 Foscam 应用中创建预置位。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
