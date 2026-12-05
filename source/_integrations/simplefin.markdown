---
description: SimpleFIN 集成（integration）的个人财务使用说明。
ha_release: 2024.8
ha_domain: simplefin
---

[SimpleFIN](http://simplefin.org) 允许用户共享只读的财务数据。这是一项付费服务，不过价格相当实惠（每月 1.50 美元）。

{% include integrations/config_flow.md %}



## 设置指南

在 SimpleFIN 界面中，你可以创建一个 **Claim Token**（认领令牌），这是一种一次性令牌，可以兑换为 **Access URL**（访问 URL）。你可以输入 **Claim Token** 或 **Access URL** 作为此集成的配置项。

### 账户与设备

每个 `account` 都会在 Home Assistant 中设置为一个设备（device），并包含以下传感器（sensor）：

|传感器|描述|
|-------|---------------|
|Age| 此传感器显示 SimpleFin API 上次获取数据的时间 |
|Balance|账户余额|
|Problem| 二进制传感器，指示账户同步是否可能存在问题 |
