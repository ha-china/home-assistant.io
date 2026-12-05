---
title: "设置 Home Assistant 位置"
action: homeassistant.set_location
domain: homeassistant
description: "更新 Home Assistant 家庭区域的位置。"
related_actions:
  - homeassistant.reload_core_config
---

使用此动作可更新 Home Assistant 家庭区域的位置，该区域使用你的 Home Assistant 安装名称（默认为“Home”）。常见用途是在移动安装环境（例如露营车或船上）中保持家庭位置准确，以便在你移动时太阳、天气和人员在家状态能正常工作。

{% include actions/ui_header.md %}

要从自动化或脚本中设置位置：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core Integration: Set Home Assistant location**。
6. 设置 **纬度** 和 **经度**，以及可选的 **海拔**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Latitude:
  description: 你所在位置的纬度。
Longitude:
  description: 你所在位置的经度。
Elevation:
  description: 你所在位置的海拔高度，单位为米。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homeassistant.set_location`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.set_location
  data:
    latitude: 32.87336
    longitude: 117.22743
    elevation: 120
{% endexample %}

### YAML 中的选项

{% options_yaml %}
latitude:
  description: 你所在位置的纬度。
  required: true
  type: float
longitude:
  description: 你所在位置的经度。
  required: true
  type: float
elevation:
  description: 你所在位置的海拔高度，单位为米。
  required: false
  type: integer
{% endoptions_yaml %}

## 须知

- 这会更新家庭区域的位置，直到下一次加载 Core 配置为止。要使更改永久生效，请在配置中设置位置。

{% include actions/stuck.md %}

{% include actions/related.md %}
