---
title: "获取预警"
action: geosphere_austria_warnings.get_warnings
domain: geosphere_austria_warnings
response: required
description: "获取 GeoSphere Austria Warnings 位置的当前生效和提前发布的天气预警。"
---

使用此动作获取您的某个 GeoSphere Austria Warnings 位置的所有天气预警的完整详情。它既返回当前生效的预警，也返回稍后开始的提前预警。

预警传感器显示预警级别以及某一条所选预警的少量详情。此动作则为您提供每一条预警，包括预警文本、预期影响以及 GeoSphere Austria 的建议。例如，您可以使用结果发送一条通知，说明会发生什么以及该怎么做。

{% include actions/ui_header.md %}

要从自动化或脚本中获取预警：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **GeoSphere Austria Warnings: Get warnings**。
6. 在 **Location** 下，选择要获取预警的位置。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `warnings`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Location:
  description: 要获取预警的 GeoSphere Austria Warnings 位置。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `geosphere_austria_warnings.get_warnings`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: geosphere_austria_warnings.get_warnings
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: warnings
{% endexample %}

这会将所选位置的预警存储在 `warnings` 中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取预警的 GeoSphere Austria Warnings 位置的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含两个列表：

- `active_warnings`：已经开始的预警。
- `advance_warnings`：GeoSphere Austria 已发布但稍后开始的预警。

没有预警的列表为空。每一项涵盖预警的一个时间段。GeoSphere Austria 可能会将一条预警拆分为多个时间段，例如当它持续数天或其级别随时间变化时。这样的预警会为每个时间段出现一次，具有相同的 `warning_id` 和不同的 `course_id`。

两个列表的排序方式与预警传感器相同：您可以立即采取行动的预警排在前面。高温和低温预警的严重程度比风暴、降雨、降雪、道路结冰和雷暴预警低一个级别。在级别相同的预警中，先结束的排在前面。因此，每个列表的第一项与对应传感器在其属性中描述的预警相同。

每一项包含以下字段：

- `warning_id`：GeoSphere Austria 分配给该预警的标识符。
- `change_id`：GeoSphere Austria 分配给该预警的变更标识符。
- `course_id`：该预警此时间段的标识符。
- `type`：天气事件的类型。为 `storm`、`rain`、`snow`、`black_ice`、`thunderstorm`、`heat` 或 `cold` 之一。
- `level`：此时间段内预警的严重程度。为 `yellow`、`orange` 或 `red` 之一。
- `start`：此时间段的开始时间，采用 ISO 8601 格式。
- `end`：此时间段的结束时间，采用 ISO 8601 格式。
- `text`：预警的简短摘要。
- `impacts`：天气事件的预期影响。
- `recommendations`：GeoSphere Austria 建议您采取的措施。
- `meteo_text`：对天气形势的描述。
- `update_reason`：GeoSphere Austria 给出的预警更新原因（如有）。

GeoSphere Austria 未提供的文本字段为空。

```yaml
active_warnings:
  - warning_id: 4149
    change_id: 6
    course_id: 12
    type: storm
    level: orange
    start: "2023-03-27T06:00:00+00:00"
    end: "2023-03-27T16:00:00+00:00"
    text: >
      Orange storm warning from Mon, 27.03.2023 08:00
      until Mon, 27.03.2023 18:00
    impacts: "* Branches may fall and objects may be thrown around."
    recommendations: "* Be careful in forests, parks and avenues!"
    meteo_text: "Strong northwest winds with gusts between 60 and 80 km/h."
    update_reason: ""
advance_warnings: []
```

## 良好实践

- 此动作返回最近一次更新的预警。它不会向 GeoSphere Austria 请求新数据。该集成每 5 分钟更新一次预警。
- 如果最近一次更新失败，此动作会失败并显示消息 **Weather warnings are unavailable because the last update failed.**。同时，预警传感器将不可用。在下一次成功更新后，此动作将恢复工作。
- 位置必须已加载。如果您禁用了该位置，或其设置失败，此动作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在严重预警开始时说明该怎么做

当前生效的预警级别传感器告诉您有严重预警正在生效。发送一条通知，说明 GeoSphere Austria 的预期和建议。

列表中的第一项并不总是最严重的预警，因为高温和低温预警的级别较低。因此，此示例选取第一条橙色或红色预警。

- **触发器**：状态改变
  - **实体**：Innsbruck 当前生效预警级别（`sensor.innsbruck_active_warning_level`）
  - **到**：Orange、Red
- **动作**：GeoSphere Austria Warnings: Get warnings
  - **Location**：Innsbruck
  - **Response variable**：`warnings`
- **动作**：定义变量
  - `warning`：第一条级别为橙色或红色的生效预警
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）
  - **Title**：`{{ warning.text }}`
  - **Message**：`{{ warning.impacts }} {{ warning.recommendations }}`

{% details "YAML example for explaining a severe warning" %}

{% example %}
automation: |
  alias: "Explain severe weather warning"
  triggers:
    - trigger: state
      entity_id: sensor.innsbruck_active_warning_level
      to:
        - orange
        - red
  actions:
    - action: geosphere_austria_warnings.get_warnings
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: warnings
    - variables:
        warning: >
          {{ warnings.active_warnings
             | selectattr('level', 'in', ['orange', 'red'])
             | first }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "{{ warning.text }}"
        message: >
          {{ warning.impacts }}
          {{ warning.recommendations }}
{% endexample %}

{% enddetails %}

### 自动化：即将到来的预警的每日早晨摘要

每天早晨，获取所有稍后开始的预警列表，以便您规划一天。

- **触发器**：时间
  - **At**：07:00
- **动作**：GeoSphere Austria Warnings: Get warnings
  - **Location**：Innsbruck
  - **Response variable**：`warnings`
- **条件**：模板
  - **Value template**：`{{ warnings.advance_warnings | count > 0 }}`
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）
  - **Title**：`Upcoming weather warnings`
  - **Message**：每条预警的级别、类型和开始时间，如 YAML 示例中所示。

{% details "YAML example for a morning summary of upcoming warnings" %}

{% example %}
automation: |
  alias: "Morning summary of upcoming weather warnings"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: geosphere_austria_warnings.get_warnings
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: warnings
    - condition: template
      value_template: "{{ warnings.advance_warnings | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Upcoming weather warnings"
        message: |
          {% for warning in warnings.advance_warnings -%}
          - {{ warning.level }} {{ warning.type }} warning, starts
            {{ warning.start | as_datetime | as_local }}
          {% endfor %}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
