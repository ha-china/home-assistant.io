---
title: "设置离家模式"
action: flo.set_away_mode
domain: flo
description: "将 Flo by Moen 设备设置为离家模式。"
related_actions:
  - flo.set_home_mode
  - flo.set_sleep_mode
  - flo.run_health_test
---

使用此操作可将 Flo by Moen 设备设置为离家模式。在离家模式下，Flo 会应用更严格的监控规则，这在无人在家时非常有用。

{% include actions/ui_header.md %}

要在自动化或脚本中设置离家模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 Flo 设备。
6. 在该目标显示的操作中，在 **Flo** 下，选择 **Set away mode**。
7. 选择 **Save**。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `flo.set_away_mode`。一个基本示例如下：

{% example %}
action: |
  action: flo.set_away_mode
  target:
    entity_id: switch.flo_shutoff_valve
{% endexample %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
