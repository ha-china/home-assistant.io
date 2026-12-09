---
title: Trimlight
description: 在 Home Assistant 中控制 Trimlight Edge Pro 灯光的说明。
ha_categories:
  - lighting.led_strips_controllers
ha_release: '2026.12'
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@spdevpro'
  - '@bsholy'
ha_domain: trimlight
ha_platforms:
  - light
ha_integration_type: device
ha_quality_scale: bronze
ha_zeroconf: true
---

**Trimlight** {% term integration %}（集成）可让您通过本地网络控制 [Trimlight](https://trimlight.com/) Edge Pro 永久照明。例如，您可以安排室外灯光在就寝时间关闭。

## 支持的设备

该集成支持 **Trimlight Edge Pro** 控制器。

## 不支持的设备

早期的 Trimlight Edge 控制器不受支持。

## 前提条件

1. 在 Trimlight 应用中设置您的 Trimlight Edge Pro 控制器。
2. 确保控制器已通电，并与 Home Assistant 连接到同一网络。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "Trimlight 控制器的主机名或 IP 地址。"
{% endconfiguration_basic %}

## 支持的功能

**Trimlight** 集成提供以下实体（entity）。

### 灯光

每个 Trimlight Edge Pro 控制器提供一个[灯光](/home-assistant/integrations/light/)实体。

- **灯光**
  - **描述**：打开或关闭灯光，并设置亮度和静态颜色。该实体默认使用控制器的名称。
  - **备注**：可用的颜色和白色通道控制取决于控制器上配置的 LED 类型。支持的类型为 RGB、带一个白色通道的 RGB（RGBW），以及带冷白和暖白通道的 RGB（RGBWW）。

## Trimlight 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：日落时打开灯光

此示例在日落时以 50% 亮度和静态橙色打开灯光。

- **触发器**：日落
- **动作**：打开灯光
  - **目标**：Trimlight Edge Pro (`light.trimlight_edge_pro`)
  - **亮度**：50%
  - **颜色**：橙色

{% details "YAML example for turning on the lights at sunset" %}

将 `light.trimlight_edge_pro` 替换为您的 Trimlight 灯光的实体 ID。

{% example %}
automation: |
  alias: "Turn on Trimlight lights at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.trimlight_edge_pro
      data:
        brightness_pct: 50
        rgb_color: [255, 128, 0]
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 30 秒轮询一次每个控制器。来自 Home Assistant 的命令会立即更新显示的灯光状态；下一次成功轮询会检查控制器的实际状态并纠正任何差异。

## 已知限制

不支持场景选择和单个区域控制。

## 移除集成

{% include integrations/remove_device_service.md %}
