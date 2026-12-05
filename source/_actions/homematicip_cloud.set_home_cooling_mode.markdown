---
title: "设置家庭制冷模式"
action: homematicip_cloud.set_home_cooling_mode
domain: homematicip_cloud
description: "为整个家庭设置制热或制冷模式。"
related_actions:
  - homematicip_cloud.set_active_climate_profile
  - homematicip_cloud.activate_eco_mode_with_duration
  - homematicip_cloud.activate_vacation
---

**HomematicIP Cloud: 设置家庭制冷模式**动作可将您的整个 Homematic IP 家庭在制热和制冷之间切换。启用制冷以切换到制冷模式，或禁用它以恢复制热。

此操作仅对 Home Assistant 管理员可用。

{% include actions/ui_header.md %}

要在自动化或脚本中设置家庭制冷模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 设置家庭制冷模式**。
6. 打开 **Cooling** 以使用制冷模式，或关闭以使用制热模式。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Cooling:
  description: 打开为制冷模式，关闭为制热模式。
  required: false
Access point ID:
  description: Homematic IP 接入点的 ID（序列化全球贸易项目代码，即 SGTIN）。如果您只有一个接入点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `homematicip_cloud.set_home_cooling_mode`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.set_home_cooling_mode
  data:
    cooling: true
{% endexample %}

这会将整个家庭切换到制冷模式。

### YAML 中的选项

{% options_yaml %}
cooling:
  description: >
    打开为制冷模式，关闭为制热模式。
  required: false
  default: true
  type: boolean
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
