---
title: "设置保持至指定时间"
action: honeywell.set_hold_until
domain: honeywell
description: "在 Honeywell 恒温器上设置一个在指定时间结束的临时保持。"
related_actions:
  - climate.set_temperature
  - climate.set_preset_mode
---

**Honeywell Total Connect Comfort (US): Set hold until** 动作会在 Honeywell 恒温器上设置临时保持。该保持在您选择的时间点结束，随后恒温器会恢复其日程安排，无需 Home Assistant 再发送其他命令。

{% include actions/ui_header.md %}

要从自动化或脚本设置临时保持：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别的对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Honeywell Total Connect Comfort (US): Set hold until**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的恒温器所在的区域。您也可以选择设备或特定实体。
7. 在 **Until** 下设置保持结束的时间，并可选设置 **Temperature**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Until:
  description: "保持结束的时间点，按恒温器的时钟。必须为整刻钟。"
  required: true
Temperature:
  description: "保持期间的目标温度，使用 Home Assistant 所设置的温度单位。若留空，恒温器会保持其当前目标温度。当恒温器处于自动模式时无法使用。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `honeywell.set_hold_until`。基本示例如下：

{% example %}
action: |
  action: honeywell.set_hold_until
  target:
    entity_id: climate.living_room
  data:
    until: "22:30:00"
    temperature: 70
{% endexample %}

此示例将客厅恒温器保持在 70 °F 直到 22:30。之后，恒温器会再次遵循其日程安排。该示例假定 Home Assistant 设置为华氏度。温度始终以 Home Assistant 所设置的单位给出，即使恒温器显示的是其他单位。

### YAML 中的选项

{% options_yaml %}
until:
  description: >
    保持结束的时间点，按恒温器的时钟，格式为
    `HH:MM` 或 `HH:MM:SS`。必须为整刻钟。
  required: true
  type: time
temperature:
  description: >
    保持期间的目标温度，使用 Home Assistant 所设置的温度单位。
    若省略，恒温器会保持其当前目标温度。当恒温器处于自动模式时无法使用。
  required: false
  type: float
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Honeywell thermostat" example="climate.living_room" %}

## 须知

- 结束时间是恒温器时钟上的时间点，而不是持续时间，并且必须为整刻钟，例如 `22:15` 或 `22:30`。其他时间会被拒绝。
- 当恒温器关闭时，该动作会失败。
- 要在所选时间之前结束保持，请使用 `climate.set_preset_mode` 动作将恒温器的预设模式设置为 `none`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：让房屋在傍晚更暖和

在傍晚早些时候调高温度，并让恒温器在就寝时间恢复其日程安排，无需第二个自动化来撤销。此示例中的温度为华氏度。

- **触发器**：时间，18:00
- **动作**：Honeywell Total Connect Comfort (US): Set hold until
  - **目标**：客厅恒温器
  - **Until**：`22:00`
  - **Temperature**：`70`

{% details "傍晚保持的 YAML 示例" %}

{% example %}
automation: |
  alias: "Hold a warmer temperature for the evening"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: honeywell.set_hold_until
      target:
        entity_id: climate.living_room
      data:
        until: "22:00:00"
        temperature: 70
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
