---
description: 如何在 Home Assistant 中集成 Aussie Broadband 的说明。
ha_release: 2022.2
ha_domain: aussie_broadband
---

**Aussie Broadband** {% term integration %} 集成通过 Aussie Broadband API 显示各种服务指标。

## 前提条件

您必须拥有一个 [My Aussie Broadband](https://my.aussiebroadband.com.au) 账户，并且至少有 1 个有效的服务。

{% include integrations/config_flow.md %}

## 实体

### 传感器

该集成将为与您的服务相关的各种指标创建传感器实体：

#### NBN/互联网服务
- 总用量
- 下载数据
- 上传数据
- 账单周期长度
- 账单周期剩余

#### 手机
- 数据用量
- 国内通话
- 手机通话
- 已发送短信
- 账单周期长度
- 账单周期剩余
