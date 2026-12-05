---
title: "设置当前使用的气候配置文件"
action: homematicip_cloud.set_active_climate_profile
domain: homematicip_cloud
description: "设置当前使用的气候配置文件索引。"
related_actions:
  - homematicip_cloud.activate_eco_mode_with_duration
  - homematicip_cloud.activate_vacation
  - homematicip_cloud.set_home_cooling_mode
---

**HomematicIP Cloud: Set active climate profile** 动作用于切换 Homematic IP 气候实体当前使用的气候配置文件。索引从 1 开始，与 Homematic IP 应用中显示的配置文件顺序一致。

{% include actions/ui_header.md %}

要在自动化或脚本中设置当前使用的气候配置文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: Set active climate profile**。
6. 输入 **Entity** 和 **Climate profile index**。
7. 选择 **Save**。

此动作不支持目标。您需要通过 **Entity** 字段来指定气候实体。

### 界面中的选项

{% options_ui %}
Entity:
  description: "要更改的气候实体。使用 `all` 关键字可为所有气候实体切换配置文件。"
  required: true
Climate profile index:
  description: 气候配置文件的索引（从 1 开始），与 Homematic IP 应用中显示的顺序一致。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematicip_cloud.set_active_climate_profile`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.set_active_climate_profile
  data:
    entity_id: climate.livingroom
    climate_profile_index: 1
{% endexample %}

这将为客厅气候实体启用第一个气候配置文件。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要更改的气候实体。使用 `all` 关键字可为所有气候实体切换配置文件。
  required: true
  type: string
climate_profile_index:
  description: >
    气候配置文件的索引（从 1 开始），与 Homematic IP 应用中显示的顺序一致。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
