---
description: 如何在 Home Assistant 中集成 Syncthing 的说明。
ha_release: 2021.6
ha_domain: syncthing
---

[Syncthing](https://syncthing.net/) 是一款持续文件同步程序。它可以在两台或多台计算机之间实时同步文件，并安全地防止他人窥视。

Syncthing 集成允许您在 Home Assistant 中监控已同步文件夹的状态，并根据这些信息设置自动化。

## 前提条件

要设置监控，您需要获取一个**API 密钥**。在浏览器中打开 Syncthing 网页界面（例如 `http://127.0.0.1:8384`），然后前往 **Actions** > **Settings**。您可以在设置对话框的右侧找到该密钥。

{% include integrations/config_flow.md %}
  
## 集成实体

Syncthing 集成会为每个正在同步的文件夹添加一个传感器：

![Syncthing Sensors](/home-assistant/images/integrations/syncthing/sensors.png)

![Syncthing Sensors](/home-assistant/images/integrations/syncthing/sensor.png)
