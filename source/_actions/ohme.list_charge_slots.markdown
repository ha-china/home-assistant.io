---
title: "列出充电时段"
action: ohme.list_charge_slots
domain: ohme
response: required
description: "返回充电时段列表。"
related_actions:
  - ohme.set_price_cap
---

**Ohme: 列出充电时段**动作会从 Ohme 为您的充电桩生成的充电计划中获取充电时段。只有在充电进行中时才会返回充电时段。

{% include actions/ui_header.md %}

要在自动化或脚本中列出充电时段：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Ohme: List charge slots**。
6. 选择要使用的 **Ohme account**。
7. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `charge_slots`。
8. 选择 **Save**。

此动作不支持目标。您需要通过 **Ohme account** 字段来选择账户。

### UI 中的选项

{% options_ui %}
Ohme account:
  description: 要返回其充电时段的 Ohme 账户。
  required: true
Response variable:
  description: 用于存储结果的变量名称。如果未提供，结果将不会被存储。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ohme.list_charge_slots`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: ohme.list_charge_slots
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
  response_variable: charge_slots
{% endexample %}

这会获取该账户当前的充电时段。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要返回其充电时段的 Ohme 账户。
  required: true
  type: string
response_variable:
  description: >
    用于存储结果的变量名称。
    如果未提供，结果将不会被存储。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `slots` 列表。每个充电时段包含以下字段：

- `start`：时段的开始日期和时间。
- `end`：时段的结束日期和时间。
- `power`：时段内的平均功率，单位为瓦。
- `energy`：时段内输送的电能，单位为瓦时。

响应的简化示例如下：

```yaml
slots:
  - start: "2024-11-10T00:00:00"
    end: "2024-11-10T01:00:00"
    power: 7000
    energy: 7000
  - start: "2024-11-10T02:00:00"
    end: "2024-11-10T03:00:00"
    power: 7000
    energy: 7000
```

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：汽车插入充电时记录今晚的充电时段

只有在充电进行中时才会返回充电时段。此自动化会在汽车插入充电的那一刻触发，获取计划的充电时段，并将其作为通知发送。通过此自动化，您无需打开应用即可确认充电桩已在最便宜、碳排放最低的时间窗口安排了充电。

- **触发器**：状态改变（传感器 `sensor.ohme_home_pro_status` 从 `unplugged` 变化）
- **动作**：Ohme: List charge slots
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for sending notification with car charge slots" %}

{% example %}
automation: |
  alias: "Notify with tonight's charge slots when car plugs in"
  triggers:
    - trigger: state
      entity_id: sensor.ohme_home_pro_status
      from: unplugged
  actions:
    - action: ohme.list_charge_slots
      data:
        config_entry: your_config_entry_id
      response_variable: slots
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Ohme charge slots tonight"
        message: "{{ slots }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
