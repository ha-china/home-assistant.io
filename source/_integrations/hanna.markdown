---
description: 在 Home Assistant 中集成 HannaCloud 的说明。
ha_release: 2025.12
ha_domain: hanna
---

**Hanna** {% term integration %} 集成通过连接您的 [HannaCloud](https://www.hannacloud.com) 账户，从您的 [Hanna Pool Controller](https://www.hannainstruments.be/en/Applicatons-measure-analyze/swimming-pool/ph-chlorine-control/systems/) 设备获取数据。

## 支持的设备

以下设备已知可被该集成支持：
-  Hanna Instruments BL122
-  Hanna Instruments BL132

## 前提条件

在添加 Hanna 集成之前，您需要：

- 一个 [HannaCloud](https://www.hannacloud.com) 账户。
- 您的 HannaCloud 登录凭据（电子邮件和密码）。
- 一台已连接到您 HannaCloud 账户的 Hanna Pool Controller 设备。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
email:
  description: 您的 HannaCloud 账户的电子邮件地址。
password:
  description: 与您的 HannaCloud 账户关联的密码
{% endconfiguration_basic %}

## 数据更新

该集成将通过 {% term polling %}（轮询）HannaCloud 账户获取新值来更新其传感器。


## 支持的功能

### 实体

Hanna 集成提供以下实体。

#### 传感器
- **氯注入**：当前投加周期内投加的氯（mL）体积。它从 0 开始递增，并在周期结束时重置；它不是速率。
- **氯 ORP 值**：测量氧化还原电位，校准数据作为属性显示
- **pH 酸/碱注入**：当前投加周期内投加的酸/碱（mL）体积。它从 0 开始递增，并在周期结束时重置；它不是速率。
- **pH 值**：测量 pH 水平，校准数据作为属性显示
- **空气温度**：设备报告的空气温度
- **水温**：设备报告的水温


## 故障排除

此集成没有常见的已知问题。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
