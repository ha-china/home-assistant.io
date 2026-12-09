---
title: "删除自动充电车辆"
action: peblar.delete_vehicle_token
domain: peblar
description: "从 Peblar 充电桩的自动充电列表中删除一辆车。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.list_vehicle_tokens
  - action: peblar.add_vehicle_token
---

**Peblar: Delete autocharge vehicle** 动作会从 Peblar 充电桩的自动充电列表中删除一辆车。删除后，该车辆在插入充电时将不再自动授权。

{% note %}
自动充电仅在配备了电力线通信（power line communication）硬件的 Peblar 充电桩上可用。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要在自动化或脚本中删除一辆车：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: Delete autocharge vehicle**。
5. 在 **Peblar EV charger** 下，选择要从中删除车辆的 Peblar 充电桩。
6. 输入要删除的车辆的 **EVCC ID**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要从中删除车辆的 Peblar EV 充电桩。
  required: true
EVCC ID:
  description: 要删除的车辆的标识符。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.delete_vehicle_token`。一个基本示例如下：

{% example %}
action: |
  action: peblar.delete_vehicle_token
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    evcc_id: "NL-ABC-0123456789-1"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中删除车辆的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
evcc_id:
  description: >
    要删除的车辆的标识符。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 删除车辆是永久性的。要恢复该车辆的自动充电，请重新添加它。
- 使用 [List autocharge vehicles](/home-assistant/actions/peblar.list_vehicle_tokens/) 查找要移除的车辆的标识符。

{% include actions/more_examples.md %}

### 自动化：访客模式结束时撤销自动充电

当您关闭访客模式时，将访客的车辆从自动充电列表中移除。

{% details "YAML example for revoking autocharge for a guest vehicle" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_boolean.guest_mode
      to: "off"
  actions:
    - action: peblar.delete_vehicle_token
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        evcc_id: "NL-ABC-0123456789-1"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
