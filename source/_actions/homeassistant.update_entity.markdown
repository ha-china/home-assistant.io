---
title: "更新实体"
action: homeassistant.update_entity
domain: homeassistant
description: "强制一个或多个实体立即刷新其数据。"
related_actions:
  - homeassistant.reload_config_entry
---

使用此动作可强制一个或多个实体立即刷新其数据，而无需等待下一次计划更新。常见用法是从仅每隔几分钟轮询一次的传感器获取最新读数，例如在自动化读取其值之前。

此动作只是请求实体现在更新。它不会改变实体自行更新的频率。

{% include actions/ui_header.md %}

要从自动化或脚本更新实体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core Integration: Update entity**。
6. 在 **要更新的实体** 下，选择一个或多个要刷新的实体。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Entities to update:
  description: 一个或多个要立即刷新的实体。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `homeassistant.update_entity`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.update_entity
  data:
    entity_id:
      - sensor.outdoor_temperature
      - sensor.living_room_humidity
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 一个或多个要立即刷新的实体。
  required: true
  type: list
{% endoptions_yaml %}

## 此动作对轮询实体和推送实体的工作方式

每个实体都由某个集成提供，而由该集成决定实体如何获取其数据。
轮询实体获取数据，是因为集成定期向设备或服务请求数据。推送实体则在设备或服务发送数据时获取其数据。
此动作请求实体所属的集成立即更新它，因此当该实体支持按需更新时它就有效，这在轮询实体中很常见。某些集成同时支持推送更新和按需轮询。
实体能否刷新取决于集成的实现，而不仅仅取决于它是否接收推送数据。

要了解你的实体是轮询还是推送数据，请[查看实体如何获取其数据](/home-assistant/common-tasks/general/#checking-how-an-entity-gets-its-data)。

如果你对不进行轮询的实体使用此动作，具体会发生什么取决于其集成的构建方式，可能是以下情况之一：

- 什么也不发生。该实体会忽略该请求。
- Home Assistant 会向日志写入错误，且该实体不会被刷新。

在这两种情况下，动作本身不会失败，你选择的其他实体仍会更新。

## 须知

- 此动作请求立即更新。实体的正常更新计划保持不变。
- 仅对 Home Assistant {% term polling polls %} 的实体使用此动作。有关详细信息，请参阅[此动作对轮询实体和推送实体的工作方式](#how-this-action-works-for-polled-and-pushed-entities)。
- 要按你自己的计划刷新轮询实体，请参阅[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

{% include actions/stuck.md %}

{% include actions/related.md %}
