---
title: "设置恒温器目标湿度"
action: climate.set_humidity
domain: climate
description: "设置气候设备的目标湿度。"
related_actions:
  - climate.set_temperature
  - climate.set_hvac_mode
---

使用此动作设置气候设备（climate device）的目标湿度，例如将房间保持在舒适的湿度水平。

{% include actions/ui_header.md %}

要在自动化或脚本中设置目标湿度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的气候设备。
6. 在该目标显示的动作中，选择 **Set thermostat target humidity**。
7. 设置您想要应用的 **Humidity**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Humidity:
  description: 以百分比表示的目标湿度。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `climate.set_humidity`。一个基本示例如下：

{% example %}
action: |
  action: climate.set_humidity
  target:
    entity_id: climate.living_room
  data:
    humidity: 50
{% endexample %}

这会将 `climate.living_room` 的目标湿度设置为 50%。

### YAML 中的选项

{% options_yaml %}
humidity:
  description: 以百分比表示的目标湿度。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持设置目标湿度的气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：空气干燥时提高湿度

当测得的湿度过低时，将气候设备设置为更高的目标湿度。

- **触发器**：数值状态越过阈值
  - **实体**：客厅湿度
  - **低于**：`35`
- **动作**：设置恒温器目标湿度
  - **目标**：客厅恒温器
  - **湿度**：50

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Raise the living room humidity when the air gets dry"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.living_room_humidity
        below: 35
    actions:
      - action: climate.set_humidity
        target:
          entity_id: climate.living_room
        data:
          humidity: 50
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
