---
title: "前往指定位置"
action: roborock.set_vacuum_goto_position
domain: roborock
description: "将 Roborock 扫地机器人发送到指定位置。"
related_actions:
  - roborock.get_vacuum_current_position
  - roborock.set_vacuum_zoned_cleaning
  - roborock.get_maps
---

使用此动作将 Roborock 扫地机器人发送到其地图上的指定位置。你需要以相对于充电座的 X 和 Y 坐标来指定位置。

{% include actions/ui_header.md %}

要在自动化或脚本中将扫地机器人发送到某个位置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见 [Targets](#targets)），选择你想要发送的 Roborock 扫地机器人。
6. 在该目标显示的动作中，在 **Roborock** 下，选择 **Go to position**。
7. 输入你希望扫地机器人前往的 **X-coordinate** 和 **Y-coordinate**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
X-coordinate:
  description: "发送扫地机器人前往的 X 坐标。坐标相对于充电座：x=25500, y=25500 为充电座位置。"
Y-coordinate:
  description: "发送扫地机器人前往的 Y 坐标。坐标相对于充电座：x=25500, y=25500 为充电座位置。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `roborock.set_vacuum_goto_position`。一个基本示例如下：

{% example %}
action: |
  action: roborock.set_vacuum_goto_position
  target:
    entity_id: vacuum.roborock_s7
  data:
    x: 27500
    y: 32000
{% endexample %}

### YAML 中的选项

{% options_yaml %}
x:
  description: "发送扫地机器人前往的 X 坐标。坐标相对于充电座：x=25500, y=25500 为充电座位置。"
  required: true
  type: integer
y:
  description: "发送扫地机器人前往的 Y 坐标。坐标相对于充电座：x=25500, y=25500 为充电座位置。"
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
