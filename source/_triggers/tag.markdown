---
title: "标签（Tag）"
trigger: tag
domain: tag
description: "当标签被扫描时触发。"
related_triggers:
  - event
---

当标签被扫描时，**标签（Tag）**触发器会触发。使用它可以通过 NFC 标签、标签读取器或其他在 Home Assistant 中触发标签扫描的集成来启动自动化。

{% include triggers/ui_header.md %}

要通过标签创建自动化：

1. 进入 **设置** > **标签**。
2. 打开要使用的标签的操作菜单。
3. 选择 **创建自动化**。

要在自动化编辑器中使用此触发器：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当……时** 部分，选择 **添加触发器**。
4. 选择要添加的触发器类型。
5. 选择 **标签**。
6. 在 **标签** 中，选择应启动自动化的标签。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Tag:
  description: 扫描后启动自动化的标签。
  required: true
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: tag`。一个基本示例如下：

{% example %}
trigger: |
  trigger: tag
  tag_id: "A7-6B-90-5F"
{% endexample %}

当 ID 为 `A7-6B-90-5F` 的标签被扫描时，此配置会运行。

要仅在标签被特定设备或扫描器扫描时触发，请添加 `device_id`。

{% example %}
trigger: |
  trigger: tag
  tag_id: "A7-6B-90-5F"
  device_id: 0e19cd3cf2b311ea88f469a7512c307d
{% endexample %}

您也可以提供多个标签 ID 或设备 ID。

{% example %}
trigger: |
  trigger: tag
  tag_id:
    - "A7-6B-90-5F"
    - "04-B1-C6-62-2F-64-80"
  device_id:
    - 0e19cd3cf2b311ea88f469a7512c307d
    - 1234567890abcdef1234567890abcdef
{% endexample %}

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `tag`。
  required: true
  type: string
tag_id:
  description: 要监听的标签 ID。可以使用一个标签 ID 或标签 ID 列表。
  required: true
  type: [string, list]
device_id:
  description: 必须扫描该标签的设备或扫描器的 ID。可以使用一个设备 ID 或设备 ID 列表。如果省略，任何扫描该标签的设备都可以启动自动化。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 此触发器监听 `tag_scanned` 事件。
- 在 YAML 中，`device_id` 将触发器限制为来自特定设备或扫描器的扫描。
- 可视化编辑器允许您选择标签。要通过 `device_id` 限制触发器，请在 YAML 中编辑自动化。

{% include triggers/try_it.md %}

对于此触发器，扫描您选择的标签以测试自动化。要查看标签扫描数据，请打开 {% my tools_events title="**设置** > **工具** > **事件**" %}，选择 **监听事件**，并订阅 `tag_scanned`。

{% include triggers/more_examples.md %}

### 自动化：扫描标签时打开灯

将标签放置在入口或房间附近，扫描它即可打开灯。

- **触发器**：标签
  - **标签**：入口标签
- **动作**：打开灯
  - **目标**：入口灯

{% details "扫描标签时打开灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the entry light from a tag"
  triggers:
    - trigger: tag
      tag_id: "A7-6B-90-5F"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entry
{% endexample %}

{% enddetails %}

### 自动化：仅当特定扫描器读取标签时运行动作

如果多个设备可以扫描同一个标签，请在 YAML 中使用 `device_id`，使其仅在特定扫描器读取标签时运行自动化。

- **触发器**：标签
  - **标签**：音乐标签
  - device_id: 0e19cd3cf2b311ea88f469a7512c307d（在 YAML 中添加）
- **动作**：打开开关
  - **目标**：音乐播放器电源

{% details "从特定标签扫描器运行动作的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on music from the living room tag reader"
  triggers:
    - trigger: tag
      tag_id: "A7-6B-90-5F"
      device_id: 0e19cd3cf2b311ea88f469a7512c307d
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.music_player_power
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
