---
description: 如何在 Home Assistant 中集成 Sanix 设备的说明。
ha_release: 2024.5
ha_domain: sanix
---

**Sanix** {% term integration %} 允许您从 [BIT Complex](https://bitcomplex.pl/) 生产的 Sanix 设备获取水/污水液位传感器的测量数据。

## 前提条件

要设置该 {% term integration %}，请前往 [Sanix 仪表盘](https://sanix.bitcomplex.pl) 并登录您的账户。

并非任何人都可以从 API 拉取您的数据。您需要使用 API 令牌进行身份验证。要获取您的 API 令牌，请在 [Sanix 仪表盘](https://sanix.bitcomplex.pl) 上前往 **Help**（帮助）页面，在 **System version**（系统版本）下方复制您的 API 令牌。在 Home Assistant 中进行设置时您将需要它。

{% include integrations/config_flow.md %}

## 硬件支持

- Sanix S M25（<b>3.10</b> 固件版本）。
