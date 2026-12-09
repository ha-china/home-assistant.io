---
title: "寻找吸尘器"
action: vacuum.locate
domain: vacuum
description: "播放声音或闪烁灯光，帮助您找到吸尘器。"
---

**寻找吸尘器**动作会让吸尘器播放声音或闪烁灯光，使其更容易被找到。

当机器人跑到床底下、家具后面或其他一眼难以看到的地方时，可以使用此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开或创建一个自动化。
3. 添加一个动作并搜索 **寻找吸尘器**。
4. 选择一个或多个吸尘器、区域或分组。
5. 选择 **保存**。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.locate
  target:
    entity_id: vacuum.upstairs
{% endexample %}

这会让 `vacuum.upstairs` 播放其寻找信号。

省略 `entity_id` 将定位系统中所有受支持的吸尘器。

### YAML 中的选项

{% options_yaml %}
target:
  description: 要寻找的吸尘器、区域或设备。
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 寻找功能的效果（声音、灯光）取决于您的吸尘器型号。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当集尘盒已满时寻找吸尘器

一些吸尘器集成（integration）会在集尘盒已满时暴露一个二进制传感器（例如，[iRobot Roomba 和 Braava](/home-assistant/integrations/roomba/)）。
如果您的吸尘器报告其集尘盒需要清理，此自动化会让它播放寻找信号，以便您快速找到它。

- **触发器**：状态改变
  - **实体**：Roomba 集尘盒已满传感器
  - **到**：On
- **动作**：寻找吸尘器
  - **目标**：楼上的吸尘器

{% details "YAML example for locating a vacuum that needs emptying" %}

{% example %}
automation: |
  alias: "Locate vacuum when bin is full"
  triggers:
    - trigger: state
      entity_id: binary_sensor.roomba_bin_full
      to: "on"
  actions:
    - action: vacuum.locate
      target:
        entity_id: vacuum.upstairs
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
