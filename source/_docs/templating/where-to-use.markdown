---
title: "在哪里使用模板"
description: "了解 Home Assistant 中可以使用模板的地方。"
related:
  - docs: /template-functions/states/
    title: "`states` 函数"
  - docs: /template-functions/from_json/
    title: "`from_json` 函数"
  - docs: /docs/templating/yaml/
    title: YAML 中的模板
  - docs: /integrations/template/
    title: Template 集成
  - docs: /integrations/mqtt/
    title: MQTT 集成
---

了解了什么是模板之后，下一个问题通常是“我到底该把它放在哪里？”。当你编写带有实时传感器数值的通知、根据家中当前状态触发自动化，或者从多个实体构建仪表盘上的数字时，你就会用到模板。模板出现在 Home Assistant 的许多地方，本页将介绍最常见的几种场景，让你在遇到时能够认出它们。

你不需要把这些背下来。当你实际构建东西、需要记住哪个字段接受模板时，再回来查阅即可。

## 自动化和脚本动作

大多数动作都接受模板作为其数据值。你可以用它们来撰写消息、选择目标，或根据家中当前状态调整行为。

{% example %}
automation: |
  - alias: "Goodnight message"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: >
            Goodnight.
            {{ states('sensor.front_door') | capitalize }} front door, and
            {{ states.light | selectattr('state', 'eq', 'on') | list | count }}
            lights still on.
output: "Goodnight. Closed front door, and 3 lights still on."
{% endexample %}

## 自动化条件

[模板条件（Template condition）](/home-assistant/conditions/template/)让自动化根据你能写出的任何测试来决定是否继续执行。模板最终需要得出 `True` 或 `False`，只有答案为 `True` 时自动化才会继续。

{% example %}
condition: |
  conditions:
    - condition: template
      value_template: >
        {{ states('sensor.outdoor_temperature') | float(0) < 5 }}
output: "True (when the outdoor temperature is below 5°C)"
{% endexample %}

## 自动化触发器

[模板触发器（template trigger）](/home-assistant/triggers/template/)在模板从假变为真时做出反应。这让你能够对没有任何单一实体能表示的条件做出响应。

{% example %}
trigger: |
  triggers:
    - trigger: template
      value_template: >
        {{
          states('sensor.washing_machine_power') | float(0) < 5
          and states('sensor.washing_machine_power') | float(0) > 0
        }}
output: "True (fires when the washing machine power drops between 0 and 5 W)"
{% endexample %}

## 受限模板

少数字段只接受受限模板，例如 `trigger_variables` 以及触发器和条件的 `enabled` 选项。受限模板无法读取你家的状态或当前时间。关于受限模板可以使用的内容，以及哪些字段使用受限模板，请参阅[受限模板](/home-assistant/docs/templating/limited-templates/)。

## 模板实体

[Template 集成](/home-assistant/integrations/template/)让你可以创建其值由其他实体计算得出的 {% term entities %}。模板 {% term sensors %}、二进制传感器、开关等完全由模板定义。

{% example %}
automation: |
  template:
    - sensor:
        - name: "Lights on"
          state: >
            {{ states.light | selectattr('state', 'eq', 'on') | list | count }}
output: "5 (the sensor reports the number of lights currently on)"
{% endexample %}

## 通知

[notify 动作](/home-assistant/integrations/notify/)接受用于标题、消息以及通常其他字段的模板。这是使用模板最常见的地方之一，因为它能把固定的通知变成个性化的、感知上下文的消息。

{% example %}
action: |
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Door alert"
      message: >
        {{ trigger.to_state.name }} was opened at
        {{ now().strftime('%H:%M') }}.
output: "Front door was opened at 14:32."
{% endexample %}

## REST 和命令行传感器

[`rest`](/home-assistant/integrations/rest/) 和 [`command_line`](/home-assistant/integrations/command_line/) 传感器使用模板从它们收到的原始响应中提取值。这就是你把 JSON 回复或命令输出转换成可用的 {% term sensor %} 的方式。

{% example %}
automation: |
  sensor:
    - platform: rest
      resource: https://api.example.com/weather
      name: "Outside humidity"
      value_template: "{{ value_json.current.humidity }}"
      unit_of_measurement: "%"
output: "72 (extracted from the JSON field current.humidity)"
{% endexample %}

## MQTT

[MQTT 集成](/home-assistant/integrations/mqtt/)接受用于主题、载荷和值提取的模板。传入的载荷通常是 JSON，因此模板会提取你需要的字段。

{% example %}
automation: |
  mqtt:
    sensor:
      - name: "Garden moisture"
        state_topic: "garden/sensor/moisture"
        value_template: "{{ value_json.moisture }}"
        unit_of_measurement: "%"
output: "45 (extracted from an MQTT payload like {\"moisture\": 45})"
{% endexample %}

MQTT 使用两种模板。**值模板（value template）**将传入的载荷转换为实体状态或属性。**命令模板（command template）**将动作转换为设备所期望的传出载荷。两者都可以使用常规的 `value` 和 `value_json` 变量，外加三个 MQTT 特有的额外变量：

