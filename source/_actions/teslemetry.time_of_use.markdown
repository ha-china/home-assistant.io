---
title: "分时设置"
action: teslemetry.time_of_use
domain: teslemetry
description: "更新 Tesla 能源站点的分时设置。"
related_actions:
  - teslemetry.set_scheduled_charging
---

**Teslemetry: 分时设置** 动作会更新 Tesla 能源站点（例如 [Powerwall](/home-assistant/integrations/powerwall/)）的分时电价。电价会告诉能源站点何时电价便宜、何时电价昂贵，从而决定何时从电网充电、何时从电池取电。

您可以用它让 Powerwall 与电力公司的定价保持同步，例如在费率变化时切换到季节性电价。

{% include actions/ui_header.md %}

要在自动化或脚本中更新分时设置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Time of use settings**。
6. 选择要配置的 **Energy site**。
7. 输入电价 **Settings**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Energy site:
  description: 要配置的能源站点。
Settings:
  description: 分时电价设置。结构请参阅 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `teslemetry.time_of_use`。`tou_settings` 值是一个映射，其结构遵循 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要配置的能源站点的 ID。
  required: true
  type: string
tou_settings:
  description: >
    分时电价设置。结构请参阅 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。
  required: true
  type: map
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
