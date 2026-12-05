---
title: "获取时间表"
action: eurotronic_cometblue.get_schedule
domain: eurotronic_cometblue
response: required
description: 检索一个或多个设备已配置的供暖时间段。
since: "2026.7"
related_actions:
  - eurotronic_cometblue.set_schedule
---

**Eurotronic Comet Blue: Get schedule**（获取时间表）动作会从 Eurotronic Comet Blue 温控器中检索当前的时间表。

在时间表生效的时间段内，设备会自动尝试达到**舒适（Comfort）**预设。在非生效时间段，则使用**节能（Eco）**预设。

您可以在自动化和脚本中使用此动作，也可以在 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 中使用它来查看当前的时间表。

{% include actions/ui_header.md %}

要从自动化或脚本中检索设备时间表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当（When）**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行（Then do）**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Eurotronic Comet Blue: Get schedule**。
6. 选择您想要控制的对象。在**按目标（By target）**下（参见[目标](#targets)），选择一个或多个温控器。
7. 输入响应变量的名称，以便在后续步骤中使用该时间表。
8. 选择**保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `eurotronic_cometblue.get_schedule`。一个基本示例如下：

{% example %}
action: |
  action: eurotronic_cometblue.get_schedule
  target:
    entity_id: climate.kitchen
  response_variable: my_schedule
{% endexample %}

这会从 `climate.kitchen` 加载当前时间表，并将其存储在响应变量 `my_schedule` 中。

{% include actions/targets.md entity_type="Eurotronic Comet Blue thermostat" example="climate.kitchen" %}

## 响应数据

{% include actions/response.md %}

## 谨记

响应数据中，每个目标气候（climate）实体对应一个顶层字段。

每个实体包含七个字段，分别对应一周中的每一天（小写）。每天包含一个时间段列表。未配置任何供暖时间表的日期将返回空列表。

```yaml
climate.kitchen:
  monday:
    - from: "07:00:00"
      to: "09:00:00"
    - from: "17:00:00"
      to: "22:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "07:00:00"
      to: "09:00:00"
  friday:
    - from: "07:00:00"
      to: "09:00:00"
  saturday:
    - from: "09:00:00"
      to: "12:00:00"
  sunday: []
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
