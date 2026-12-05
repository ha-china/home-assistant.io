---
description: Tami4 Edge 集成
ha_release: 2023.11
ha_domain: tami4
---

**Tami4 Edge** {% term integration %} 让您可以在 Home Assistant 中控制和监测 [Strauss 的 Tami4 Edge / Edge+](https://www.tami4.co.il/tami4edge-collection) 设备。

您可以烧水并获取滤芯 / UV（紫外线）信息，例如何时需要更换它们。
此外，您的所有个人饮品都会以按钮的形式提供，供您使用。

您只需确认在 Edge 应用账户中注册的手机号码，即可轻松配对您的设备。

## 前提条件

- Strauss 的 Tami4 Edge / Edge+ 设备
- Tami4 Edge 账户和应用
- 已在您的 Edge 应用账户中注册手机号码

{% include integrations/config_flow.md %}

## 实体

Tami4 Edge 集成提供以下实体。

### 按钮

- **烧水**：选择此按钮开始烧水。
- **制作饮品**：选择此按钮开始制作饮品。每个预定义的饮品都有一个对应的按钮。

### 传感器

**UV 即将更换**：UV 灯需要更换的日期。
**UV 已安装**：UV 灯的安装日期。
**滤芯即将更换**：滤芯需要更换的日期。
**滤芯已安装**：滤芯的安装日期。
**滤芯过滤水量**：当前已安装的滤芯所过滤的水量（以升为单位）。
