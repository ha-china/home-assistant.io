---
title: "运行健康检测"
action: flo.run_health_test
domain: flo
description: "对 Flo by Moen 设备运行健康检测。"
related_actions:
  - flo.set_away_mode
  - flo.set_home_mode
  - flo.set_sleep_mode
---

使用此操作对 Flo by Moen 设备运行健康检测。健康检测通过在阀门短暂关闭时监测水压，检查您的管道系统是否存在泄漏。

{% include actions/ui_header.md %}

要从自动化或脚本中运行健康检测：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 Flo 设备。
6. 在该目标显示的操作中，在 **Flo** 下，选择 **Run health test**。
7. 选择 **Save**。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `flo.run_health_test`。一个基本示例如下：

{% example %}
action: |
  action: flo.run_health_test
  target:
    entity_id: switch.flo_shutoff_valve
{% endexample %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
