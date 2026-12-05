---
title: "报警清除旁路"
action: elkm1.alarm_clear_bypass
domain: elkm1
description: "清除 Elk-M1 区域中所有地理的位置区域的旁路。"
related_actions:
  - elkm1.alarm_bypass
  - elkm1.sensor_zone_bypass
---

**Elk-M1 Control: Alarm clear bypass** 动作会清除与指定 Elk-M1 区域关联的所有地理的位置区域（zone）的旁路。之后在系统布防时，这些地理的位置区域将重新被监控。

当您希望某个自动化恢复对之前被旁路的地理的位置区域的监控时，此功能非常有用。

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/ui_header.md %}

要在自动化或脚本中清除某个区域的旁路：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Alarm clear bypass**。
6. 选择 Elk-M1 区域，然后输入 **代码**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Code:
  description: 用于授权清除报警控制面板旁路的报警代码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.alarm_clear_bypass`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.alarm_clear_bypass
  target:
    entity_id: alarm_control_panel.home
  data:
    code: "1234"
{% endexample %}

这将清除该区域中所有地理的位置区域的旁路。

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于授权清除报警控制面板旁路的报警代码。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 这是清除地理的位置区域旁路的唯一方法。Elk-M1 会一次性清除该区域中所有被旁路的地理的位置区域，因此无法逐个清除。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
