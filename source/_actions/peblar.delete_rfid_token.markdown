---
title: "删除 RFID 令牌"
action: peblar.delete_rfid_token
domain: peblar
description: "从 Peblar 充电桩的独立授权列表中删除一个 RFID 令牌。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.list_rfid_tokens
  - action: peblar.add_rfid_token
---

**Peblar: Delete RFID token**（Peblar：删除 RFID 令牌）动作会从 Peblar 充电桩的独立授权列表中删除一个 RFID 令牌。删除后，该令牌将无法再用于在充电桩上授权充电会话。

{% note %}
此动作仅在配备 RFID 读卡器的 Peblar 充电桩上可用。独立授权列表存储在该读卡器上。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要在自动化或脚本中删除 RFID 令牌：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）来新建一个。
3. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
4. 在搜索框中搜索并选择 **Peblar: Delete RFID token**（Peblar：删除 RFID 令牌）。
5. 在 **Peblar EV charger**（Peblar 电动汽车充电桩）下，选择要从中删除令牌的 Peblar 充电桩。
6. 输入要删除的 RFID 令牌的 **UID**。
7. 选择 **Save**（保存）。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要从中删除 RFID 令牌的 Peblar 电动汽车充电桩。
  required: true
UID:
  description: 要删除的 RFID 令牌的唯一标识符。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.delete_rfid_token`。一个基本示例如下：

{% example %}
action: |
  action: peblar.delete_rfid_token
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    uid: "04A1B2C3D4E5F6"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中删除 RFID 令牌的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
uid:
  description: >
    要删除的 RFID 令牌的唯一标识符（UID）。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 删除令牌是永久性的。如需恢复访问权限，请重新添加该令牌。

{% include actions/more_examples.md %}

### 自动化：在访客模式结束时撤销访客访问权限

当您关闭访客模式时，删除访客的 RFID 令牌，使该卡片不再能授权充电会话。

删除令牌是永久性的。请只删除您不再希望授予访问权限的令牌，并在需要时重新添加。

{% details "YAML example for revoking a guest RFID token" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_boolean.guest_mode
      to: "off"
  actions:
    - action: peblar.delete_rfid_token
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        uid: "04A1B2C3D4E5F6"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
