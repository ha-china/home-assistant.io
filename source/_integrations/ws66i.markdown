---
description: 有关如何将 WS66i 6 区家庭音频控制器集成到 Home Assistant 的说明。
ha_release: 2022.6
ha_domain: ws66i
---

**Soundavo WS66i 6 区功放**{% term integration %}允许您通过本地网络控制 [Soundavo 全屋音频功放](https://www.soundavo.com/products/ws-66i)。这款功放是 [Monoprice](https://www.monoprice.com/product?p_id=10761) 所售功放的升级版，增加了 2 个内置无线流媒体播放器和 1 个用于局域网控制的以太网端口。

{% include integrations/config_flow.md %}

## 配置说明

在提示连接设备时，输入 WS66i 功放的 IP 地址并点击提交。系统将检测已连接的功放数量，并将每个区域呈现为一个{% term entity %}。

- 1 台功放：区域 11..16
- 2 台功放：区域 11..16、区域 21..26
- 3 台功放：区域 11..16、区域 21..26、区域 31..36

检测到后，您可以将它们添加到某个区域（area）。

## 音源管理

您可以通过集成卡片中的 **CONFIGURE** 按钮来配置音源名称。
