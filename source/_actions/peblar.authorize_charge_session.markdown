---
title: "授权充电会话"
action: peblar.authorize_charge_session
domain: peblar
description: "向 Peblar 充电桩出示令牌，就像将卡片贴近读卡器一样。"
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.list_rfid_tokens
  - action: peblar.add_rfid_token
---

**Peblar: Authorize charge session** 动作会向 Peblar 充电桩出示令牌，就像将卡片或钥匙扣贴近读卡器一样。使用它可以让充电会话开始，而无需走到充电桩前。

{% important %}
此动作具有切换效果。正在等待授权的会话会获得授权，而已经在运行的会话则会被停止。这正是将卡片贴近读卡器所产生的效果，此动作执行相同的操作。
{% endimportant %}

该令牌必须位于充电桩的独立授权列表中。使用 [List RFID tokens](/home-assistant/actions/peblar.list_rfid_tokens/) 查看列表中的内容，并使用 [Add RFID token](/home-assistant/actions/peblar.add_rfid_token/) 添加新的令牌。

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

要从自动化或脚本中授权充电会话：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: Authorize charge session**。
5. 在 **Peblar EV charger** 下，选择要向其出示令牌的 Peblar 充电桩。
6. 输入令牌的 **UID** 或其 **Description**。两者只能填写其一，不能同时填写。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Peblar EV charger:
  description: 要向其出示令牌的 Peblar EV 充电桩。
  required: true
UID:
  description: 要出示的 RFID 令牌的唯一标识符。
  required: false
Description:
  description: 要出示的 RFID 令牌的标签，用于代替其 UID。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `peblar.authorize_charge_session`。一个基本示例如下：

{% example %}
action: |
  action: peblar.authorize_charge_session
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    uid: "04A1B2C3D4E5F6"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要向其出示令牌的 Peblar 充电桩配置条目的 ID。
  required: true
  type: string
uid:
  description: >
    要出示的 RFID 令牌的唯一标识符（UID）。提供此项或 `description` 二者之一。必须提供两者之一。
  required: false
  type: string
description:
  description: >
    要出示的 RFID 令牌的标签，用于代替其 UID。提供此项或 `uid` 二者之一。必须提供两者之一。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 充电桩会接受请求并在稍后执行，因此请观察充电桩的状态来查看结果，而不是动作本身。
- 此动作并不适用于所有充电桩：
  - 没有 RFID 读卡器的充电桩没有独立授权列表。
  - 通过 OCPP 管理的充电桩，其会话由 OCPP 后端系统授权。
  - 设置为无需授权即可充电的充电桩没有任何需要授权的内容。

{% include actions/more_examples.md %}

### 自动化：到家时为充电桩授权

当您到家并且充电线已插入时，出示您的令牌以便开始充电。

{% details "YAML example for authorizing on arrival" %}

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: person.jane
      to: "home"
  conditions:
    - condition: state
      entity_id: sensor.peblar_ev_charger_cp_state
      state: "suspended"
  actions:
    - action: peblar.authorize_charge_session
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        description: "Jane's key fob"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
