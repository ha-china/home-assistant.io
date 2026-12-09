---
title: "获取地图"
action: roborock.get_maps
domain: roborock
response: required
description: "获取 Roborock 扫地机器人的地图和房间信息。"
related_actions:
  - roborock.set_vacuum_goto_position
  - roborock.set_vacuum_zoned_cleaning
  - roborock.get_vacuum_current_position
---

使用此动作获取 Roborock 扫地机器人上可用的地图，以及每张地图上已命名房间的详细信息。此动作会返回每张地图的名称，以及每个房间的名称和 ID 编号。

此动作不会移动扫地机器人。

{% include actions/ui_header.md %}

要从自动化或脚本中获取扫地机器人的地图：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要获取其地图的 Roborock 扫地机器人。
6. 在该目标显示的动作中，在 **Roborock** 下，选择 **Get maps**。
7. 选择 **Save**。

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `roborock.get_maps`。一个基本示例如下：

{% example %}
action: |
  action: roborock.get_maps
  target:
    entity_id: vacuum.roborock_s7
  response_variable: vacuum_maps
{% endexample %}

此动作在 YAML 中没有其他选项。

{% include actions/targets.md domain="vacuum" %}

## 响应数据

{% include actions/response.md %}

此动作返回每张地图的名称，以及其上每个房间的名称和 ID 编号。您可以使用房间 ID 来[多次清扫房间](/home-assistant/integrations/roborock/#automation-clean-rooms-more-than-once)。

{% include actions/stuck.md %}

{% include actions/related.md %}
