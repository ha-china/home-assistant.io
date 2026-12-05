---
title: "按持续时间激活节能模式"
action: homematicip_cloud.activate_eco_mode_with_duration
domain: homematicip_cloud
description: "在指定的持续时间内激活节能模式。"
related_actions:
  - homematicip_cloud.activate_eco_mode_with_period
  - homematicip_cloud.deactivate_eco_mode
  - homematicip_cloud.activate_vacation
---

**HomematicIP Cloud: 按持续时间激活节能模式**动作会在您设定的分钟数内开启 Homematic IP 访问点上的节能模式。持续时间结束后，节能模式会自动再次关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中按持续时间激活节能模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 按持续时间激活节能模式**。
6. 以分钟为单位设置**持续时间**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 节能模式的持续时间（以分钟为单位）。
  required: true
Access point ID:
  description: Homematic IP 访问点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个访问点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematicip_cloud.activate_eco_mode_with_duration`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.activate_eco_mode_with_duration
  data:
    duration: 60
{% endexample %}

这会激活节能模式 60 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    节能模式的持续时间（以分钟为单位）。
  required: true
  type: integer
accesspoint_id:
  description: >
    Homematic IP 访问点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个
    访问点，可以省略此项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
