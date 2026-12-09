---
title: "收到 Z-Wave JS 事件"
trigger: zwave_js.event
domain: zwave_js
description: "在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。"
related_triggers:
  - zwave_js.value_updated
  - event
---

**收到 Z-Wave JS 事件**触发器会在 Z-Wave JS 控制器、驱动或节点事件上触发。使用它可以对 Z-Wave JS 层报告、但 Home Assistant 不会作为常规状态变化呈现的事件做出反应。

此触发器适用于以下场景：

- 您想对控制器或驱动生命周期事件做出反应，例如包含（inclusion）或访谈（interview）进度。
- 您想对未作为实体状态公开的节点事件做出反应。
- 您需要按名称（以及可选地按事件数据）匹配特定事件。

系统会根据所有已知事件类型进行严格校验。如果您遇到不支持的事件类型，请在 [`home-assistant/core`](https://github.com/home-assistant/core/issues) 仓库中提交 GitHub issue。

{% include triggers/ui_header.md %}

要在自动化中使用**收到 Z-Wave JS 事件**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 搜索**收到 Z-Wave JS 事件**并选择它。
5. 在**事件来源**下，选择您要监听的是**控制器**、**驱动**还是**节点**事件。
6. 将触发器指向应发出事件的对象：
   - 对于**节点**事件，选择**设备**、**实体**或两者。
   - 对于**控制器**或**驱动**事件，改为选择一个**配置条目**，并将设备和实体留空。
7. 在**事件**下，输入事件名称，例如 `interview failed`。
8. 可选地设置**事件数据**以匹配特定字段，如果您只想匹配嵌套映射的子集，请开启**部分字典匹配**。
9. 选择**保存**。

### 界面中的选项

{% options_ui %}
Event source:
  description: |
    发出事件的层：

    - **控制器**：来自 Z-Wave 控制器的事件，例如包含进度。
    - **驱动**：来自 Z-Wave JS 驱动本身的事件。
    - **节点**：来自特定节点的事件。
Config entry:
  description: 要监听的 Z-Wave 配置条目。用于**控制器**和**驱动**事件，而不是设备和实体。
Devices:
  description: 要监听其节点事件的 Z-Wave 设备。用于**节点**事件。
Entities:
  description: 要监听其所属设备的实体。用于**节点**事件。
Event:
  description: 要匹配的事件名称，例如 `value notification`。
Event data:
  description: 要匹配的事件数据。只有当事件数据匹配时触发器才会触发。
Partial dictionary match:
  description: 仅匹配嵌套映射中列出的键，而不是整个映射。默认关闭。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zwave_js.event`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zwave_js.event
  device_id: 45d7d3230dbb7441473ec883dab294d4
  event_source: node
  event: "interview failed"
{% endexample %}

当目标设备报告 `interview failed` 事件时，此触发器会触发。

### YAML 中的选项

对于 `node` 事件，必须至少设置 `device_id` 或 `entity_id` 之一。对于 `controller` 和 `driver` 事件，则必须设置 `config_entry_id`。

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `zwave_js.event`。
  required: true
  type: string
event_source:
  description: 事件来源。为 `node`、`controller` 或 `driver` 之一。
  required: true
  type: string
event:
  description: "事件名称。可用事件请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/)。"
  required: true
  type: string
device_id:
  description: 要监听的 Z-Wave 设备的一个或多个设备 ID。当未设置 `entity_id` 时，`node` 事件必需。
  required: false
  type: [string, list]
entity_id:
  description: 要监听其所属设备的一个或多个实体 ID。当未设置 `device_id` 时，`node` 事件必需。
  required: false
  type: [string, list]
config_entry_id:
  description: Z-Wave 网络的配置条目 ID。`controller` 和 `driver` 事件必需。
  required: false
  type: string
event_data:
  description: 必须匹配才能触发触发器的事件数据字段映射。
  required: false
  type: map
partial_dict_match:
  description: 当为 `true` 时，只需匹配 `event_data` 中列出的字段。实际事件中的其他字段将被忽略。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- 事件名称和事件数据的结构来自 Z-Wave JS。可用字段的集合取决于具体事件。
- 当事件包含嵌套字段（例如 `event_data` 内的 `args` 映射）时，如果您只想匹配这些字段的子集，请使用 `partial_dict_match: true`。
- 节点事件需要至少一个设备或实体。控制器和驱动事件则不能有，而是使用配置条目。

### 可用的触发器数据

除了[标准自动化触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，此触发器还公开以下模板变量：

- `trigger.device_id`：设备注册表中该设备的设备 ID。仅对 `node` 事件提供。
- `trigger.node_id`：Z-Wave 节点 ID。仅对 `node` 事件提供。
- `trigger.event_source`：事件来源（`node`、`controller` 或 `driver`）。
- `trigger.event`：事件名称。
- `trigger.event_data`：事件中包含的任何数据。

{% include triggers/more_examples.md %}

### 自动化：节点访谈失败时通知

当列出的设备之一报告 `interview failed` 事件、且失败为最终失败时，此自动化会触发。

- **触发器**：收到 Z-Wave JS 事件
  - **设备**：车库门锁
  - **实体**：`lock.front_lock`、`lock.back_door`
  - **事件来源**：`node`
  - **事件**：`interview failed`
  - **事件数据**：`args.isFinal: true`，并启用**部分字典匹配**
- **动作**：发送通知消息

{% details "YAML example for a final interview failure notification" %}

{% example %}
automation: |
  alias: "Notify on Z-Wave interview failure"
  triggers:
    - trigger: zwave_js.event
      device_id: 45d7d3230dbb7441473ec883dab294d4
      entity_id:
        - lock.front_lock
        - lock.back_door
      event_source: node
      event: "interview failed"
      event_data:
        args:
          isFinal: true
      partial_dict_match: true
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A Z-Wave node failed its interview."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
