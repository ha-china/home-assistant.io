---
description: 控制使用 FGLair 应用的富士通热泵或空调
ha_release: 2024.9
ha_domain: fujitsu_fglair
---

**FGLair** {% term integration %} 为使用 FGLair 应用的富士通热泵和空调提供支持。
要了解您的热泵应使用哪款应用，请查看 [Fujitsu FGLair FAQ](https://www.fujitsu-general.com/global/support/faq/airstage-mobile/0127.html)。

## 支持的设备

此集成支持可与 FGLair 应用及其他外部集成配合使用的部分设备。

如果您的设备名称（在 FGLair 应用的 **Settings > Firmware Information** 中可见）以 AC-UTY 开头，则此集成不支持您的设备。

名称以 AP-WA、AP-WB、AP-WC、AP-WD 或 AP-WF 开头的设备应受支持。

## 前提条件

在使用此集成之前，请先在 FGLair 应用中设置您的设备。
要配置此集成，您需要用于登录 FGLair 应用的凭据（登录名和密码）。

{% include integrations/config_flow.md %}

## 气候

此集成支持以下功能（如果设备支持）：

- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
- [`target temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`turn on/off`](/home-assistant/integrations/climate/#action-turn-on)
- [`fan mode`](/home-assistant/integrations/climate/#action-set-fan-mode)
- [`swing mode`](/home-assistant/integrations/climate/#action-set-swing-mode)

## 室外温度

在支持此功能的设备上，此集成将提供一个温度传感器，用于报告设备感知到的室外温度。
