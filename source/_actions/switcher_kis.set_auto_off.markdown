---
title: "设置自动关闭"
action: switcher_kis.set_auto_off
domain: switcher_kis
description: "设置 Switcher 电力设备的自动关闭时间。"
---

使用此动作设置 Switcher 电力设备的自动关闭时间。一旦达到自动关闭时间，设备就会自行关闭。

{% include actions/ui_header.md %}

要从自动化或脚本设置自动关闭时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Switcher: Set auto-off**。
6. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 Switcher 设备。
7. 输入 **自动关闭** 时间。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Auto-off:
  description: 自动关闭时间，以小时和分钟表示的时长，例如 02:30 表示两个半小时。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `switcher_kis.set_auto_off`。一个基本示例如下所示：

{% example %}
action: |
  action: switcher_kis.set_auto_off
  target:
    entity_id: switch.switcher_kis_boiler
  data:
    auto_off: "02:30"
{% endexample %}

这会将设备设置为在两小时 30 分钟后自行关闭。

### YAML 中的选项

{% options_yaml %}
auto_off:
  description: >
    自动关闭时间，以小时和分钟表示的时长，例如 "02:30"
    表示两个半小时。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Switcher switch" example="switch.switcher_kis_boiler" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
