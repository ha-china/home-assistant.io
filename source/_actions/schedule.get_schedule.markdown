---
title: "获取日程"
action: schedule.get_schedule
domain: schedule
response: required
description: "检索一个或多个日程的已配置时间段。"
related_actions:
  - schedule.reload
---

使用此动作读取一个或多个日程的已配置时间段，例如在通知中包含今天的日程。您可以在一次调用中读取多个日程。

{% include actions/ui_header.md %}

要从自动化或脚本中获取日程：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要读取的日程。
6. 在该目标显示的动作中，在 **日程** 下，选择 **获取日程**。
7. 选择 **保存**。

### UI 中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `schedule.get_schedule`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: schedule.get_schedule
  target:
    entity_id:
      - schedule.vacuum_robot
      - schedule.air_purifier
  response_variable: schedules
{% endexample %}

这将返回 `schedule.vacuum_robot` 和 `schedule.air_purifier` 的已配置时间段。

### YAML 中的选项

此动作除了目标之外没有其他 YAML 选项。

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

响应包含您所针对的每个日程实体的一个字段。每个日程有七个字段，对应一周中的每一天（小写），包含已配置时间段的列表。没有任何时间段的日子将返回为空列表。每个时间段都有一个 `from` 和一个 `to` 时间。

响应的简化示例如下：

```yaml
schedule.vacuum_robot:
  monday:
    - from: "09:00:00"
      to: "15:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "09:00:00"
      to: "15:00:00"
  friday: []
  saturday: []
  sunday: []
schedule.air_purifier:
  monday:
    - from: "09:00:00"
      to: "18:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "09:00:00"
      to: "18:00:00"
  friday: []
  saturday:
    - from: "10:30:00"
      to: "12:00:00"
    - from: "14:00:00"
      to: "19:00:00"
  sunday: []
```

然后您可以在后续步骤中使用此响应数据，例如在通知中发送今天的时间段：

```yaml
action: notify.nina
data:
  title: "Today's schedules"
  message: |-
    Your vacuum robot will run today:
    {% raw %}
    {% set today = now().strftime('%A').lower() %}
    {% for event in schedules['schedule.vacuum_robot'][today] %}
    - from {{ event.from }} until {{ event.to }}
    {% endfor %}
    {% endraw %}
```

## 了解更多

- 每一天都以其小写英文名称作为键，例如 `monday`，与您的界面语言无关。
- 没有已配置时间段的日子将返回为空列表。
- [响应数据](/home-assistant/actions/schedule.get_schedule/#response-data)使用与日程的 YAML 配置相同的格式。您可以用它从现有日程创建新日程。具体步骤请参见[复制日程](/home-assistant/integrations/schedule/#copying-a-schedule)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：列出供暖日程的时间块

此自动化使用[按钮辅助元素](/home-assistant/integrations/input_button/)来启动复制，并创建一个包含时间块的持久通知。

- **触发器**：状态改变
  - **实体**：复制供暖日程按钮
- **动作**：日程：获取日程
  - **目标**：供暖日程
  - **响应变量**：`schedules`
- **动作**：持久通知：创建持久通知
  - **标题**：您的供暖日程的时间块
  - **消息**：（列出每天时间块的模板）

{% details "列出日程时间块的 YAML 示例" %}

{% example %}
automation: |
  alias: "List the time blocks of the heating schedule"
  triggers:
    - trigger: state
      entity_id: input_button.copy_heating_schedule
  actions:
    - action: schedule.get_schedule
      target:
        entity_id: schedule.heating
      response_variable: schedules
    - action: persistent_notification.create
      data:
        title: "Time blocks of your heating schedule"
        message: |
          Use these time blocks to create your new schedule.
          {% for day, blocks in schedules['schedule.heating'].items() %}
          {%- set ns = namespace(times=[]) %}
          {%- for block in blocks %}
          {%- set start = block['from'] | string %}
          {%- set end = block['to'] | string %}
          {%- set end = '24:00:00' if end == '23:59:59.999999' else end %}
          {%- set time = start ~ ' to ' ~ end %}
          {%- if block.get('data') %}
          {%- set time = time ~ ' (`' ~ block['data'] | to_json ~ '`)' %}
          {%- endif %}
          {%- set ns.times = ns.times + [time] %}
          {%- endfor %}
          {%- set summary = ns.times | join(', ') or 'no time blocks' -%}
          - **{{ day | capitalize }}**: {{ summary }}
          {% endfor %}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
