---
description: 将 Lidarr 与 Home Assistant 集成的说明
ha_release: '2022.10'
ha_domain: lidarr
---

**Lidarr** {% term integration %} 会从指定的 [Lidarr](https://lidarr.audio/) 实例中获取数据。

{% include integrations/config_flow.md %}

要获取您的 API 密钥，请打开 Lidarr 网页界面，导航到 Settings（设置），然后进入 General（常规）选项卡。您的 Lidarr API 密钥将显示在该页面的 Security（安全）部分下。

## 传感器

Lidarr 集成将添加以下传感器：

- 每个根文件夹的可用磁盘空间。
- 队列中的曲目数量。
- 仍处于想要状态的专辑数量。
