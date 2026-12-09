---
description: 关于如何集成 Nuki Bridge 以控制其智能锁设备的说明。
ha_release: 0.38
ha_domain: nuki
---

**Nuki Bridge** {% term integration %} 集成允许您通过 [Nuki Bridge](https://help.nuki.io/hc/en-001/sections/360004474718-Bridge) 控制 [Nuki 智能锁](https://nuki.io/en/smart-lock/)。
许多 Nuki 智能锁还支持使用其他集成的[本地集成](#local-integration-alternatives)。

## 前提条件

要将 Nuki bridge 添加到您的安装中，您需要将设备连接到 WiFi，启用开发者模式，并定义端口和访问令牌。这可以通过 [Android 应用](https://play.google.com/store/apps/details?id=io.nuki) 或 [iPhone 应用](https://apps.apple.com/app/id1044998081) 完成。进入管理我的设备，选择 bridge 或支持 WiFi 的智能锁并连接到设备。打开 HTTP API 并检查屏幕上的详细信息。API 令牌长度应为 6-20 个字符，尽管应用允许您设置更长的令牌。
为了更快地更新，可以使用 Nuki bridge 的回调功能。这要求您的 Home Assistant 能够通过 HTTP 被 Nuki bridge 访问到，因为 Nuki bridge 不支持 HTTPS。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 Nuki bridge 的主机名或 IP 地址，例如 `192.168.1.25`。
Port:
  description: Nuki bridge HTTP API 的端口，默认为 `8080`。
Token:
  description: 用于向 Nuki bridge HTTP API 进行身份验证的令牌。
Use an encrypted token for authentication:
  description: 使用加密令牌对 bridge 进行 API 调用。仅当您遇到 API 问题（身份验证等）时才应停用此选项。默认为 `True`。
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 事件

### 事件 `nuki_event`

Nuki 生成的事件将作为 `nuki_event` 类型的事件发送，内容如下：

| 事件数据属性 | 描述                                |
| -------------------- | ------------------------------------------ |
| `type`               | 事件的类型。取值：`ring`
| `entity_id`          | 生成事件的实体（entity）的 ID。

## 本地集成替代方案

许多 Nuki 智能锁支持本地替代方案。请查阅 [Nuki 网站](https://help.nuki.io/hc/en-001/categories/360003042457-Integrations-Services) 以获取最新的集成选项和支持设备列表。

### HomeKit 支持

第 2 代和第 3 代智能锁支持[通过蓝牙使用 HomeKit](https://help.nuki.io/hc/en-001/articles/19948907390737-Apple-HomeKit-via-Bluetooth)，并可以通过 [HomeKit 集成](/home-assistant/integrations/homekit_controller/#adding-a-homekit-device-through-bluetooth) 直接与 Home Assistant 集成。

### MQTT 支持

Nuki Smart Lock 3.0 Pro 和第 4 代设备支持 [MQTT]([https://support.nuki.io/hc/en-us/articles/12947926779409-MQTT-support])，并可以通过 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery) 直接与 Home Assistant 集成。
详情请见[此处](https://developer.nuki.io/t/mqtt-api-specification-v1-3/17626)。

### Matter 支持

Smart Lock Ultra、Smart Lock Pro、Smart Lock Go 以及第 4 代智能锁支持通过 Thread 使用 [Matter](https://help.nuki.io/hc/en-001/sections/14596766576401-Matter)，并可以通过 [Matter 集成](/home-assistant/integrations/matter/#adding-a-matter-device-to-home-assistant) 直接与 Home Assistant 集成。
