---
title: "锁定按键"
action: lcn.lock_keys
domain: lcn
description: "设置按键锁定状态。"
related_actions:
  - lcn.send_keys
  - lcn.relays
  - lcn.pck
---

此动作可锁定或解锁 LCN 模块上某个表的按键。您需要以八个字符组成的字符串提供锁定状态，其中每个字符控制一个按键锁。

每个字符代表一个按键锁的状态变化：

- `1`：开
- `0`：关
- `T`：切换
- `-`：不改变

您可以无限期地锁定按键，也可以设定一个时间段。若要设定时间段，请设置 **Time**（时间）和 **Time unit**（时间单位）。时间段仅对表 `a` 有效。

{% include actions/ui_header.md %}

要从自动化或脚本中锁定按键：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **LCN: Lock keys**（LCN：锁定按键）。
6. 在 **Device**（设备）字段中选择 LCN 模块或分组，并输入按键锁 **State**（状态）字符串。
7. 选择 **Save**（保存）。

此动作不支持目标（target）。您需要通过 **Device**（设备）字段来选择 LCN 模块或分组。

### UI 中的选项

{% options_ui %}
Device:
  description: 接收命令的 LCN 模块或分组。
  required: true
Table:
  description: "包含要锁定按键的表。默认为 `a`。时间段仅对表 `a` 有效。"
  required: false
State:
  description: "以八个字符组成的字符串表示的按键锁定状态，使用 `1`（开）、`0`（关）、`T`（切换）和 `-`（不改变）。"
  required: true
Time:
  description: 锁定按键的时间段。设置后，按键将被锁定该段时间。
  required: false
Time unit:
  description: 锁定时间段的时间单位。默认为秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lcn.lock_keys`。一个基本示例如下：

{% example %}
action: |
  action: lcn.lock_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    state: "1---T0--"
{% endexample %}

这会将按键锁定状态变化应用到所选模块的表 `a`。

要将表 `a` 的按键锁定一段时间：

{% example %}
action: |
  action: lcn.lock_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    state: "1---T0--"
    time: 10
    time_unit: s
{% endexample %}

这会将按键锁定状态变化应用到所选模块的表 `a`，持续 10 秒。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
table:
  description: >
    包含要锁定按键的表。如果未提供，则默认为
    表 `a`。时间段仅对表 `a` 有效。
  required: false
  default: a
  type: string
state:
  description: >
    以八个字符组成的字符串表示的按键锁定状态，使用 `1`（开）、
    `0`（关）、`T`（切换）和 `-`（不改变）。
  required: true
  type: string
time:
  description: >
    锁定按键的时间段。设置后，按键将被锁定该段时间。
    如果未提供，则默认为 0。
  required: false
  default: 0
  type: integer
time_unit:
  description: >
    锁定时间段的时间单位。请参阅
    [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未提供，
    则默认为秒。
  required: false
  default: s
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
