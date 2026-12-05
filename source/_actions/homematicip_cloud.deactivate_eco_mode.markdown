---
title: "停用节能模式"
action: homematicip_cloud.deactivate_eco_mode
domain: homematicip_cloud
description: "立即停用节能模式。"
related_actions:
  - homematicip_cloud.activate_eco_mode_with_duration
  - homematicip_cloud.activate_eco_mode_with_period
  - homematicip_cloud.deactivate_vacation
---

**HomematicIP Cloud: 停用节能模式**动作会立即关闭 Homematic IP 访问点上的节能模式，无论之前设置了多长的持续时间或结束时间。

{% include actions/ui_header.md %}

要在自动化或脚本中停用节能模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 停用节能模式**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Access point ID:
  description: Homematic IP 访问点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个访问点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematicip_cloud.deactivate_eco_mode`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.deactivate_eco_mode
{% endexample %}

这会立即停用节能模式。

### YAML 中的选项

{% options_yaml %}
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
