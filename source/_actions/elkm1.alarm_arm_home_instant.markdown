---
title: "即时布防在家模式警报"
action: elkm1.alarm_arm_home_instant
domain: elkm1
description: "以即时在家模式布防 Elk-M1 防区。"
related_actions:
  - elkm1.alarm_arm_night_instant
  - elkm1.alarm_arm_vacation
---

**Elk-M1 Control: Alarm arm home instant** 动作以*即时在家*（home instant）模式布防 Elk-M1 防区。此模式为在家状态布防系统，但没有进入延时，因此任何被触发的区域都会立即发出警报。

当您希望自动化在就寝时等场景下布防系统为在家状态且无进入延时时，此功能非常有用。

{% include actions/targets.md domain="alarm_control_panel" %}

{% include actions/ui_header.md %}

要从自动化或脚本中以即时在家模式布防防区：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Alarm arm home instant**。
6. 选择要布防的 Elk-M1 防区，然后输入 **Code**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Code:
  description: 用于布防警报控制面板的警报代码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.alarm_arm_home_instant`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.alarm_arm_home_instant
  target:
    entity_id: alarm_control_panel.home
  data:
    code: "1234"
{% endexample %}

这将以即时在家模式布防该防区。

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于布防警报控制面板的警报代码。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
