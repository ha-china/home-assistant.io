---
description: 通过 Z-Wave 集成连接并控制您的 Ultraloq Z-Wave 系列设备
ha_release: '2022.11'
ha_categories:
  - security_safety.locks_access
ha_domain: ultraloq
works_with:
  - zwave
---

Ultraloq 智能门锁让用户无需钥匙即可进入家中。门锁可以通过 Ultraloq 应用或 Home Assistant 进行远程控制。其母公司 U-tec 是 Works with Home Assistant 合作伙伴计划的成员。这意味着他们致力于确保 Ultraloq Z-Wave 产品保持最新状态，并可与 Home Assistant 配合使用。

Ultraloq Z-Wave 系列智能门锁可在本地运行，并与 Home Assistant 中的 **Z-Wave** {% term integration %}（集成）无缝集成（需要 Z-Wave 适配器）。

要添加 Ultraloq Z-Wave 产品，请将其作为 Z-Wave 设备进行配对：

{% my add_zwave_device badge domain=page.ha_domain %}

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)

## Works with Home Assistant 认证设备

{% include integrations/device_list.html brand="ultraloq" %}
