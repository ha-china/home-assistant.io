---
title: "设置失效保护"
action: keba.set_failsafe
domain: keba
description: "配置 Keba 充电桩的失效保护模式。"
related_actions:
  - keba.set_current
---

使用此动作配置 Keba 充电桩的失效保护（failsafe）模式。失效保护模式在 Home Assistant 停止发送更新时保护充电过程。启用后，充电桩会在超时后回退到定义的电流，从而在没有监控的情况下安全地继续充电。

如果启用失效保护模式，请确保在配置的超时时间内定期调用[设置电流](/home-assistant/actions/keba.set_current/)。否则，充电桩将应用回退电流。

{% caution %}
使用此动作会改变充电桩的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中配置失效保护模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Set failsafe**。
6. 输入 **Failsafe timeout**、**Failsafe fallback** 和 **Failsafe persist** 的值。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Failsafe timeout:
  description: 超时时间（秒），如果在此时间内没有设置新电流，则应用回退电流。允许的值介于 1 秒和 3600 秒之间。值为 0 时禁用失效保护模式。
  required: true
Failsafe fallback:
  description: 达到超时后应用的回退电流（安培）。允许的值介于 6 A 和 63 A 之间。值为 0 时停止正在进行的充电过程。
  required: true
Failsafe persist:
  description: 是否将失效保护配置保存到充电桩。使用 0 使其保留到充电桩下次重启，或使用 1 将其永久存储。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `keba.set_failsafe`。一个基本示例如下：

{% example %}
action: |
  action: keba.set_failsafe
  data:
    failsafe_timeout: 30
    failsafe_fallback: 6
    failsafe_persist: 0
{% endexample %}

### YAML 中的选项

{% options_yaml %}
failsafe_timeout:
  description: >
    超时时间（秒），如果在此时间内没有设置新电流，则应用回退电流。
    允许的值介于 1 秒和 3600 秒之间。值为 0 时禁用失效保护模式。
  required: true
  type: integer
failsafe_fallback:
  description: >
    达到超时后应用的回退电流（安培）。允许的值介于 6 A 和 63 A 之间。
    值为 0 时停止正在进行的充电过程。
  required: true
  type: float
failsafe_persist:
  description: >
    是否将失效保护配置保存到充电桩。使用 0 使其保留到充电桩下次重启，
    或使用 1 将其永久存储。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
