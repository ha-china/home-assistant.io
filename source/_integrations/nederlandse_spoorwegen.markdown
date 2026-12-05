---
description: 关于如何在 Home Assistant 中集成荷兰火车出行的时刻表数据的说明。
ha_release: 0.57
ha_domain: nederlandse_spoorwegen
---

**Nederlandse Spoorwegen (NS)** {% term integration %} 集成通过 [NS API](https://apiportal.ns.nl/) 提供荷兰火车时刻表的实时信息。此集成允许您监控常用路线的发车时间、延误和出行信息。

## 前提条件

要使用此集成，您需要一个来自 NS API Portal 的 API 密钥。

### 获取 API 密钥

1. 在 [NS API Portal](https://apiportal.ns.nl/) 上创建一个账户。
2. 为 `Reisinformatie` API 申请一个 API 密钥，该 API 属于 `Ns-App` 产品。

{% include integrations/config_flow.md %}

### 管理路线

添加集成后，您可以管理您的出行路线：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 **Nederlandse Spoorwegen** 集成。
3. 点击 **Configure**。
4. 根据需要添加或删除路线。

该集成在用户界面中提供了车站选择器，因此您无需手动查找车站代码。在配置路线时，只需从下拉菜单中搜索并选择您的出发站和到达站即可。

## 搜索特定火车与下一班火车

默认行为（不指定时间）会为您提供符合您路线条件（出发站、到达站、途经站）的下一班可用火车的信息。

当您在路线配置中指定出发时间时，该集成会筛选行程，仅显示在您指定时间或之后出发的行程。此基于时间的筛选器仅比较时间部分（例如 17:00），而忽略日期，因此它在全天持续有效。

当您想关注日常日程的特定部分时，这非常有用。例如：

- 将时间设置为 "08:00" 以查看早高峰通勤火车
- 将时间设置为 "17:00" 以仅查看傍晚回家的火车
- 当您只关心常规出发时间时，避免看到清晨很早的火车

传感器会自动处理日期切换。如果当前时间已超过您配置的时间，它将显示明天在该时间或之后的第一班行程。这确保您始终能看到符合您日程的相关即将出发的行程，而传感器不会变为不可用。

## 数据来源

数据由 Nederlandse Spoorwegen 通过其官方 API 提供，确保了关于火车时刻表、延误和服务中断的高质量且最新的信息。

## 故障排除

### 身份验证错误

如果您遇到身份验证错误：

- 验证您的 API 密钥是否正确。
- 确保您的 NS API 订阅处于有效状态。
- 检查您使用的是否为正确的 API（Reisinformatie API）。

### 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

与该集成关联的所有实体和数据都将被移除。
