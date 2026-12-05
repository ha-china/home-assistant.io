---
title: "停止灯光渐变"
action: upb.light_fade_stop
domain: upb
description: "停止 UPB 灯光上正在运行的渐变或过渡。"
related_actions:
  - upb.light_fade_start
  - upb.light_blink
---

使用此动作可以在 UPB 灯光从一个亮度过渡到另一个亮度时将其停止。它可以停止渐变，也可以停止通过打开或关闭灯光而启动的过渡。

{% include actions/ui_header.md %}

要在自动化或脚本中停止灯光渐变：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 UPB 灯光。
6. 在该目标显示的动作中，在 **Universal Powerline Bus (UPB)** 下，选择 **Stop light fade**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `upb.light_fade_stop`。一个基本示例如下：

{% example %}
action: |
  action: upb.light_fade_stop
  target:
    entity_id: light.kitchen
{% endexample %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
