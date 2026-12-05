---
title: "添加 RFID 令牌"
action: peblar.add_rfid_token
domain: peblar
description: "将新的 RFID 令牌添加到 Peblar 充电桩的独立授权列表中。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.list_rfid_tokens
  - action: peblar.delete_rfid_token
---

**Peblar: 添加 RFID 令牌**动作会将新的 RFID 令牌添加到 Peblar 充电桩的独立授权列表中。添加后，该令牌可用于在充电桩上授权充电会话，而无需连接到外部后端。

{% note %}
此动作仅适用于配备 RFID 读卡器的 Peblar 充电桩。独立授权列表存储在该读卡器上。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要从自动化或脚本中添加 RFID 令牌：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 在**然后执行**部分，选择**添加动作**。
4. 在搜索框中搜索并选择 **Peblar: 添加 RFID 令牌**。
5. 在 **Peblar EV charger** 下，选择要添加令牌的 Peblar 充电桩。
6. 输入 RFID 令牌的 **UID**。这通常印在卡片或钥匙扣上。
7. 输入**描述**以标识该令牌，例如其所属者的姓名。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要添加 RFID 令牌的 Peblar EV 充电桩。
  required: true
UID:
  description: RFID 令牌的唯一标识符。
  required: true
Description:
  description: 此 RFID 令牌的人类可读标签。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.add_rfid_token`。一个基本示例如下：

{% example %}
action: |
  action: peblar.add_rfid_token
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    uid: "04A1B2C3D4E5F6"
    description: "Jane's key fob"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要添加 RFID 令牌的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
uid:
  description: >
    要添加的 RFID 令牌的唯一标识符（UID）。这通常印在卡片或钥匙扣上。
  required: true
  type: string
description:
  description: >
    此 RFID 令牌的人类可读标签，例如其所属者的姓名。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- UID 通常印在卡片或钥匙扣上。

{% include actions/more_examples.md %}

### 自动化：当输入文本更新时添加新的 RFID 令牌

当您使用新的令牌 UID 和描述更新输入文本辅助元素（helper）时，自动将其添加到充电桩。

{% details "YAML example for adding an RFID token from an input text" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: input_text.new_rfid_uid
  actions:
    - action: peblar.add_rfid_token
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        uid: "{{ states('input_text.new_rfid_uid') }}"
        description: "{{ states('input_text.new_rfid_description') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
