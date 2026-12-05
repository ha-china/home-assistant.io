---
title: "列出 RFID 令牌"
action: peblar.list_rfid_tokens
domain: peblar
response: required
description: "返回当前在 Peblar 充电桩独立授权列表中配置的所有 RFID 令牌。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.add_rfid_token
  - action: peblar.delete_rfid_token
---

**Peblar: List RFID tokens** 动作会检索存储在 Peblar 充电桩独立授权列表中的所有 RFID 令牌。该动作以响应数据的形式返回完整列表，您可以在自动化或脚本中使用它来检查或响应充电桩上配置的令牌。

{% note %}
此动作仅适用于配备 RFID 读卡器的 Peblar 充电桩。独立授权列表存储在该读卡器上。
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要从自动化或脚本中检索 RFID 令牌列表：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: List RFID tokens**。
5. 在 **Peblar EV charger** 下，选择要从中检索令牌的 Peblar 充电桩。
6. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Peblar EV charger:
  description: 要列出其 RFID 令牌的 Peblar EV 充电桩。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.list_rfid_tokens`。一个基本示例如下：

{% example %}
action: |
  action: peblar.list_rfid_tokens
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中检索 RFID 令牌列表的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
{% endoptions_yaml %}

### 响应数据

{% include actions/response.md %}

该动作返回一个包含单个 `tokens` 成员的对象。每个令牌都有一个
`uid` 和一个 `description`：

```yaml
tokens:
  - uid: "04A1B2C3D4E5F6"
    description: "My Card"
  - uid: "04F6E5D4C3B2A1"
    description: "Work Badge"
```

## 了解更多

- 只有管理员才能运行此动作。
- 令牌 UID 用于标识实体卡片或钥匙扣，因此请像对待其他任何凭据一样对待它们。

{% include actions/more_examples.md %}

### 自动化：发送包含当前 RFID 令牌列表的通知

检索所有已配置的令牌，并以通知的形式向您自己发送摘要。

{% details "YAML example for notifying with the RFID token list" %}

{% example %}
automation: |
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: peblar.list_rfid_tokens
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
      response_variable: rfid_tokens
    - action: notify.mobile_app_your_phone
      data:
        title: "Peblar RFID tokens"
        message: >
          Currently authorized tokens:
          {{ rfid_tokens.tokens | map(attribute='description') | join(', ') }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
