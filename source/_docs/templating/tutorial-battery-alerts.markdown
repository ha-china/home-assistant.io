---
title: "教程：设备需要更换电池时收到通知"
description: "一步步构建一个每日通知，列出电量不足的设备。"
related:
  - docs: /docs/templating/loops-and-conditions/
    title: 循环与条件
  - docs: /docs/templating/patterns/
    title: 常见模板模式
  - docs: /template-functions/selectattr/
    title: "`selectattr` 过滤器"
  - docs: /template-functions/float/
    title: "`float` 过滤器"
  - docs: /integrations/notify/
    title: 通知（Notify）动作
---

在本教程中，你将构建一个每日通知，告诉你哪些设备需要更换电池。它会检查你家中所有的电池传感器，筛选出低于你设定阈值的那些，然后发送一条消息，列出每个设备及其所在位置和当前电量百分比。

这是 Home Assistant 社区中最受欢迎的模板之一，也是一个很好的入门级实战模板。你将学习如何遍历一组传感器、按状态筛选、构建列表以及格式化消息。这些技能都可以应用到之后要编写的许多其他模板中。

如果你只想了解电池状态概览，可以打开 {% my maintenance title="**维护**仪表盘" %}。它无需自动化即可显示哪些电池需要关注。

## 你将构建的内容

一条每天早上送达的通知，消息类似这样：

```text
2 devices need new batteries: Front door lock in Hallway (15%), Motion sensor in Kitchen (12%).
```

如果一切正常，你会收到一条令人安心的消息：

```text
All batteries are healthy.
```

## 开始之前

你需要：

