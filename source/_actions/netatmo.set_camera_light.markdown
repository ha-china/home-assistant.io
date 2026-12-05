---
title: "设置摄像头灯光模式"
action: netatmo.set_camera_light
domain: netatmo
description: "设置 Netatmo 室外摄像头的灯光模式。"
related_actions:
  - netatmo.set_persons_home
  - netatmo.set_person_away
---

使用此动作设置 Netatmo 室外摄像头的灯光模式。您可以打开或关闭泛光灯，也可以将其设置为自动模式，以便在检测到移动时自动开启。

{% include actions/ui_header.md %}

要从自动化或脚本中设置摄像头灯光模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的 Netatmo 室外摄像头。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **设置摄像头灯光模式**。
7. 设置您想要的 **摄像头灯光模式**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Camera light mode:
  description: 要设置的灯光模式。可选择 on、off 或 auto。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_camera_light`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_camera_light
  target:
    entity_id: camera.front_door
  data:
    camera_light_mode: "on"
{% endexample %}

这会打开 `camera.front_door` 的泛光灯。

### YAML 中的选项

{% options_yaml %}
camera_light_mode:
  description: 要设置的灯光模式。可选择 `on`、`off` 或 `auto`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo outdoor camera" example="camera.front_door" %}

## 了解更多

- 此动作仅适用于内置泛光灯的 Netatmo 室外摄像头。
- 在 `auto` 模式下，当摄像头检测到移动时，灯光会自动开启。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间检测到移动时打开泛光灯

当天黑后摄像头发现移动时，照亮房屋前部。

- **触发器**：状态改变
  - **实体**：前门移动传感器
  - **到**：已检测
- **条件**：状态
  - **实体**：太阳
  - **状态**：地平线以下
- **动作**：Netatmo：设置摄像头灯光模式
  - **目标**：前门摄像头
  - **摄像头灯光模式**：开

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn on the floodlight on night-time motion"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_motion
        to: "on"
    conditions:
      - condition: state
        entity_id: sun.sun
        state: below_horizon
    actions:
      - action: netatmo.set_camera_light
        target:
          entity_id: camera.front_door
        data:
          camera_light_mode: "on"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
