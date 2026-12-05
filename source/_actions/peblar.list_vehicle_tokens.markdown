---
title: "列出自动充电车辆"
action: peblar.list_vehicle_tokens
domain: peblar
response: required
description: "返回在 Peblar 充电桩自动充电列表中配置的车辆。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.add_vehicle_token
  - action: peblar.delete_vehicle_token
---

**Peblar: List autocharge vehicles** 动作会检索存储在 Peblar 充电桩自动充电列表中的车辆。该动作以响应数据的形式返回列表，您可以在自动化或脚本中使用它来查看哪些车辆被允许充电。

自动充电（Autocharge）允许车辆自行授权。当车辆插入充电枪时，充电桩会识别车辆自身控制器提供的标识符，因此无需刷卡或使用应用程序。

{% note %}
自动充电仅在配备了电力线通信（power line communication）硬件的 Peblar 充电桩上可用。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要在自动化或脚本中检索自动充电列表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: List autocharge vehicles**。
5. 在 **Peblar EV charger** 下，选择要从中检索车辆的 Peblar 充电桩。
6. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要为其列出自动充电车辆的 Peblar EV 充电桩。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.list_vehicle_tokens`。一个基本示例如下：

{% example %}
action: |
  action: peblar.list_vehicle_tokens
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要为其列出自动充电车辆的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
{% endoptions_yaml %}

### 响应数据

{% include actions/response.md %}

该动作返回一个包含单个 `vehicles` 成员的对象。每辆车都有一个 `evcc_id` 和一个 `alias`：

```yaml
vehicles:
  - evcc_id: "NL-ABC-0123456789-1"
    alias: "The blue one"
  - evcc_id: "NL-ABC-9876543210-2"
    alias: "The other one"
```

## 背景知识

- 只有管理员才能运行此动作。
- 标识符属于特定车辆，因此请像对待其他任何凭据一样对待它。

{% include actions/more_examples.md %}

### 自动化：发送包含当前自动充电列表的通知

检索已配置的车辆，并以通知的形式向您自己发送摘要。

{% details "YAML example for notifying with the autocharge list" %}

{% example %}
automation: |
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: peblar.list_vehicle_tokens
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
      response_variable: autocharge_list
    - action: notify.mobile_app_your_phone
      data:
        title: "Peblar autocharge vehicles"
        message: >
          Currently allowed to charge:
          {{ autocharge_list.vehicles | map(attribute='alias') | join(', ') }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
