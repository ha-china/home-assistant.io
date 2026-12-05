---
title: "更新 PIN 码"
action: nintendo_parental_controls.update_pin_code
domain: nintendo_parental_controls
description: "更新 Nintendo Switch 的 PIN 码。"
---

**Nintendo Switch 家长控制：更新 PIN 码**动作会更改 Nintendo Switch 的家长控制覆盖 PIN 码。

当您希望自动化（automation）或脚本（script）在特定时间或在 Home Assistant 中发生其他事情之后更改 PIN 码时，此动作非常有用。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、实体（entity）或标签。相反，您需要通过 **设备** 选项选择要更新的 Nintendo Switch。

{% include actions/ui_header.md %}

要从自动化或脚本中更新 PIN 码：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：更新 PIN 码**。
6. 选择 **设备**，然后输入新的 **PIN**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要更新的 Nintendo Switch。
  required: true
PIN:
  description: 新的 PIN 码。输入一个 4 到 8 位、介于 0000 和 99999999 之间的 PIN。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nintendo_parental_controls.update_pin_code`。一个基本示例如下：

{% example %}
action: |
  action: nintendo_parental_controls.update_pin_code
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    pin: "1234"
{% endexample %}

这会将所选 Nintendo Switch 的家长控制覆盖 PIN 码更改为 `1234`。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要更新的 Nintendo Switch 设备的 ID。
  required: true
  type: string
pin:
  description: >
    新的 PIN 码。输入一个 4 到 8 位、介于 0000 和
    99999999 之间的 PIN。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- **设备** 选项必须是来自 Nintendo Switch Parental Controls 集成（integration）的 Nintendo Switch 设备。
- PIN 码只能包含数字，长度为 4 到 8 位。
- 更改 PIN 码时，Nintendo 会自动向您发送一封电子邮件。Home Assistant 无法禁用此邮件。该邮件不包含 PIN 码。
- 在 Nintendo Switch 上输入此 PIN 码将绕过所有家长控制限制。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过开关辅助元素更改 PIN 码

当用户创建的开关型 {% term helper %} 打开时，此自动化会更改 PIN 码。使用此示例之前，请先单独创建此辅助元素。

- **触发器**：状态改变
  - **目标**：Change switch pin（input boolean）
  - **到**：On
- **动作**：Nintendo Switch 家长控制：更新 PIN 码
  - **设备**：要更新的 Nintendo Switch
  - **PIN**：`5678`

{% details "通过开关辅助元素更改 PIN 码的 YAML 示例" %}

{% example %}
automation: |
  alias: "Change Nintendo Switch PIN from helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.change_switch_pin
      to: "on"
  actions:
    - action: nintendo_parental_controls.update_pin_code
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        pin: "5678"
{% endexample %}

{% enddetails %}

### 自动化：每晚恢复常用 PIN 码

此自动化会在每天晚上 9:00 恢复常用 PIN 码。

- **触发器**：时间
  - **在时间**：`9:00:00` PM
- **动作**：Nintendo Switch 家长控制：更新 PIN 码
  - **设备**：要更新的 Nintendo Switch
  - **PIN**：`1234`

{% details "每晚恢复常用 PIN 码的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restore Nintendo Switch PIN in the evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: nintendo_parental_controls.update_pin_code
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        pin: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
