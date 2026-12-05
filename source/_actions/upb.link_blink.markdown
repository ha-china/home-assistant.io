---
title: "闪烁链接"
action: upb.link_blink
domain: upb
description: "让 UPB 场景以设定的频率闪烁。"
related_actions:
  - upb.link_deactivate
  - upb.link_goto
---

使用此动作让 UPB 场景开始闪烁。闪烁频率决定了每次闪烁时灯光保持点亮的时间。

{% include actions/ui_header.md %}

要在自动化或脚本中让场景闪烁：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 UPB 场景。
6. 在该目标显示的动作中，在 **Universal Powerline Bus (UPB)** 下，选择 **Blink link**。
7. 输入闪烁频率，然后选择 **Save**。

### 界面中的选项

{% options_ui %}
Blink rate:
  description: 每次闪烁时灯光保持点亮的秒数。允许的值介于 0 到 4.25 秒之间。UPB 系统将闪烁频率限制为最快不低于三分之一秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `upb.link_blink`。一个基本示例如下：

{% example %}
action: |
  action: upb.link_blink
  target:
    entity_id: scene.interior_lights
  data:
    blink_rate: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
blink_rate:
  description: >
    每次闪烁时灯光保持点亮的秒数。允许的值介于 0 到 4.25 秒之间。
    UPB 系统将闪烁频率限制为最快不低于三分之一秒。
  required: false
  type: float
  default: 0.5
{% endoptions_yaml %}

{% include actions/targets.md domain="scene" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
