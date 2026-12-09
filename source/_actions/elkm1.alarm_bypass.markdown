---
title: "警报旁路"
action: elkm1.alarm_bypass
domain: elkm1
description: "旁路 Elk-M1 区域的所有地理区域。"
related_actions:
  - elkm1.alarm_clear_bypass
  - elkm1.sensor_zone_bypass
---

**Elk-M1 Control: Alarm bypass** 动作会旁路与指定 Elk-M1 区域关联的所有地理区域（zone）。系统布防时，被旁路的地理区域将被忽略。

当你希望某个自动化临时排除一个区域内的所有地理区域时，此功能非常有用，例如在门或窗有意保持打开的情况下布防系统。

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/ui_header.md %}

要从自动化或脚本中旁路一个区域：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Alarm bypass**。
6. 选择要旁路的 Elk-M1 区域，然后输入 **Code**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Code:
  description: 用于授权旁路警报控制面板的警报代码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.alarm_bypass`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.alarm_bypass
  target:
    entity_id: alarm_control_panel.home
  data:
    code: "1234"
{% endexample %}

这将旁路该区域中的所有地理区域。

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于授权旁路警报控制面板的警报代码。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 要撤销旁路，请使用 [Alarm clear bypass](/home-assistant/actions/elkm1.alarm_clear_bypass/) 动作。清除旁路总是会清除该区域中所有被旁路的地理区域。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
