---
title: "停用链接"
action: upb.link_deactivate
domain: upb
description: "停用 UPB 场景。"
related_actions:
  - upb.link_goto
  - upb.link_fade_start
  - upb.link_fade_stop
  - upb.link_blink
---

使用此动作停用 UPB 场景。停用（Deactivate）是一个通用的 UPB 术语，通常指切换到关闭状态，但每个设备制造商可能会为其设备定义不同的含义。

{% include actions/ui_header.md %}

要在自动化或脚本中停用场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 UPB 场景。
6. 在该目标显示的动作中，在 **Universal Powerline Bus (UPB)** 下，选择 **Deactivate link**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `upb.link_deactivate`。一个基本示例如下：

{% example %}
action: |
  action: upb.link_deactivate
  target:
    entity_id: scene.interior_lights
{% endexample %}

{% include actions/targets.md domain="scene" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
