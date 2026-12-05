---
title: "禁用"
action: pi_hole.disable
domain: pi_hole
description: "在设定的时间内临时禁用 Pi-hole 上的广告拦截。"
---

使用此操作可以在设定的时间内暂停一个或多个 Pi-hole 上的广告拦截。当某个网站或应用因某些内容被拦截而无法正常工作时，此操作非常实用，你可以短暂关闭拦截，而不会永久关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中禁用 Pi-hole：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要禁用的 Pi-hole 开关实体。
6. 在该目标显示的动作中，在 **Pi-hole** 下，选择 **禁用**。
7. 设置 Pi-hole 应保持禁用状态的 **持续时间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: Pi-hole 保持禁用状态的时长，以持续时间表示。将其设置为 `0` 可让 Pi-hole 保持禁用，直到你重新开启它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `pi_hole.disable`。一个基本示例如下：

{% example %}
action: |
  action: pi_hole.disable
  target:
    entity_id: switch.pi_hole
  data:
    duration: "00:30:00"
{% endexample %}

这会将 `switch.pi_hole` 禁用 30 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    Pi-hole 保持禁用状态的时长，以持续时间表示，例如 `"00:30:00"` 表示 30 分钟。将其设置为 `0` 可让 Pi-hole 保持禁用，直到你重新开启它。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

## 须知

- 此操作仅适用于 Pi-hole 开关实体。
- 要一次性禁用所有 Pi-hole，请将所有 Pi-hole 开关实体作为目标，或使用 `entity_id: all`。
- 你可以随时重新开启 Pi-hole 开关来恢复广告拦截。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：暂停所有 Pi-hole 的广告拦截

例如，当你按下输入按钮时，将所有 Pi-hole 禁用五分钟，以便快速排查被拦截的网站。

- **触发器**：状态改变
  - **实体**：Pause pi hole helper
- **动作**：Pi-hole：禁用
  - **目标**：所有 Pi-hole 开关
  - **持续时间**：`00:05:00`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Pause ad-blocking for five minutes"
    triggers:
      - trigger: state
        entity_id: input_button.pause_pi_hole
    actions:
      - action: pi_hole.disable
        target:
          entity_id: all
        data:
          duration: "00:05:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
