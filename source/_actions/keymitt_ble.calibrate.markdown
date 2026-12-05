---
title: "校准"
action: keymitt_ble.calibrate
domain: keymitt_ble
description: "设置 MicroBot Push 的推动深度、保持时长和模式。"
---

使用此动作可校准 MicroBot Push。您可以设置推动臂伸出的距离、保持伸出的时长以及其运行模式。这些设置会存储在设备上，因此也适用于之后的按压操作。

{% include actions/ui_header.md %}

要从自动化或脚本中校准 MicroBot Push：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Keymitt MicroBot Push: 校准**。
6. 在 **实体** 中，选择您要校准的 MicroBot Push 开关。
7. 设置 **深度**、**时长** 和 **模式**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Depth:
  description: 推动臂伸出的距离，以 0 到 100 的百分比表示。
  required: true
Duration:
  description: 推动臂保持伸出的时长，以秒为单位，从 0 到 60。
  required: true
Mode:
  description: "推动臂的运行模式：`normal` 伸出并收回推动臂，`invert` 先收回再伸出，`toggle` 在伸出和收回之间切换。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `keymitt_ble.calibrate`。一个基本示例如下：

{% example %}
action: |
  action: keymitt_ble.calibrate
  target:
    entity_id: switch.microbot_push
  data:
    depth: 50
    duration: 1
    mode: normal
{% endexample %}

这会将 `switch.microbot_push` 实体校准为将推动臂伸出一半、保持一秒并以正常模式运行。

### YAML 中的选项

{% options_yaml %}
depth:
  description: 推动臂伸出的距离，以 0 到 100 的百分比表示。
  required: true
  type: integer
duration:
  description: 推动臂保持伸出的时长，以秒为单位，从 0 到 60。
  required: true
  type: integer
mode:
  description: >
    推动臂的运行模式：`normal` 伸出并收回推动臂，
    `invert` 先收回再伸出，`toggle` 在伸出
    和收回之间切换。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" entity_type="MicroBot Push switch" %}

在 UI 中，此动作有一个 **实体** 字段，而不是目标。在这里，您可以选择一个 MicroBot Push 开关。要将设备、区域、楼层或标签用作目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

## 须知

- 动作运行后，推动臂会根据您设置的模式伸出或收回。模式和深度会立即体现出来，但时长不会。该设置仍会被存储，可以通过手动操作设备来确认。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
