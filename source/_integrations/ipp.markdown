---
description: 有关如何将支持互联网打印协议（IPP）的打印机集成到 Home Assistant 的说明。
ha_release: 0.108
ha_domain: ipp
---

**互联网打印协议（Internet Printing Protocol，IPP）**{% term integration %}允许您从支持[互联网打印协议](https://www.pwg.org/ipp/everywhere.html)的网络打印机中读取当前数据。

它提供有关打印机状态、剩余墨水或碳粉量以及页数计数器的信息。

{% include integrations/config_flow.md %}

## 支持的功能

### 传感器

除了打印机状态和墨水或碳粉量之外，该集成还提供以下诊断传感器。仅当您的打印机报告相应的 IPP 计数器时，Home Assistant 才会添加每个传感器。如果您的打印机不报告这些计数器，您将看不到这些传感器。

- **已完成页数**：打印的总页数。
- **已完成印次**：打印的总印次。一个印次是指一张纸的一面。
- **已完成介质纸张数**：使用的介质纸张总数。
- **已完成单色印次**：在报告按颜色分类计数器的打印机上，以单色打印的印次。
- **已完成彩色印次**：在报告按颜色分类计数器的打印机上，以彩色打印的印次。

## 数据更新

该集成每 60 秒{% term polling "polling 轮询" %}一次打印机，以更新打印机状态、剩余墨水或碳粉量以及页数计数器。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
