---
title: "设置 Boost 档位风扇转速"
action: vallox.set_profile_fan_speed_boost
domain: vallox
description: "设置 Vallox 新风设备上 Boost 档位的风扇转速。"
related_actions:
  - vallox.set_profile_fan_speed_home
  - vallox.set_profile_fan_speed_away
  - vallox.set_profile
---

使用此动作设置 Vallox 新风设备上 **Boost** 档位的风扇转速。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 **Boost** 档位的风扇转速：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Vallox: Set profile fan speed boost**。
6. 设置 **风扇转速**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Fan speed:
  description: 风扇转速，以百分比表示，介于 0 到 100 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `vallox.set_profile_fan_speed_boost`。一个基本示例如下：

{% example %}
action: |
  action: vallox.set_profile_fan_speed_boost
  data:
    fan_speed: 80
{% endexample %}

这会将 **Boost** 档位的风扇转速设置为 80%。

### YAML 中的选项

{% options_yaml %}
fan_speed:
  description: 风扇转速，以百分比表示，介于 0 到 100 之间。
  required: true
  type: integer
{% endoptions_yaml %}

此动作不支持目标（target）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
