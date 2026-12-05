---
title: "设置湿度"
action: wemo.set_humidity
domain: wemo
description: "设置 WeMo 加湿器的目标湿度。"
related_actions:
  - wemo.reset_filter_life
---

使用此动作在 Belkin WeMo (Holmes) 智能加湿器上设置目标相对湿度。

{% include actions/ui_header.md %}

要在自动化或脚本中设置目标湿度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的加湿器。
6. 在该目标显示的动作中，在 **Belkin WeMo** 下，选择 **Set humidity**。
7. 将 **Target humidity** 设置为您想要的相对湿度。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Target humidity:
  description: 以百分比表示的目标相对湿度。该值会向下取整并映射到 WeMo 加湿器支持的湿度设置之一（45、50、55、60 或 100）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `wemo.set_humidity`。一个基本示例如下：

{% example %}
action: |
  action: wemo.set_humidity
  target:
    entity_id: fan.bedroom_humidifier
  data:
    target_humidity: 55
{% endexample %}

这会将 `fan.bedroom_humidifier` 的目标湿度设置为 55%。

### YAML 中的选项

{% options_yaml %}
target_humidity:
  description: 以百分比表示的目标相对湿度。该值会向下取整并映射到 WeMo 加湿器支持的湿度设置之一（45、50、55、60 或 100）。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="fan" %}

## 了解更多

- WeMo 加湿器仅支持 45、50、55、60 和 100 这些湿度设置。您设置的任何其他值都会向下取整到最接近的受支持设置。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
