---
description: 关于如何在 Home Assistant 中集成 Roth Touchline SL 的说明。
ha_release: 2024.9
ha_domain: touchline_sl
---

**Roth Touchline SL** {% term integration %} 集成（integration）可让您控制 [Roth Touchline SL](https://www.roth-uk.com/products/control-systems/roth-touchliner-sl-wireless-system) 地暖系统。

## 前提条件

您必须已在 [Roth Touchline SL 仪表盘](https://roth-touchlinesl.com/login) 注册账户。

{% include integrations/config_flow.md %}

## 实体

### Climate

该集成会将每个 Roth Touchline SL 区域（zone）呈现为一个 climate 实体（entity），它可以：

- 显示当前温度
- 显示当前湿度
- 显示该区域正在主动加热或制冷的时间。
- 设置目标温度
- 使用 Home Assistant climate 实体预设将其分配给已配置的“全局计划”（Global Schedule）。

### 传感器

对于每个区域，该集成会公开以下诊断传感器：

| 传感器 | 描述 |
|--------|-------------|
| 电池 | 无线恒温器的电池电量。有线恒温器会将此传感器报告为未知。 |
