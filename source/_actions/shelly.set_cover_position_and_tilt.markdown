---
title: "设置卷帘位置和倾斜角度"
action: shelly.set_cover_position_and_tilt
domain: shelly
description: "通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。"
since: "2026.11"
---

**设置卷帘位置和倾斜角度**动作通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。由于两个值是一起发送的，卷帘会一次性移动到最终位置和倾斜角度，而不是依次处理两个调整。

这对于百叶窗和其他带有叶片的卷帘非常有用，因为您通常希望同时设置卷帘的打开程度和叶片的角度。

此动作仅适用于同时支持位置和倾斜角度的 Shelly 第二代及更新版本的卷帘，例如开启了**叶片控制（Slat control）**的 Shelly 2PM Gen3。要在您的设备上设置倾斜角度，请参阅[卷帘实体（Cover entities）](/home-assistant/integrations/shelly/#cover-entities)。如果您的卷帘不支持倾斜角度，该动作将返回错误。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在创建自动化，请在**当（When）**部分添加一个触发器。
4. 在**然后执行（Then do）**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标（By target）**下（参见[目标](#targets)），选择您想要控制的卷帘。您也可以选择一个区域、楼层、设备或标签。
6. 从该目标显示的动作中，选择**设置卷帘位置和倾斜角度**。
7. 在**位置（Position）**和**倾斜位置（Tilt position）**下，设置您想要的值。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Position:
  description: 卷帘的目标位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
Tilt position:
  description: 卷帘的目标倾斜位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shelly.set_cover_position_and_tilt`。一个基本示例如下：

{% example %}
action: |
  action: shelly.set_cover_position_and_tilt
  target:
    entity_id: cover.living_room_blind
  data:
    position: 50
    tilt_position: 20
{% endexample %}

这将通过单条命令将 `cover.living_room_blind` 移动到 50% 打开，并将叶片倾斜到 20%。

### YAML 中的选项

{% options_yaml %}
position:
  description: 卷帘的目标位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
  type: integer
tilt_position:
  description: 卷帘的目标倾斜位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="cover" %}

## 温馨提示

- 此动作仅适用于 Shelly 第二代及更新版本的设备。不支持第一代卷帘。
- **位置（Position）**和**倾斜位置（Tilt position）**均为必填项。如果只想更改其中一项，请改用标准的[**设置卷帘位置**](/home-assistant/actions/cover.set_cover_position/)或[**设置卷帘倾斜位置**](/home-assistant/actions/cover.set_cover_tilt_position/)动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在午后阳光下调整百叶窗角度

当午后阳光开始照进室内时，您可以将百叶窗部分放下并调整叶片角度以阻挡眩光，同时保留一些光线，所有这些只需一步完成。

- **触发器**：数值状态越过阈值
  - **实体**：太阳
  - **属性**：Elevation（高度角）
  - **低于**：25
- **动作**：设置卷帘位置和倾斜角度
  - **目标**：客厅百叶窗
  - **位置**：60
  - **倾斜位置**：30

{% details "YAML example for tilting the blinds against the sun" %}

{% example %}
automation: |
  alias: "Tilt the living room blinds in the afternoon"
  triggers:
    - trigger: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 25
  actions:
    - action: shelly.set_cover_position_and_tilt
      target:
        entity_id: cover.living_room_blind
      data:
        position: 60
        tilt_position: 30
{% endexample %}

{% enddetails %}

### 自动化：日落时关闭百叶窗以保护隐私

日落时，您可以将百叶窗完全放下并关闭叶片，这样开灯后外面的人就看不到室内了。

- **触发器**：太阳：日落
- **动作**：设置卷帘位置和倾斜角度
  - **目标**：卧室百叶窗
  - **位置**：0
  - **倾斜位置**：0

{% details "YAML example for closing the blinds at sunset" %}

{% example %}
automation: |
  alias: "Close the bedroom blinds at sunset"
  triggers:
    - trigger: sun
      event: sunset
  actions:
    - action: shelly.set_cover_position_and_tilt
      target:
        entity_id: cover.bedroom_blind
      data:
        position: 0
        tilt_position: 0
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
