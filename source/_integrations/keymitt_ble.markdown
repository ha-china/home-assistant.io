---
description: 设置 MicroBot Push 的说明。
ha_release: '2022.10'
ha_domain: keymitt_ble
---

此{% term integration %}允许您在本地控制 MicroBot Push（此前由 Naran 制造，现归 Keymitt 品牌）。

## 前提条件

要使用此集成，必须在运行 Home Assistant 的设备上设置好可用的 [Bluetooth](/home-assistant/integrations/bluetooth)。不需要 Naran/Keymitt 网关。

在添加到 Home Assistant 之前，设备需要处于配对模式。要重置 MicroBot Push，请将其关闭后再打开，并在 LED 呈红色时立即按住推送按钮。大约 5 秒后，LED 会快速闪烁，此时松开按钮。如果配对模式已成功激活，LED 将闪烁蓝光。

如果您有多个设备，则需要知道设备的 BTLE MAC 地址以区分它们。

设备不能保持与 MicroBot 应用程序的配对状态，此集成才能正常工作。它们将专门与 Home Assistant 配对。

{% include integrations/config_flow.md %}

## 支持的设备

此集成仅适用于 MicroBot Push。不支持 Keymitt 锁。

{% include integrations/actions.md %}

## 错误代码和故障排除

一旦 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成启用并正常工作，该集成将自动发现设备。

由于设备在长时间无活动后会进入深度睡眠，在极端情况下响应时间可能长达一分钟。通常情况下会快得多。

{% details "配对失败" %}
请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。
{% enddetails %}

{% details "未找到未配置的设备" %}
请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。
{% enddetails %}
