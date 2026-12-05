---
title: "开始浇水"
action: hydrawise.start_watering
domain: hydrawise
description: "在选定的灌溉区域启动一个浇水周期。"
related_actions:
  - hydrawise.suspend
  - hydrawise.resume
---

**Hunter Hydrawise: 开始浇水**动作会在灌溉区域启动一个浇水周期。

当您想按需浇水或通过自动化浇水时，这个功能非常实用，例如在炎热的下午给草坪多浇一次水。您可以设置浇水周期的运行时长，也可以让它回退到 Hydrawise 应用中配置的默认时长。

{% include actions/ui_header.md %}

要从自动化或脚本中启动浇水：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择灌溉区域的**浇水**二进制传感器。
6. 在该目标显示的动作中，在 **Hunter Hydrawise** 下，选择**开始浇水**。
7. 可选：设置**时长**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 浇水周期运行的时长（以分钟为单位）。如果未指定或为零，则使用 Hydrawise 应用中为该区域设置的默认浇水时长。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `hydrawise.start_watering`。一个基本示例如下：

{% example %}
action: |
  action: hydrawise.start_watering
  target:
    entity_id: binary_sensor.front_lawn_watering
  data:
    duration: 15
{% endexample %}

这会在前院区域运行一个 15 分钟的浇水周期。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    浇水周期运行的时长（以分钟为单位）。如果未指定或
    为零，则使用 Hydrawise 应用中为该区域
    设置的默认浇水时长。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Hydrawise zone watering sensor" example="binary_sensor.front_lawn_watering" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
