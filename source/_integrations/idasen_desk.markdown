---
description: 控制并监测您的 IKEA Idåsen 升降桌。
ha_release: '2023.10'
ha_domain: idasen_desk
---

**IKEA IDÅSEN** {% term integration %} 允许您将 [IKEA Idåsen](https://www.ikea.com/us/en/cat/idasen-system-47424/) 电动升降桌连接到 Home Assistant，从而可以控制桌子高度，并通过物理控制器监测高度变化。

{% tip %}

将升降桌连接到 Home Assistant 的推荐方式是使用 [ESPHome Bluetooth Proxy](https://esphome.io/projects/?type=bluetooth)，因为它们能提供最佳体验。
  
如果您没有使用 ESPHome Bluetooth Proxy，则需要在集成设置期间保持 `bluetoothctl`（或任何其他蓝牙代理）处于打开状态，否则将无法与升降桌完成身份验证。连接过程也不如使用 ESPHome 时可靠，因此您可能需要重试几次才能成功。这是由于 Home Assistant 所使用的第三方蓝牙实现存在限制所致。

此外，如果不使用 ESPHome Bluetooth Proxy，您可能会遇到升降桌在 Home Assistant 重启或集成重新加载后变为不可用、需要重新配对的情况。要永久配对，请[通过 SSH 访问主机](https://contributors.home-assistant.io/os/operating-system/debugging/#ssh-on-port-22222)，使用 `bluetoothctl pair <desk-BT-address>` 与升降桌配对，并通过 `bluetoothctl devices Paired` 验证其是否已列出。如果升降桌未显示为已配对，请在升降桌上进入配对模式的同时多次重复该命令。

{% endtip %}

{% include integrations/config_flow.md %}

Home Assistant 将显示可用升降桌的地址列表，您只需选择要添加的那一台即可。重复此过程即可添加多台升降桌。

{% note %}
如果您看到“未找到未配置的设备”消息，请确保升降桌处于蓝牙配对模式。为此，请按住控制器上带有蓝牙标志的小按钮，直到其开始闪烁（约 3 秒）。
{% endnote %}

## 连接/断开按钮

此集成提供了两个按钮，用于通过蓝牙连接和断开升降桌。这些按钮可用于仅在需要时才自动连接升降桌，例如，在可用连接槽位有限时避免保持持续连接。

## 传感器

{% configuration_basic %}
Height:
  description: 升降桌的当前高度，单位为米。
{% endconfiguration_basic %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