- `entity_id`：模板所属的实体 ID。
- `name`：实体的友好名称。
- `this`：实体自身的状态对象（与你在模板实体中遇到的相同）。

[MQTT 集成文档](/home-assistant/integrations/mqtt/)中列出了每种模板类型适用的位置，以及每个实体上支持模板化的字段的完整列表。

## 处理传入数据

上面的 REST、MQTT 和命令行示例使用了两个需要特别介绍的变量：`value` 和 `value_json`。凡是 Home Assistant 从外部来源获取数据并将其交给模板进行加工的地方，你都会遇到它们。

当原始数据传入时，处理它的模板可以使用这些额外变量：

- **`value`** 以文本形式保存原始传入数据。它始终存在。
- **`value_json`** 保存解析为 JSON 的相同数据。只有当数据确实是有效的 JSON 时它才存在。

因此，当 MQTT 载荷像这样到达时：

```json
{ "state": "ON", "temperature": 21.9, "humidity": 54 }
```

你可以使用点号表示法访问字段：

{% example %}
template: |
  Temperature: {{ value_json.temperature }}
  Humidity: {{ value_json.humidity }}
  State: {{ value_json.state }}
output: |
  Temperature: 21.9
  Humidity: 54
  State: ON
{% endexample %}

### 嵌套 JSON

现实中的载荷通常具有嵌套结构。使用方括号来访问更深层的字段：

{% example %}
template: |
  {% set value_json = {
    "sensor": {"type": "air", "id": "12345"},
    "values": {"temp": 26.09, "hum": 56.73}
  } %}
  Sensor ID: {{ value_json['sensor']['id'] }}
  Temperature: {{ value_json['values']['temp'] }}
output: |
  Sensor ID: 12345
  Temperature: 26.09
{% endexample %}

对于简单的字段名，你也可以使用点号，例如 `value_json.sensor.id`。当字段名包含点号无法处理的字符（如连字符或空格），或者它与字典的内置函数同名（如 `values`、`items`、`keys` 或 `get`）时，请使用方括号。例如，`value_json.values` 返回的是函数而不是字段，因此模板输出为空。

### JSON 数组

如果数据是一个列表，请使用方括号进行索引（从零开始）：

{% example %}
template: |
  {% set value_json = {"primes": [2, 3, 5, 7, 11, 13]} %}
  First prime: {{ value_json.primes[0] }}
  Third prime: {{ value_json.primes[2] }}
output: |
  First prime: 2
  Third prime: 5
{% endexample %}

### 当数据不是 JSON 时

如果传入的数据是纯文本或数字（比如来自输出 `42.5` 的命令行传感器），请直接使用 `value`：

{% example %}
template: |
  {% set value = "42.5" %}
  {{ value | float(0) + 1 }}
output: "43.5"
{% endexample %}

请记住：`value` 始终是文本，因此在做数学运算之前，请先用 `| float(0)` 或 `| int(0)` 进行转换。

### 测试传入数据模板

{% my tools_template title="template editor" %} 并不知道真实传入载荷中 `value_json` 或 `value` 会是什么，因为那一刻并没有实时的载荷。要测试使用这些变量的模板，请在顶部用 `{% set %}` 自行定义它们：

{% example %}
template: |
  {% set value_json = {"name": "Outside",
                       "data": {"temp": "24C", "hum": "35%"}} %}
  Humidity reading: {{ value_json.data.hum[:-1] }}%
output: "Humidity reading: 35%"
{% endexample %}

这样你就可以在编辑器中调试出正确的模板，然后把完成的版本粘贴到你的 REST 传感器、MQTT 实体或命令行传感器中，而不需要真实设备发送数据。

## 仪表盘

大多数仪表盘卡片不渲染模板。有两个地方例外：

- [Markdown 卡片](/home-assistant/dashboards/markdown/)。它的全部内容都是一个模板。
- [**Template** 可见性条件](/home-assistant/dashboards/conditional/#template)。它根据模板来显示或隐藏卡片或徽章。

要在任何其他卡片上显示计算出的值，请创建一个[模板传感器](/home-assistant/integrations/template/)，并将该传感器添加到卡片中。

## 并非处处可用

并非每个字段都接受模板。一般来说：

- 自动化动作、条件、触发器和脚本中的文本、数字和列表通常可以模板化。
- 实体 ID 和结构性的 {% term YAML %} 键通常不可以。
- 在仪表盘上，只有 Markdown 卡片和 **Template** 可见性条件会渲染模板。

如果某个模板没有被求值，它很可能位于不支持模板化的字段中。[调试模板](/home-assistant/docs/templating/debugging/)页面有更多提示。

## 下一步

既然你已经知道模板用在哪里了，接下来学习如何编写它们：

- 从[模板语法](/home-assistant/docs/templating/syntax/)开始，了解基本构建块。
- 阅读 [YAML 中的模板](/home-assistant/docs/templating/yaml/)，了解让所有人都栽跟头的引号规则。
- 浏览[常见模板模式](/home-assistant/docs/templating/patterns/)，获取可以直接套用的配方。
- 当某些东西不工作时，前往[调试模板](/home-assistant/docs/templating/debugging/)。
