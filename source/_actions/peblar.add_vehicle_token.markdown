---
title: "添加自动充电车辆"
action: peblar.add_vehicle_token
domain: peblar
description: "将一辆车辆添加到 Peblar 充电桩的自动充电列表中。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.list_vehicle_tokens
  - action: peblar.delete_vehicle_token
---

**Peblar: Add autocharge vehicle** 动作会将一辆车辆添加到 Peblar 充电桩的自动充电列表中。添加后，该车辆在插入充电枪时会自动完成授权：充电桩会识别车辆自身控制器提供的标识符，因此无需刷卡或使用应用。

{% note %}
自动充电仅在配备了电力线通信硬件的 Peblar 充电桩上可用。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要从自动化或脚本中添加车辆：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: Add autocharge vehicle**。
5. 在 **Peblar EV charger** 下，选择要添加车辆到的 Peblar 充电桩。
6. 输入车辆的 **EVCC ID**。
7. 输入一个 **Alias**（别名）以标识该车辆，例如车辆的名称。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要将车辆添加到的 Peblar EV 充电桩。
  required: true
EVCC ID:
  description: 车辆向充电桩提供的标识符。
  required: true
Alias:
  description: 该车辆的人类可读标签。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.add_vehicle_token`。一个基本示例如下：

{% example %}
action: |
  action: peblar.add_vehicle_token
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    evcc_id: "NL-ABC-0123456789-1"
    alias: "The blue one"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要将车辆添加到的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
evcc_id:
  description: >
    车辆通过电力线向充电桩提供的标识符。
  required: true
  type: string
alias:
  description: >
    该车辆的人类可读标签，例如车辆的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 要查找车辆的标识符，请将车辆插入充电桩，并在充电桩的本地网页界面中查找，该界面会显示其最近识别到的车辆。
- 车辆添加后即为已授权状态，因此可以立即充电。

{% include actions/more_examples.md %}

### 自动化：当输入文本更新时添加车辆

当您更新包含标识符和名称的输入文本辅助元素（helper）时，自动将该车辆添加到充电桩。

{% details "YAML example for adding a vehicle from an input text" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_text.new_vehicle_evcc_id
  actions:
    - action: peblar.add_vehicle_token
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        evcc_id: "{{ states('input_text.new_vehicle_evcc_id') }}"
        alias: "{{ states('input_text.new_vehicle_alias') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
