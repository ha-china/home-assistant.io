---
title: "开始浇水"
action: rachio.start_watering
domain: rachio
description: "启动单个区域、一个日程，或任意数量的智能软管定时器阀门。"
related_actions:
  - rachio.start_multiple_zone_schedule
  - rachio.pause_watering
  - rachio.resume_watering
  - rachio.stop_watering
---

使用此动作开始浇水。你可以运行单个喷灌区域、一个日程，或任意数量的智能软管定时器阀门。若要按各自的运行时间依次运行多个区域，请改用[启动多个区域](/home-assistant/actions/rachio.start_multiple_zone_schedule/)。

{% include actions/ui_header.md %}

要从自动化或脚本中开始浇水：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Rachio: 开始浇水**。
6. 选择你想控制的对象。在 **按目标** 下（参见[目标](#targets)），选择要运行的区域、日程或阀门。你也可以选择一个智能软管定时器基站来运行其所有阀门。
7. 输入 **持续时间**，以分钟为单位。启动日程时请留空。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Duration:
  description: 运行多长时间，以分钟为单位。对于喷灌区域，最大值为 3 小时；对于智能软管定时器，为 24 小时。日程请留空。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `rachio.start_watering`。一个基本示例如下：

{% example %}
action: |
  action: rachio.start_watering
  target:
    entity_id: switch.front_yard
  data:
    duration: 15
{% endexample %}

此示例将运行前院区域 15 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    运行多长时间，以分钟为单位。对于喷灌区域，最大值为 3 小时；
    对于智能软管定时器，为 24 小时。日程请留空。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
