---
title: "获取 PIN 码"
action: schlage.get_codes
domain: schlage
response: required
description: "返回存储在 Schlage 锁上的所有 PIN 码。"
related_actions:
  - schlage.add_code
  - schlage.delete_code
---

使用此动作可以检索存储在 Schlage 锁上的所有 PIN 码。例如，你可以在添加或删除某个 PIN 码之前，用它来查看当前设置了哪些 PIN 码。

此动作以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回结果，并且不会对锁进行任何更改。

{% include actions/ui_header.md %}

要在自动化或脚本中获取 PIN 码：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Schlage 锁。
6. 在该目标显示的动作中，在 **Schlage** 下，选择 **获取 PIN 码**。
7. 选择 **保存**。

### 界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `schlage.get_codes`。一个基本示例如下：

{% example %}
action: |
  action: schlage.get_codes
  target:
    entity_id: lock.front_door
  response_variable: codes
{% endexample %}

这会将 `lock.front_door` 的 PIN 码存储在名为 `codes` 的变量中。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

此动作会为每个目标锁返回结果，以实体 ID 为键。对于每把锁，它返回一个以唯一代码标识符为键的已存储 PIN 码映射。每个 PIN 码包含以下字段：

- **name**：PIN 码的名称。
- **code**：PIN 值。
- **access_code_id**：唯一的访问代码标识符。
- **schedule**：此 PIN 的时间表，永久 PIN 为 `null`。

```yaml
lock.front_door:
  93ab517c-0000-0000-0000-000000000000:
    name: Example Person
    code: "3333"
    access_code_id: "93ab517c-0000-0000-0000-000000000000"
    schedule: null
  82958b77-0000-0000-0000-000000000000:
    name: Guest
    code: "1234"
    access_code_id: "82958b77-0000-0000-0000-000000000000"
    schedule:
      type: temporary
      start_datetime: "2026-09-01T15:00:00+00:00"
      end_datetime: "2026-09-01T16:00:00+00:00"
```

### 时间表格式

`schedule` 字段描述 PIN 何时处于活动状态。对于永久 PIN，它为 `null`，否则为以下几种形式之一：

**临时**：通过 `start_datetime` 和 `end_datetime` 字段设置：

```json
{
  "type": "temporary",
  "start_datetime": "2026-09-01T15:00:00+00:00",
  "end_datetime": "2026-09-01T16:00:00+00:00"
}
```

**循环**：通过 Schlage 应用设置的单个循环时间表：

```json
{
  "type": "recurring",
  "days_of_week": {
    "sun": false,
    "mon": true,
    "tue": true,
    "wed": true,
    "thu": true,
    "fri": true,
    "sat": false
  },
  "start_time": "08:00:00",
  "end_time": "17:00:00"
}
```

循环时间表包含以下字段：

- **days_of_week**：每周每天一个布尔值，表示该时间表在当天是否处于活动状态。
- **start_time**：时间表每天开始的时间，格式为 `HH:MM:SS` 的字符串。
- **end_time**：时间表每天结束的时间，格式为 `HH:MM:SS` 的字符串。

**多重循环**：两个时间窗口，同样通过 Schlage 应用设置：

```json
{
  "type": "multi_recurring",
  "windows": [
    {
      "days_of_week": {
        "sun": false,
        "mon": true,
        "tue": true,
        "wed": true,
        "thu": true,
        "fri": true,
        "sat": false
      },
      "start_time": "08:00:00",
      "end_time": "12:00:00"
    },
    {
      "days_of_week": {
        "sun": false,
        "mon": true,
        "tue": true,
        "wed": true,
        "thu": true,
        "fri": true,
        "sat": false
      },
      "start_time": "13:00:00",
      "end_time": "17:00:00"
    }
  ]
}
```

多重循环（multi_recurring）时间表中的每个窗口使用与循环时间表相同的字段。

循环和多重循环时间表通过 Schlage 应用配置，无法通过 Home Assistant 服务动作设置。

## 注意事项

- 只有管理员才能运行此动作。自动化仍然可以运行它，但由非管理员用户启动的脚本则不行。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
