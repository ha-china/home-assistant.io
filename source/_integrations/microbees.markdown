---
description: 将 microBees 设备集成到 Home Assistant 的说明。
ha_release: 2024.3
ha_domain: microbees
---

**microBees** {% term integration %}（集成）允许您控制 [microBees 设备](https://www.microbees.com/)，例如插座和墙壁开关。
要使用此集成，您需要 OAuth2 Client ID 和 Client Secret 以及您的用户凭据。

要获取 OAuth2 Client ID 和 Client Secret，请前往 [microBees Developer Dashboard](https://developers.microbees.com/dashboard)，使用您的 microBees 账户登录并[创建一个新应用](https://developers.microbees.com/dashboard/?p=wizard)，为您的应用选择一个标签（Label），选择 WebApplication 并输入 https://my.home-assistant.io 作为网站 URL。

目前 Home Assistant 支持以下设备类型：
- **Switch**（开关）
- **Climate**（温控）
- **Cover**（卷帘）
- **Binary sensors**（二进制传感器）
- **Button**（按钮）
- **Light**（灯）
- **Sensor**（传感器）

注意：卷帘的状态可能未知。

{% include integrations/config_flow.md %}
