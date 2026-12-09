---
title: "设置门锁规则"
action: unifi_access.set_lock_rule
domain: unifi_access
description: "为 UniFi Access 门禁应用临时门锁规则。"
---

使用此动作（action）可以在自动化或脚本中为特定的 UniFi Access 门禁应用临时门锁规则。它是对**门锁规则**（Door Lock Rule）选择实体的补充，并增加了设置规则生效时长的支持。

此动作适用于支持临时门锁规则的控制器。

{% include actions/ui_header.md %}

要在自动化或脚本中设置门锁规则：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Access: Set lock rule**。
6. 选择要更新的 UniFi Access 门禁对应的**设备**。
7. 选择要应用的**规则**。
8. 可选：设置**间隔**以控制自定义规则的生效时长。
9. 选择**保存**。

此动作不支持目标。在用户界面中，您需要通过**设备**字段选择门禁，而不是选择区域、设备、实体或标签作为目标。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要更新的 UniFi Access 门禁。
  required: true
Rule:
  description: "要应用的门锁规则：`keep_lock`、`keep_unlock`、`custom`、`reset` 或 `lock_early`。"
  required: true
Interval:
  description: "`custom` 规则的生效时长，以持续时间表示。留空时默认为 10 分钟。最小值为 1 分钟，最大值为 8 小时。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifi_access.set_lock_rule`。一个基本示例如下：

{% example %}
action: |
  action: unifi_access.set_lock_rule
  data:
    device_id: 0123456789abcdef0123456789abcdef
    rule: keep_lock
{% endexample %}

这会使门保持锁定状态。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要更新的 UniFi Access 门禁。
  required: true
  type: string
rule:
  description: "要应用的门锁规则：`keep_lock`、`keep_unlock`、`custom`、`reset` 或 `lock_early`。"
  required: true
  type: string
interval:
  description: >
    `custom` 规则的生效时长。使用持续时间格式，例如 "00:30:00" 表示
    30 分钟。省略时默认为 10 分钟。最小值为 1 分钟，
    最大值为 8 小时。
  required: false
  type: string
{% endoptions_yaml %}

### 自动化：让门保持解锁半小时

在自动化运行时应用一条自定义规则，让门保持解锁 30 分钟。

- **触发器**：状态改变
  - **实体**：配送模式（`input_boolean.delivery_mode`）
  - **到**：打开
- **动作**：UniFi Access: Set lock rule
  - **门**：前门
  - **规则**：自定义
  - **间隔**：`00:30:00`

{% details "定时自定义门锁规则的 YAML 示例" %}

{% example %}
automation: |
  alias: "Unlock front door for deliveries"
  triggers:
    - trigger: state
      entity_id: input_boolean.delivery_mode
      to: "on"
  actions:
    - action: unifi_access.set_lock_rule
      data:
        device_id: 0123456789abcdef0123456789abcdef
        rule: custom
        interval:
          hours: 0
          minutes: 30
{% endexample %}

{% enddetails %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
