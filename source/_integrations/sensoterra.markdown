---
description: 关于如何将您的 Sensoterra 探针与 Home Assistant 集成的说明。
ha_release: '2024.10'
ha_domain: sensoterra
---

此{% term integration %}通过 HTTPS 使用公开的 [Sensoterra Customer API](https://monitor.sensoterra.com/api/v3/) 与您的 [Sensoterra](https://sensoterra.com) 土壤湿度探针通信。

## 前提条件

土壤湿度探针可在 Sensoterra.com 购买。在 Sensoterra 应用中创建一个免费账户并注册您的探针。Sensoterra Home Assistant 集成需要您的凭据来获取访问令牌（token），以访问您的探针数据。

{% include integrations/config_flow.md %}

## 传感器

该集成为每个探针提供以下传感器：

- 土壤湿度（以体积百分比或 SI 单位表示）
- 温度（摄氏度）
- LoRaWAN 信号强度（RSSI 电平）
- 电池电量（100%、50% 或 10% 的近似值）
- 最后在线时间戳

通常，土壤湿度探针每小时测量一次。Home Assistant 集成每 15 分钟轮询一次此数据。
