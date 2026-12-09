---
description: 将 uHoo 与 Home Assistant 集成的说明
ha_release: 2026.2
ha_domain: uhoo
---

**uHoo** {% term integration %} 可让你将 [uHoo](https://getuhoo.com) 设备集成到 Home Assistant 中。

## 关于 uHoo

uHoo 提供先进的实时室内空气质量监测，帮助你了解、管理和改善家中的空气。通过测量 9 项关键环境因素，uHoo 提供准确且有科学依据的洞察，支持更健康的生活方式和更智能的家居自动化。

uHoo 的独特之处在于其一系列专有的健康与安全指数，它们超越了原始数据，直观展示你的环境如何影响你的健康，帮助你在问题出现之前就采取行动。
- 病毒指数
- 霉菌指数
- 流感指数

将 uHoo 与 Home Assistant 连接可以解锁更多可能：创建基于空气质量的自动化例程、接收即时提醒、追踪长期趋势，并维持一个更安全、更节能的家居环境。

有了 uHoo，你可以自信地对室内空气做出更好的决策，每天保持最佳状态。

## 支持的设备

- [uHoo Smart Air Monitor](https://getuhoo.com/home/smart-air-monitor)
- [uHoo Caeli Air Monitor](https://getuhoo.com/home/caeli)

## 前提条件

1. 从 [App Store](https://apps.apple.com/app/id1084953997) 或 [Google Play](https://play.google.com/store/apps/details?id=com.uhooair) 下载 **uHoo** 应用。
2. 注册一个 uHoo 账户。
3. 在你的账户中注册至少一台设备。
4. 将你的账户升级为 uHoo Premium。
5. 登录 [uHoo 网页仪表盘](https://premium.getuhoo.com/)，点击左下角的 **Account**（账户）图标。
6. 前往 **API Key** 部分，输入你的账户密码以创建 API 密钥。

{% include integrations/config_flow.md %}

## 支持的功能

### 传感器

- 温度
- 相对湿度
- PM2.5（细颗粒物）
- 总挥发性有机化合物（TVOC）
- 二氧化碳（CO2）
- 一氧化碳（CO）
- 气压
- 臭氧
- 二氧化氮（NO2）

### 指数

- 病毒指数
- 霉菌指数
- 流感指数

### 数据频率

- 此集成每 5 分钟{% term polling "polling 轮询" %}一次设备数据。

## 故障排除

### 我无法登录 uHoo Premium 网页仪表盘

登录你的 uHoo 应用并确认你的账户已升级为 uHoo Premium，或联系 support@getuhoo.com 获取进一步帮助。

### 我看不到我的设备

请确保你的设备在 uHoo 应用中可见，并且你在网页仪表盘中创建 API 密钥时使用的是同一个账户。

### 我看不到我的数据

请检查你的 API 密钥，确保它是最新的。

## 移除集成

此集成遵循标准的集成移除流程。出于安全考虑，建议你在移除后更新你的 API 密钥。

{% include integrations/remove_device_service.md %}
