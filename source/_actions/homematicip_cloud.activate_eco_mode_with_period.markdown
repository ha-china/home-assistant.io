---
title: "按时间段激活节能模式"
action: homematicip_cloud.activate_eco_mode_with_period
domain: homematicip_cloud
description: "激活节能模式，直到指定的时间。"
related_actions:
  - homematicip_cloud.activate_eco_mode_with_duration
  - homematicip_cloud.deactivate_eco_mode
  - homematicip_cloud.activate_vacation
---

**按时间段激活节能模式**动作会在您的 Homematic IP 接入点上开启节能模式，直到您选择的日期和时间。届时，节能模式会自动再次关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中激活节能模式直到指定时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 按时间段激活节能模式**。
6. 设置节能模式应关闭的 **结束时间（Endtime）**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Endtime:
  description: "节能模式应自动停用的时间，格式为 `YYYY-MM-DD HH:MM`。"
  required: true
Access point ID:
  description: Homematic IP 接入点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个接入点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematicip_cloud.activate_eco_mode_with_period`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.activate_eco_mode_with_period
  data:
    endtime: "2019-09-17 18:00"
{% endexample %}

这会激活节能模式，直到给定的日期和时间。

### YAML 中的选项

{% options_yaml %}
endtime:
  description: >
    节能模式应自动停用的时间，格式为
    `YYYY-MM-DD HH:MM`。
  required: true
  type: string
accesspoint_id:
  description: >
    Homematic IP 接入点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个
    接入点，可以省略此项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