- 至少一台通过 Home Assistant 报告电量百分比的电池供电设备。Zigbee、Z-Wave 和 Matter 设备通常会自动完成此操作。
- 在手机上设置好的通知服务，通常是 [Home Assistant Companion 应用](/home-assistant/integrations/mobile_app/)。下面的示例使用 `notify.send_message`。到时请将 `notify.my_device` 中的 `my_device` 替换为你自己的目标。
- 五分钟时间，并打开[模板编辑器](/home-assistant/docs/templating/debugging/#the-template-editor)。

## 步骤 1：查看你的电池传感器

在编写任何模板之前，先了解你要处理的内容会很有帮助。打开 {% my tools_states title="**设置** > **工具** > **状态**" %} 并按 `battery` 筛选。

<!-- screenshot placeholder: Tools > States filtered to battery sensors -->

你应该会看到属性中带有 `device_class: battery` 的电池实体。数值型 `sensor` 实体会在状态列中显示一个数字（如 `85` 或 `12`）。这些就是下面主模板所使用的实体。如果没有出现电池实体，说明你的设备没有以 `battery` 设备类别暴露电池信息。

有些设备通过带有 `battery` 设备类别的 `binary_sensor` 来暴露电池状态。这些实体在电量低时报告 `on`，否则报告 `off`。本教程重点介绍数值型 `sensor` 实体，但[进一步探索](#going-further)部分会展示如何同时包含低电量二进制传感器。

## 步骤 2：列出低电量设备

打开 {% my tools_template title="**设置** > **工具** > **模板**" %} 并粘贴以下内容：

{% example %}
template: |
  {% set low = namespace(batteries=[]) %}
  {% for sensor in states.sensor
    | selectattr('attributes.device_class', 'eq', 'battery')
    | rejectattr('state', 'in', ['unknown', 'unavailable']) %}
    {% if sensor.state | float(100) < 20 %}
      {% set device = device_name(sensor.entity_id) or sensor.name %}
      {% set low.batteries = low.batteries + [device] %}
    {% endif %}
  {% endfor %}
  {{ low.batteries }}
output: "['Front door lock', 'Motion sensor', 'Bedroom sensor']"
{% endexample %}

从左到右阅读：

1. 创建一个名为 `low` 的命名空间（namespace），其中包含一个空的 `batteries` 列表。
2. 对于每个 `device_class` 为 `battery` 的传感器，跳过任何处于 `unknown` 或 `unavailable` 状态的传感器……
3. 如果其状态（转换为数字后）低于 `20`……
4. 将该传感器的**设备**名称添加到 `low.batteries` 中。

为什么使用设备名称？在现代 Home Assistant 命名方式下，电池传感器自身的名称通常只是“Battery”，这在通知中没什么帮助。[`device_name`](/home-assistant/template-functions/device_name/) 函数会返回传感器所附属设备的友好名称（如“Front door lock”或“Motion sensor”）。有些传感器不属于任何设备，例如你作为辅助元素（helper）创建的电池传感器。对于这些传感器，`device_name` 会返回 `None`，因此 `or sensor.name` 会改用传感器自身的名称。

你应该会看到一份电量不足的设备名称列表。如果列表为空，可以临时提高阈值（把 `20` 改成 `100`）来确认模板是否正常工作。

{% note %}
在 `for` 循环内部设置的变量在循环外不会保留，因此 `low` 是用 [`namespace`](/home-assistant/template-functions/namespace/) 创建的。正是这个对象的属性（`low.batteries`）可以在循环内更新，并在循环结束后仍保留完整列表。有关此特性的更多信息，请参阅[循环与条件](/home-assistant/docs/templating/loops-and-conditions/)。
{% endnote %}

## 步骤 3：格式化消息

一个光秃秃的列表并不是你想发送到手机上的内容。添加设备所在的区域、当前电量，并把结果变成一句友好的话。将模板替换为：

{% example %}
template: |
  {% set low = namespace(batteries=[]) %}
  {% for sensor in states.sensor
     | selectattr('attributes.device_class', 'eq', 'battery')
     | rejectattr('state', 'in', ['unknown', 'unavailable']) %}
    {% if sensor.state | float(100) < 20 %}
      {% set device = device_name(sensor.entity_id) or sensor.name %}
      {% set area = area_name(sensor.entity_id) %}
      {% set label = device ~ (' in ' ~ area if area else '')
         ~ ' (' ~ sensor.state ~ '%)' %}
      {% set low.batteries = low.batteries + [label] %}
    {% endif %}
  {% endfor %}
  {% if low.batteries | count == 0 %}
    All batteries are healthy.
  {% elif low.batteries | count == 1 %}
    1 device needs a new battery: {{ low.batteries[0] }}.
  {% else %}
    {{ low.batteries | count }} devices need new batteries: {{
       low.batteries | join(', ') }}.
  {% endif %}
output: |-
  3 devices need new batteries: Front door lock in Hallway (15%),
  Motion sensor in Kitchen (12%), Window sensor in Bedroom (8%).
{% endexample %}

与上一步相比有几处变化：

- 两个辅助变量：[`device_name`](/home-assistant/template-functions/device_name/) 返回设备的友好名称，[`area_name`](/home-assistant/template-functions/area_name/) 返回设备所分配到的{% term area %}的名称。
- `label` 为每个设备构建一段格式化文本，组合设备名称、区域（仅在已设置时）和电池百分比。`~` 符号用于拼接文本。
- [`if`/`elif`/`else`](/home-assistant/docs/templating/loops-and-conditions/#multiple-paths-with-elif) 根据列表中的条目数量在三种消息之间进行选择。没有低电量设备时发送友好的“一切正常”消息。只有一个低电量设备时使用单数措辞。两个或更多时输出用逗号连接的完整列表。

试着修改模板。更改阈值、去掉 `%`、重新组织消息措辞。模板编辑器会随你的输入实时更新，因此你可以立即看到每次修改的结果。

## 步骤 4：创建自动化

现在把这个模板变成一个真正的自动化。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 选择**创建自动化**，然后选择**创建新自动化**。
3. 为其命名：`Low battery notification`。

### 添加触发器

你希望它每天早上运行一次。

1. 在**当（When）**下，选择**添加触发器**。
2. 选择**时间**。
3. 将时间设置为一个合理的时间，例如 `09:00:00`。

### 添加动作

1. 在**然后做（Then do）**下，选择**添加动作**。
2. 选择**执行动作（Perform Action）**，然后选择你的 `notify` 动作（如 `notify.send_message`）。
3. 在消息字段中填入你在步骤 3 中构建的模板。

在 YAML 中，该动作如下所示：

{% example %}
action: |
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Battery check"
      message: >
        {% set low = namespace(batteries=[]) %}
        {% for sensor in states.sensor
           | selectattr('attributes.device_class', 'eq', 'battery')
           | rejectattr('state', 'in', ['unknown', 'unavailable']) %}
          {% if sensor.state | float(100) < 20 %}
            {% set device = device_name(sensor.entity_id) or sensor.name %}
            {% set area = area_name(sensor.entity_id) %}
            {% set label = device ~ (' in ' ~ area if area else '')
               ~ ' (' ~ sensor.state ~ '%)' %}
            {% set low.batteries = low.batteries + [label] %}
          {% endif %}
        {% endfor %}
        {% if low.batteries | count == 0 %}
          All batteries are healthy.
        {% elif low.batteries | count == 1 %}
          1 device needs a new battery: {{ low.batteries[0] }}.
        {% else %}
          {{ low.batteries | count }} devices need new batteries: {{
             low.batteries | join(', ') }}.
        {% endif %}
{% endexample %}

4. 保存自动化。

## 步骤 5：测试它

你肯定不想等到明天早上才知道它是否有效。

1. 打开你的自动化。
2. 选择**运行**按钮（或使用三点菜单并选择**运行动作**）。

通知应该会在几秒钟内到达你的手机。如果没有，请检查 `notify` 动作名称是否与你系统中的名称一致，并查看自动化的追踪（trace）信息以寻找线索。

## 进一步探索

几种进一步改进的方式：

- **“正常”时保持安静**。当列表为空时完全跳过通知。把“一切正常”消息放在一个什么都不做的 [`if`](/home-assistant/docs/templating/loops-and-conditions/#conditions-with-if) 分支中，或者在通知动作之前使用模板条件。
- **不同的阈值**。将 `20` 替换为一个辅助元素输入，这样你就可以从仪表盘上调整阈值，而无需编辑自动化。
- **每周而不是每天**。将时间触发器改为更具体的计划，例如“每周一早上 9 点”。
- **包含不可用设备**。当前模板会跳过处于 `unknown` 或 `unavailable` 状态的传感器，但这些状态可能意味着电池完全耗尽。你可以为离线设备添加第二个列表，并在消息中提及它们。
- **按百分比排序**。如果你有很多设备，可以按电量消耗最多的设备排在最前面的方式对列表排序，这样你就知道该先更换哪个。

### 包含低电量二进制传感器

有些设备只报告电池是否电量不足。要包含带有 `battery` 设备类别的 `binary_sensor` 实体，请在数值型电池传感器循环之后、最终消息格式化之前添加这个循环：

{% example %}
template: |
  {% for binary_sensor in states.binary_sensor
     | selectattr('attributes.device_class', 'eq', 'battery')
     | selectattr('state', 'eq', 'on') %}
    {% set device = device_name(binary_sensor.entity_id)
       or binary_sensor.name %}
    {% set area = area_name(binary_sensor.entity_id) %}
    {% set label = device ~ (' in ' ~ area if area else '')
       ~ ' (Low)' %}
    {% set low.batteries = low.batteries + [label] %}
  {% endfor %}
{% endexample %}

`on` 状态表示电池电量低，因此只有需要关注的二进制传感器才会被添加到现有的 `low.batteries` 列表中。

### 排除特定的电池实体

如果某个电池实体不应出现在通知中，请在循环之前创建一个要排除的实体 ID 列表：

{% example %}
template: |
  {% set excluded_entities = [
    'sensor.garage_battery',
    'binary_sensor.attic_low_battery'
  ] %}
{% endexample %}

然后在每个电池循环中 `device_class` 过滤器之后添加 `| rejectattr('entity_id', 'in', excluded_entities)`。

这样既保持了模板的通用性，又可以忽略那些不代表可更换设备电池的电池实体。

## 下一步

- [循环与条件](/home-assistant/docs/templating/loops-and-conditions/)页面解释了这里使用的 `for` 循环和 `if`/`elif`/`else`。
- [常见模板模式](/home-assistant/docs/templating/patterns/)页面有更多类似菜谱的示例。
- 接下来可以尝试[教程：在仪表盘上显示家中平均温度](/home-assistant/docs/templating/tutorial-average-temperature/)，学习如何构建模板{% term sensor %}。
