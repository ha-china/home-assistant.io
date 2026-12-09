---
title: "获取生活热水循环计划"
action: vicare.get_circulation_schedule
domain: vicare
description: "获取生活热水循环泵的计划。"
related_actions:
  - vicare.set_circulation_schedule
---

使用此动作读取 Viessmann 设备上生活热水（<abbr title="domestic hot water">DHW</abbr>）循环泵的每周计划。

此动作将结果返回到响应变量中，您可以在同一自动化或脚本的后续步骤中使用它，例如在更改计划之前保存它，并在以后恢复它。

{% include actions/ui_header.md %}

要从自动化或脚本中获取循环计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Viessmann 设备的热水器实体。
6. 从该目标显示的动作中，选择 **Get circulation schedule**。
7. 在 **Response variable** 字段中，输入一个用于存储计划的名称，例如 `circulation`。您将在后续步骤中使用此名称来读取计划。
8. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `vicare.get_circulation_schedule`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: vicare.get_circulation_schedule
  target:
    entity_id: water_heater.main_water_heater
  response_variable: circulation
{% endexample %}

这会读取热水器的生活热水循环计划并将其存储在 `circulation` 中。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="water_heater" %}

## 响应数据

响应以每个目标热水器的实体 ID 为键。每个条目包含每个星期的一个列表，从 `monday` 到 `sunday`，按顺序列出当天的循环时段。每个时段包含以下字段：

- `from`：水泵开启的时间，例如 `06:00:00`。
- `to`：水泵关闭的时间。`24:00:00` 表示当天结束。
- `mode`：该时段的循环模式：`on`、`cycles_5_25` 或 `cycles_5_10`。

响应的简化示例如下：

```yaml
water_heater.main_water_heater:
  monday:
    - from: "05:30:00"
      to: "09:00:00"
      mode: "on"
    - from: "18:00:00"
      to: "20:00:00"
      mode: "on"
  tuesday: []
  # ... and so on until sunday
```

每个热水器的计划使用与[设置生活热水循环计划](/home-assistant/actions/vicare.set_circulation_schedule/)动作相同的格式，因此您可以原样传回。

## 了解更多

并非所有设备都有循环泵。如果您的设备没有，该动作将失败并报错，提示设备不支持生活热水循环计划。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：家中无人时暂停循环

此自动化在所有人离开时保存循环计划，关闭水泵，并在有人回家后恢复已保存的计划。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：Viessmann ViCare: Get circulation schedule
  - **目标**：Main water heater
  - **响应变量**：`saved`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Monday** 至 **Sunday**：已选中，无时段
- **动作**：等待触发器
  - **触发器**：数值状态越过阈值
    - **实体**：Home
    - **高于**：`0`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Data**（YAML 模式下）：热水器已保存的计划，如示例 YAML 所示

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Pause circulation while nobody is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: vicare.get_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: saved
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        monday: []
        tuesday: []
        wednesday: []
        thursday: []
        friday: []
        saturday: []
        sunday: []
    - wait_for_trigger:
        - trigger: numeric_state
          entity_id: zone.home
          above: 0
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data: "{{ saved['water_heater.main_water_heater'] }}"
{% endexample %}

{% enddetails %}

### 自动化：将今天的循环时段发送到您的手机

此自动化每天早上向您发送一条通知，包含循环泵今天运行的时间。

- **触发器**：时间
  - **在时间**：`07:00:00`
- **动作**：Viessmann ViCare: Get circulation schedule
  - **目标**：Main water heater
  - **响应变量**：`circulation`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Send today's circulation slots"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: vicare.get_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: circulation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set day = now().strftime('%A') | lower %}
          {% set slots = circulation['water_heater.main_water_heater'][day] %}
          {% set ns = namespace(parts=[]) %}
          {% for slot in slots %}
          {% set ns.parts = ns.parts
            + [slot.from[:5] ~ '-' ~ slot.to[:5] ~ ' (' ~ slot.mode ~ ')'] %}
          {% endfor %}
          {{ ns.parts | join(', ') if ns.parts else 'No circulation today' }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
