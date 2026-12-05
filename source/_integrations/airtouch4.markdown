---
description: 将 AirTouch 4 空调控制器集成到 Home Assistant 的说明。
ha_release: 2021.9
ha_domain: airtouch4
---

**AirTouch 4** {% term integration %} 允许您控制使用 [AirTouch 4](https://www.airtouch.net.au/airtouch/airtouch-4/) 控制器的管道式空调系统。目前，此集成仅支持配备独立温度控制（ITC）模块的 AirTouch 4 控制器。

{% include integrations/config_flow.md %}

## 实体

### 气候

该 {% term integration %} 将为每个受温度控制的 {% term zone %} 创建一个气候 {% term entity %}。
