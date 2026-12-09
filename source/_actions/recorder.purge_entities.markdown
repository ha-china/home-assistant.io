---
title: "清除 Recorder 实体"
action: recorder.purge_entities
domain: recorder
description: "删除特定实体、域或匹配模式所对应的已记录数据。"
related_actions:
  - recorder.purge
  - recorder.enable
  - recorder.disable
  - recorder.get_statistics
---

使用此动作可以删除特定实体、整个域，或匹配某个模式的实体所对应的已记录数据。当少数频繁更新的实体占据了数据库的大部分空间时（例如每隔几秒就上报一次数据的传感器），此动作非常实用，您可以在不影响其他数据的情况下清除它们的历史记录。

您必须至少提供 entities、domains 或 entity globs 选项中的一项。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中清除实体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Recorder: Purge Recorder entities**。
6. 设置您想要使用的选项。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Entities to remove:
  description: 要从数据库中删除其数据的实体。
  required: false
Domains to remove:
  description: 要从数据库中删除其全部数据的域，例如 sun。
  required: false
Entity globs to remove:
  description: 用于选择要删除其数据的实体的 Glob 模式，例如 sensor.weather_*。
  required: false
Days to keep:
  description: 匹配数据要保留的历史记录天数，从今天往前计算。默认值 0 天表示立即删除所有匹配的数据。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `recorder.purge_entities`。一个基本示例如下：

{% example %}
action: |
  action: recorder.purge_entities
  data:
    entity_id: sensor.power_sensor_0
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要从数据库中删除其数据的实体。
  required: false
  type: list
domains:
  description: 要从数据库中删除其全部数据的域，例如 sun。
  required: false
  type: list
entity_globs:
  description: 用于选择要删除其数据的实体的 Glob 模式，例如 sensor.weather_*。
  required: false
  type: list
keep_days:
  description: 匹配数据要保留的历史记录天数，从今天往前计算。默认值 0 天表示立即删除所有匹配的数据。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

## 了解更多

- 您必须至少提供 `entity_id`、`domains` 或 `entity_globs` 中的一项。您可以组合使用它们，以精确选择要删除的内容。
- 若要根据时间而非特定实体来清理整个数据库，请使用 [清除 Recorder 数据库](/home-assistant/actions/recorder.purge/) 动作。

{% include actions/more_examples.md %}

### 自动化：每晚删除频繁上报的传感器的数据

如果某个传感器上报非常频繁并占满了您的数据库，您可以按计划删除其较旧的数据。此示例每天 04:15 删除 `sensor.power_sensor_0` 超过 5 天的历史记录。

{% example %}
automation: |
  alias: "Purge noisy power sensor"
  triggers:
    - trigger: time
      at: "04:15:00"
  actions:
    - action: recorder.purge_entities
      data:
        keep_days: 5
        entity_id: sensor.power_sensor_0
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
