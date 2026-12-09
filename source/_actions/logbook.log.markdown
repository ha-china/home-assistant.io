---
title: "记录活动"
action: logbook.log
domain: logbook
description: "向活动面板添加自定义条目。"
---

使用此动作向 {% my logbook title="**活动**面板" %} 写入一条自定义条目。当你希望在家中的活动历史中记录一个有意义、但 Home Assistant 不会自动记录的事件时，这很有用。例如，可以用它记录某个自定义脚本完成了任务、触发了手动覆盖，或记录一条值得长期跟踪的条件说明。

{% include actions/ui_header.md %}

要从自动化或脚本向活动面板添加自定义条目：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **活动：记录活动**。
6. 为条目输入 **名称** 和 **消息**。
7. 可选：选择一个 **实体** 将该条目关联到特定实体，并输入一个 **域** 为条目分配集成图标。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Name:
  description: 作为活动条目主题显示的名称。
  required: true
Message:
  description: 作为活动条目正文显示的消息。
  required: true
Entity:
  description: 要与活动条目关联的实体。设置后，按该实体筛选 **活动**面板时，该条目会显示出来。
  required: false
Domain:
  description: 要与条目关联的集成域。控制 **活动**面板中条目旁边显示的图标。例如，`light` 显示灯泡图标。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `logbook.log`。一个基本示例如下：

{% example %}
action: |
  action: logbook.log
  data:
    name: Kitchen
    message: is being used
{% endexample %}

这会向 **活动**面板写入一条主题为“Kitchen”、消息为“is being used”的条目。

### YAML 中的选项

{% options_yaml %}
name:
  description: 作为活动条目主题显示的名称。
  required: true
  type: string
message:
  description: 作为活动条目正文显示的消息。
  required: true
  type: string
entity_id:
  description: >
    要与活动条目关联的实体。设置后，按该实体筛选 **活动**面板时，该条目
    会显示出来。
  required: false
  type: string
domain:
  description: >
    要与条目关联的集成域。控制 **活动**面板中条目旁边显示的图标。
    例如，`light` 显示灯泡图标，`climate` 显示温控器图标。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- **实体** 和 **域** 字段彼此独立，也就是说你可以只填写其中一个。设置 **实体** 会将条目关联到该实体，使其在按该实体筛选 **活动**面板时显示。设置 **域** 仅控制条目旁边显示的图标，不会将其关联到特定实体。
- 使用此动作添加的条目会与自动记录的状态变化一起显示在 **活动**面板中。它们遵循与其他任何活动条目相同的保留设置。如果你的记录器设置为保留 10 天历史，自定义条目也会在 10 天后被删除。
- 如果你将 **实体** 和 **域** 留空，条目将显示在 logbook 域下。请确保 logbook 域未在你的 **活动** [筛选配置](/home-assistant/integrations/logbook/#configure-filter) 中被排除，否则该条目将不会显示在面板中。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在灌溉阀门运行时间过长时记录

当花园灌溉阀门已打开超过 30 分钟时，关闭它并向 **活动**面板写入一条自定义条目记录该事件。这样你就能在 **活动**面板中为每次触发安全切断留下永久、可搜索的记录，这对于发现诸如阀门反复未按计划关闭之类的规律很有用。

- **触发器**：状态变化
  - **实体**：花园灌溉（`valve.garden_irrigation`）
  - **到**：打开
  - **持续至少**：`0:30:00`
- **动作**：关闭阀门
  - **目标**：花园灌溉
- **动作**：活动：记录活动
  - **名称**：花园灌溉阀门
  - **消息**：在保持打开 30 分钟后自动关闭。
  - **实体**：花园灌溉（`valve.garden_irrigation`）
  - **域**：`valve`

{% details "记录自动灌溉切断的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close irrigation valve and log if open too long"
  triggers:
    - trigger: state
      entity_id: valve.garden_irrigation
      to: "open"
      for:
        minutes: 30
  actions:
    - action: valve.close_valve
      target:
        entity_id: valve.garden_irrigation
    - action: logbook.log
      data:
        name: Garden irrigation valve
        message: >-
          Closed automatically after staying open for 30 minutes.
        entity_id: valve.garden_irrigation
        domain: valve
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
