---
description: 将 Cync 设备集成到 Home Assistant 的说明。
ha_release: '2025.10'
ha_domain: cync
---

**Cync** {% term integration %} 用于集成 [GE Lighting](https://www.gelighting.com/) 销售的智能设备。Cync，前身为 "C by GE"，是 GE Lighting 智能设备产品线的名称。

## 前提条件

- 使用此集成（integration）需要拥有一个 Cync 账户。
- 任何您想添加到 Home Assistant 的设备，必须先通过 Cync 应用进行设置。
- 您的 Cync 账户中至少需要设置一台通过 Wi-Fi 连接的设备。
  - 较旧的、仅支持蓝牙的 Cync 设备，如果没有 Cync 网桥设备，可能无法被集成识别。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: 您的 Cync 账户的电子邮箱地址
Password:
    description: 您的 Cync 账户的密码
{% endconfiguration_basic %}

## 支持的功能

**Cync** 集成提供以下实体（entity）。

### 灯光

- 支持的操作：
  - 开/关
  - 亮度*
  - 色温*
  - RGB 颜色*

*如果设备支持。

## 已知限制

- 以下灯光功能尚不支持：
  - 动态效果
  - 灯光秀
  - 音乐秀
  - LED 灯带分段控制
- Cync 服务器一次只允许一个账户实例连接。如果在 Home Assistant 运行时打开 Cync 应用，集成将短暂失去连接。它会在 10 秒的等待期后自动重新连接。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
